import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { TreeTheme } from '../themes';
import { LayerBreakdown, TIER_CAPS } from '../traffic';
import { XCommentItem } from '../xApi';
import {
  AURORA_FRAGMENT_SHADER,
  AURORA_VERTEX_SHADER,
  BUBBLE_FRAGMENT_SHADER,
  BUBBLE_VERTEX_SHADER,
  COMMENT_STAR_FRAGMENT_SHADER,
  COMMENT_STAR_VERTEX_SHADER,
  SKY_FRAGMENT_SHADER,
  SKY_VERTEX_SHADER,
  STAR_FRAGMENT_SHADER,
  STAR_VERTEX_SHADER,
  STARDUST_FRAGMENT_SHADER,
  STARDUST_VERTEX_SHADER,
  TOPPER_FRAGMENT_SHADER,
  TOPPER_VERTEX_SHADER,
} from './shaders';

const STAR_COUNT = TIER_CAPS.stars; // 10,000
const BUBBLE_COUNT = TIER_CAPS.bubbles; // 20,000
const STARDUST_COUNT = TIER_CAPS.stardust; // 40,000
const SNOW_COUNT = 220;
const BG_STAR_COUNT = 360;

const TREE_BASE_Y = -2.02;
const TREE_HEIGHT = 4.52;
const TREE_TOP_Y = TREE_BASE_Y + TREE_HEIGHT; // +2.50

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function gaussianRandom(rand: () => number): number {
  const u1 = Math.max(1e-6, rand());
  const u2 = rand();
  return Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(2.0 * Math.PI * u2);
}

function createSnowflakeTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const c = size / 2;

  ctx.clearRect(0, 0, size, size);
  ctx.translate(c, c);

  // Soft outer frost halo
  const halo = ctx.createRadialGradient(0, 0, 2, 0, 0, c * 0.85);
  halo.addColorStop(0, 'rgba(255,255,255,0.45)');
  halo.addColorStop(0.45, 'rgba(225,242,255,0.14)');
  halo.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(0, 0, c * 0.85, 0, Math.PI * 2);
  ctx.fill();

  // Crisp 6-pointed crystalline snowflake arms
  ctx.strokeStyle = 'rgba(255,255,255,0.95)';
  ctx.lineCap = 'round';

  const armLen = c * 0.72;
  for (let i = 0; i < 6; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI) / 3);

    // Main spoke
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -armLen);
    ctx.stroke();

    // Inner V-barbs
    ctx.lineWidth = 2.4;
    const b1 = armLen * 0.44;
    const l1 = armLen * 0.25;
    ctx.beginPath();
    ctx.moveTo(-l1 * 0.72, -b1 - l1 * 0.65);
    ctx.lineTo(0, -b1);
    ctx.lineTo(l1 * 0.72, -b1 - l1 * 0.65);
    ctx.stroke();

    // Outer V-barbs
    ctx.lineWidth = 2.0;
    const b2 = armLen * 0.72;
    const l2 = armLen * 0.19;
    ctx.beginPath();
    ctx.moveTo(-l2 * 0.72, -b2 - l2 * 0.65);
    ctx.lineTo(0, -b2);
    ctx.lineTo(l2 * 0.72, -b2 - l2 * 0.65);
    ctx.stroke();

    ctx.restore();
  }

  // Tiny hexagonal crystal center
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(0, 0, 4.2, 0, Math.PI * 2);
  ctx.fill();

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function coneRadiusAt(h: number): number {
  // Subtle billowing flare near the base skirt, tapering cleanly to apex
  const clamped = Math.max(0, Math.min(1, h));
  const base = 2.02 * Math.pow(1 - clamped, 0.88) + 0.04;
  const skirtFlare = Math.exp(-clamped * 9.5) * 0.18;
  const gentleBough = 1 + 0.045 * Math.sin(clamped * Math.PI * 6.5);
  return (base + skirtFlare) * gentleBough;
}

interface ThemeColorsState {
  starPalette: THREE.Color[];
  bubbleLow: THREE.Color;
  bubbleHigh: THREE.Color;
  dustCore: THREE.Color;
  dustOuter: THREE.Color;
  auroraPrimary: THREE.Color;
  auroraSecondary: THREE.Color;
  topperCore: THREE.Color;
  topperHalo: THREE.Color;
  bgCenter: THREE.Color;
  bgEdge: THREE.Color;
  snowTint: THREE.Color;
  bloomStrength: number;
}

function themeToColors(theme: TreeTheme): ThemeColorsState {
  return {
    starPalette: theme.starPalette.map((hex) => new THREE.Color(hex)),
    bubbleLow: new THREE.Color(theme.bubbleLow),
    bubbleHigh: new THREE.Color(theme.bubbleHigh),
    dustCore: new THREE.Color(theme.dustCore),
    dustOuter: new THREE.Color(theme.dustOuter),
    auroraPrimary: new THREE.Color(theme.auroraPrimary),
    auroraSecondary: new THREE.Color(theme.auroraSecondary),
    topperCore: new THREE.Color(theme.topperCore),
    topperHalo: new THREE.Color(theme.topperHalo),
    bgCenter: new THREE.Color(theme.bgCenter),
    bgEdge: new THREE.Color(theme.bgEdge),
    snowTint: new THREE.Color(theme.snowTint),
    bloomStrength: theme.bloomStrength,
  };
}

export interface ArrivalCallback {
  (progress: number, done: boolean): void;
}

export interface ProjectedComment {
  comment: XCommentItem;
  x: number;
  y: number;
  opacity: number;
  scale: number;
  zIndex: number;
}

interface CommentAnchor {
  comment: XCommentItem;
  localPos: THREE.Vector3;
  phase: number;
  slotIndex: number;
}

export class TreeScene {
  private container: HTMLElement;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private controls: OrbitControls;
  private composer: EffectComposer;
  private bloomPass: UnrealBloomPass;
  private clock = new THREE.Clock();

  private treeGroup = new THREE.Group();
  private starMaterial!: THREE.ShaderMaterial;
  private bubbleMaterial!: THREE.ShaderMaterial;
  private dustMaterial!: THREE.ShaderMaterial;
  private auroraMaterials: THREE.ShaderMaterial[] = [];
  private topperMaterial!: THREE.ShaderMaterial;
  private skyMaterial!: THREE.ShaderMaterial;
  private snowMaterial!: THREE.PointsMaterial;
  private snowGeometry!: THREE.BufferGeometry;
  private snowVelocities!: Float32Array;
  private snowPhases!: Float32Array;

  // 3D comment wish-star particles & projected whisper anchors
  private commentPoints: THREE.Points | null = null;
  private commentMaterial!: THREE.ShaderMaterial;
  private commentAnchors: CommentAnchor[] = [];
  private commentProjectionCb: ((items: ProjectedComment[]) => void) | null = null;
  private commentsVisible = true;
  private readonly tmpWorldPos = new THREE.Vector3();
  private readonly tmpViewPos = new THREE.Vector3();
  private readonly tmpCenterView = new THREE.Vector3();
  private readonly tmpProjPos = new THREE.Vector3();

  private currentColors: ThemeColorsState;
  private targetColors: ThemeColorsState;

  // Smoothly animated traffic progress uniforms
  private currentProgress = {
    stars: 0,
    bubbles: 0,
    stardust: 0,
    aurora: 0,
    overdrive: 0,
  };
  private targetProgress = {
    stars: 1,
    bubbles: 1,
    stardust: 1,
    aurora: 1,
    overdrive: 0,
  };

  // Arrival animation state
  private arrivalActive = false;
  private arrivalElapsed = 0;
  private arrivalDuration = 4.6;
  private arrivalValue = 1;
  private arrivalCb: ArrivalCallback | null = null;

  // Camera reset animation — elevated framing leaves clean dark breathing room above dock
  private readonly defaultCamPos = new THREE.Vector3(0, 1.02, 11.45);
  private readonly defaultTarget = new THREE.Vector3(0, 0.05, 0);
  private cameraResetting = false;

  private autoRotateEnabled = true;
  private userDragging = false;
  private rafId = 0;
  private disposed = false;

  constructor(container: HTMLElement, initialTheme: TreeTheme, initialBreakdown: LayerBreakdown) {
    this.container = container;
    this.currentColors = themeToColors(initialTheme);
    this.targetColors = themeToColors(initialTheme);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
      alpha: false,
    });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(pixelRatio);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#040508');

    this.camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 120);
    this.camera.position.copy(this.defaultCamPos);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.target.copy(this.defaultTarget);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.055;
    this.controls.enablePan = false;
    this.controls.rotateSpeed = 0.72;
    this.controls.zoomSpeed = 0.75;
    this.controls.minDistance = 5.2;
    this.controls.maxDistance = 15.5;
    this.controls.minPolarAngle = 0.56;
    this.controls.maxPolarAngle = 1.72;
    this.controls.autoRotate = false; // We gently rotate treeGroup or camera smoothly

    this.controls.addEventListener('start', () => {
      this.userDragging = true;
      this.cameraResetting = false;
    });
    this.controls.addEventListener('end', () => {
      this.userDragging = false;
    });

    // Post-processing bloom pipeline
    this.composer = new EffectComposer(this.renderer);
    this.composer.setPixelRatio(pixelRatio);
    this.composer.setSize(width, height);
    this.composer.addPass(new RenderPass(this.scene, this.camera));

    this.bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      initialTheme.bloomStrength,
      0.52,
      0.66
    );
    this.composer.addPass(this.bloomPass);
    this.composer.addPass(new OutputPass());

    // Build all visual layers
    this.buildSkyBackdrop();
    this.buildBackgroundStars();
    this.buildAuroraCurtains();

    this.scene.add(this.treeGroup);
    this.treeGroup.position.y = 0.28;
    this.buildStardustBase();
    this.buildStarTree(pixelRatio);
    this.buildBubbleHalo(pixelRatio);
    this.buildCommentParticles(pixelRatio);
    this.buildApexTopper();
    this.buildSnowflakes();

    this.setBreakdown(initialBreakdown, true);

    window.addEventListener('resize', this.handleResize);
    this.renderer.domElement.addEventListener('dblclick', this.resetCamera);

    this.animate();
  }

  private buildSkyBackdrop(): void {
    const skyGeo = new THREE.SphereGeometry(48, 32, 24);
    this.skyMaterial = new THREE.ShaderMaterial({
      vertexShader: SKY_VERTEX_SHADER,
      fragmentShader: SKY_FRAGMENT_SHADER,
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        uCenterColor: { value: this.currentColors.bgCenter.clone() },
        uEdgeColor: { value: this.currentColors.bgEdge.clone() },
      },
    });
    const skyMesh = new THREE.Mesh(skyGeo, this.skyMaterial);
    skyMesh.renderOrder = -10;
    this.scene.add(skyMesh);
  }

  private buildBackgroundStars(): void {
    const rand = mulberry32(99107);
    const positions = new Float32Array(BG_STAR_COUNT * 3);
    for (let i = 0; i < BG_STAR_COUNT; i++) {
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      const r = 24 + rand() * 14;
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi);
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      color: 0xdbeafe,
      size: 0.085,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const points = new THREE.Points(geo, mat);
    points.renderOrder = -8;
    this.scene.add(points);
  }

  private buildAuroraCurtains(): void {
    // 3 curved sky ribbons arcing high around the upper horizon so aurora shines at all 360° angles
    const layers = [
      { radius: 15.5, yBottom: 2.95, height: 6.4, seed: 1.2, arcStart: -Math.PI * 1.15, arcLen: Math.PI * 1.85 },
      { radius: 18.2, yBottom: 3.3, height: 7.2, seed: 4.7, arcStart: -Math.PI * 0.45, arcLen: Math.PI * 1.95 },
      { radius: 21.0, yBottom: 2.7, height: 7.8, seed: 8.3, arcStart: Math.PI * 0.15, arcLen: Math.PI * 1.85 },
    ];

    for (const cfg of layers) {
      const geo = new THREE.CylinderGeometry(
        cfg.radius * 0.94,
        cfg.radius,
        cfg.height,
        128,
        12,
        true,
        cfg.arcStart,
        cfg.arcLen
      );
      geo.translate(0, cfg.yBottom + cfg.height * 0.5, 0);

      const mat = new THREE.ShaderMaterial({
        vertexShader: AURORA_VERTEX_SHADER,
        fragmentShader: AURORA_FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uIntensity: { value: 0 },
          uSeed: { value: cfg.seed },
          uColorA: { value: this.currentColors.auroraPrimary.clone() },
          uColorB: { value: this.currentColors.auroraSecondary.clone() },
        },
      });

      const mesh = new THREE.Mesh(geo, mat);
      mesh.renderOrder = -5;
      this.auroraMaterials.push(mat);
      this.scene.add(mesh);
    }
  }

  private buildStarTree(pixelRatio: number): void {
    const rand = mulberry32(20261225);

    const positions = new Float32Array(STAR_COUNT * 3);
    const startPositions = new Float32Array(STAR_COUNT * 3);
    const orders = new Float32Array(STAR_COUNT);
    const sizes = new Float32Array(STAR_COUNT);
    const colorTs = new Float32Array(STAR_COUNT);
    const phases = new Float32Array(STAR_COUNT);
    const rots = new Float32Array(STAR_COUNT);
    const heroes = new Float32Array(STAR_COUNT);
    const fallDelays = new Float32Array(STAR_COUNT);

    // Stratified golden-ratio order so ANY traffic count forms a balanced complete tree
    const phi = 0.6180339887498949;

    const mainSpiralEnd = Math.floor(STAR_COUNT * 0.77);
    const innerFillEnd = Math.floor(STAR_COUNT * 0.89);

    for (let i = 0; i < STAR_COUNT; i++) {
      // Quasi-random stratified order across [0, 1]
      orders[i] = (i * phi + rand() * 0.015) % 1.0;

      let x = 0;
      let y = 0;
      let z = 0;
      let colorT = 0;
      let size = 14;
      let hero = 0;

      if (i < mainSpiralEnd) {
        // Lush intertwined helical star garlands (2 sweeping strands)
        const strand = i % 2;
        const u = rand();
        // More stars on wider lower turns while keeping tip rich & luminous
        const h = 1 - Math.pow(1 - u, 0.72);
        const coneR = coneRadiusAt(h);

        // 5.25 full wraps from base to apex
        const turns = 5.25;
        const baseAngle = h * Math.PI * 2 * turns + strand * Math.PI;

        // Plump billowing ribbon tube around helical centerline
        const tubeRMax = 0.27 * (1 - 0.52 * h) + 0.055;
        const tubeHMax = 0.18 * (1 - 0.46 * h) + 0.04;
        const radialDist = Math.pow(rand(), 0.62);
        const tubeAngle = rand() * Math.PI * 2;

        // Slight sweeping flourish at bottom ribbon tails
        const tailLift = h < 0.08 ? Math.pow((0.08 - h) / 0.08, 1.5) * 0.22 : 0;

        const r = Math.max(0.02, coneR + Math.cos(tubeAngle) * tubeRMax * radialDist + tailLift);
        const angleJitter = (rand() - 0.5) * 0.16;
        const theta = baseAngle + angleJitter;

        x = Math.cos(theta) * r;
        z = Math.sin(theta) * r;
        y = TREE_BASE_Y + h * TREE_HEIGHT + Math.sin(tubeAngle) * tubeHMax * radialDist;

        // Distinct pastel rainbow bands wrapping gracefully along each spiral turn
        colorT = (h * 2.05 + strand * 0.48 + (theta / (Math.PI * 2)) * 0.07 + (rand() - 0.5) * 0.04) % 1.0;
        if (colorT < 0) colorT += 1;

        size = (10.5 + rand() * 11.5) * (1.06 - 0.25 * h);
        hero = 0;
      } else if (i < innerFillEnd) {
        // Soft inner volumetric glow core so spirals have velvety depth
        const u = rand();
        const h = 1 - Math.pow(1 - u, 0.76);
        const coneR = coneRadiusAt(h);
        const r = coneR * (0.34 + rand() * 0.52);
        const theta = rand() * Math.PI * 2;

        x = Math.cos(theta) * r;
        z = Math.sin(theta) * r;
        y = TREE_BASE_Y + h * TREE_HEIGHT + (rand() - 0.5) * 0.14;

        colorT = (h * 2.05 + (theta / (Math.PI * 2)) * 0.22) % 1.0;
        size = (9.5 + rand() * 10) * (1.02 - 0.24 * h);
        hero = 0;
      } else {
        // Hero sparkling 4-point diamond stars perched along spiral crests & skirt edges
        const strand = i % 2;
        const u = rand();
        const h = 1 - Math.pow(1 - u, 0.78);
        const coneR = coneRadiusAt(h);
        const turns = 5.25;
        const theta = h * Math.PI * 2 * turns + strand * Math.PI + (rand() - 0.5) * 0.34;
        const r = coneR * (0.94 + rand() * 0.22);

        x = Math.cos(theta) * r;
        z = Math.sin(theta) * r;
        y = TREE_BASE_Y + h * TREE_HEIGHT + (rand() - 0.5) * 0.2;

        colorT = (h * 2.05 + strand * 0.48 + (rand() - 0.5) * 0.06) % 1.0;
        if (colorT < 0) colorT += 1;

        size = (18 + rand() * 17) * (1.05 - 0.24 * h);
        hero = 1;
      }

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
      sizes[i] = size;
      colorTs[i] = colorT;

      // Arrival start positions: shimmering star rain descending right from upper viewport edge
      const rainSpreadX = (rand() - 0.5) * 9.8;
      const rainSpreadZ = (rand() - 0.5) * 5.8;
      startPositions[i * 3] = rainSpreadX;
      startPositions[i * 3 + 1] = 4.5 + rand() * 3.4;
      startPositions[i * 3 + 2] = rainSpreadZ;

      phases[i] = rand();
      // Keep most 4-point stars crisp upright ±15° like the reference
      rots[i] = (rand() - 0.5) * 0.48;
      heroes[i] = hero;
      // Staggered arrival rain across [0..0.46] so stars rain visibly from the start
      const normH = Math.max(0, Math.min(1, (y - TREE_BASE_Y) / TREE_HEIGHT));
      fallDelays[i] = normH * 0.22 + rand() * 0.24;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('aStartPos', new THREE.BufferAttribute(startPositions, 3));
    geometry.setAttribute('aOrder', new THREE.BufferAttribute(orders, 1));
    geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute('aColorT', new THREE.BufferAttribute(colorTs, 1));
    geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    geometry.setAttribute('aRot', new THREE.BufferAttribute(rots, 1));
    geometry.setAttribute('aHero', new THREE.BufferAttribute(heroes, 1));
    geometry.setAttribute('aFallDelay', new THREE.BufferAttribute(fallDelays, 1));

    this.starMaterial = new THREE.ShaderMaterial({
      vertexShader: STAR_VERTEX_SHADER,
      fragmentShader: STAR_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: pixelRatio },
        uFillProgress: { value: 1 },
        uArrival: { value: 1 },
        uOverdrive: { value: 0 },
        uPalette: {
          value: this.currentColors.starPalette.map((c) => c.clone()),
        },
      },
    });

    const starPoints = new THREE.Points(geometry, this.starMaterial);
    starPoints.renderOrder = 2;
    this.treeGroup.add(starPoints);
  }

  private buildBubbleHalo(pixelRatio: number): void {
    const rand = mulberry32(417892);

    const positions = new Float32Array(BUBBLE_COUNT * 3);
    const orders = new Float32Array(BUBBLE_COUNT);
    const sizes = new Float32Array(BUBBLE_COUNT);
    const heightTs = new Float32Array(BUBBLE_COUNT);
    const phases = new Float32Array(BUBBLE_COUNT);
    const drifts = new Float32Array(BUBBLE_COUNT);

    const phi = 0.6180339887498949;

    for (let i = 0; i < BUBBLE_COUNT; i++) {
      orders[i] = (i * phi + rand() * 0.012) % 1.0;

      const u = rand();
      const h = 1 - Math.pow(1 - u, 0.76);
      const coneR = coneRadiusAt(h);

      // Airy conical mist enveloping the outside of the star tree
      const shellBias = Math.pow(rand(), 0.42);
      const haloExpand = 0.98 + shellBias * (0.44 + 0.30 * h);
      const extraAura = 0.10 + 0.28 * Math.sin(h * Math.PI);
      const r = coneR * haloExpand + extraAura * shellBias;
      const theta = rand() * Math.PI * 2;

      positions[i * 3] = Math.cos(theta) * r;
      positions[i * 3 + 1] = TREE_BASE_Y - 0.04 + h * (TREE_HEIGHT + 0.28) + (rand() - 0.5) * 0.22;
      positions[i * 3 + 2] = Math.sin(theta) * r;

      sizes[i] = 4.6 + Math.pow(rand(), 1.5) * 11.8;
      heightTs[i] = h;
      phases[i] = rand();
      drifts[i] = rand();
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('aOrder', new THREE.BufferAttribute(orders, 1));
    geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute('aHeightT', new THREE.BufferAttribute(heightTs, 1));
    geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    geometry.setAttribute('aDrift', new THREE.BufferAttribute(drifts, 1));

    this.bubbleMaterial = new THREE.ShaderMaterial({
      vertexShader: BUBBLE_VERTEX_SHADER,
      fragmentShader: BUBBLE_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: pixelRatio },
        uFillProgress: { value: 1 },
        uArrival: { value: 1 },
        uColorLow: { value: this.currentColors.bubbleLow.clone() },
        uColorHigh: { value: this.currentColors.bubbleHigh.clone() },
      },
    });

    const bubblePoints = new THREE.Points(geometry, this.bubbleMaterial);
    bubblePoints.renderOrder = 3;
    this.treeGroup.add(bubblePoints);
  }

  private buildStardustBase(): void {
    const rand = mulberry32(883127);

    const positions = new Float32Array(STARDUST_COUNT * 3);
    const orders = new Float32Array(STARDUST_COUNT);
    const sizes = new Float32Array(STARDUST_COUNT);
    const armStrengths = new Float32Array(STARDUST_COUNT);
    const phases = new Float32Array(STARDUST_COUNT);
    const radii = new Float32Array(STARDUST_COUNT);

    const phi = 0.6180339887498949;
    const armEnd = Math.floor(STARDUST_COUNT * 0.56);

    for (let i = 0; i < STARDUST_COUNT; i++) {
      orders[i] = (i * phi + rand() * 0.01) % 1.0;

      let r = 0;
      let theta = 0;
      let yJitter = 0;
      let strength = 0.4;

      if (i < armEnd) {
        // 2 bold luminous sweeping golden crescent spiral arms
        const arm = i % 2;
        // Bias radius toward the iconic golden ring between 1.65 and 3.55
        const t = rand();
        r = 1.32 + Math.pow(t, 0.72) * 2.45;
        const spiralAngle = arm * Math.PI + 2.45 * Math.log(r * 0.78 + 0.52);
        const spread = gaussianRandom(rand) * (0.14 + 0.14 * t);
        theta = spiralAngle + spread;
        yJitter = gaussianRandom(rand) * 0.045;
        // Brightest along the sweeping crest of each arm
        const radialRidge = Math.sin(Math.min(1, Math.max(0, (r - 1.3) / 2.45)) * Math.PI);
        strength = Math.max(0.2, Math.min(1, 0.55 + radialRidge * 0.45 - Math.abs(spread) * 0.7));
      } else {
        // Broad starry dust halo cradling the base
        r = 0.58 + Math.pow(rand(), 0.62) * 3.55;
        theta = rand() * Math.PI * 2;
        const spiralMatch = 0.5 + 0.5 * Math.cos(2 * (theta - 2.45 * Math.log(r * 0.78 + 0.52)));
        yJitter = gaussianRandom(rand) * (0.065 + r * 0.014);
        strength = 0.18 + spiralMatch * 0.46;
      }

      positions[i * 3] = Math.cos(theta) * r;
      positions[i * 3 + 1] = TREE_BASE_Y - 0.16 + yJitter;
      positions[i * 3 + 2] = Math.sin(theta) * r;

      sizes[i] = 2.6 + Math.pow(rand(), 1.8) * 6.8 + strength * 2.2;
      armStrengths[i] = strength;
      phases[i] = rand();
      radii[i] = r;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('aOrder', new THREE.BufferAttribute(orders, 1));
    geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute('aArmStrength', new THREE.BufferAttribute(armStrengths, 1));
    geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    geometry.setAttribute('aRadius', new THREE.BufferAttribute(radii, 1));

    this.dustMaterial = new THREE.ShaderMaterial({
      vertexShader: STARDUST_VERTEX_SHADER,
      fragmentShader: STARDUST_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
        uFillProgress: { value: 1 },
        uArrival: { value: 1 },
        uColorCore: { value: this.currentColors.dustCore.clone() },
        uColorOuter: { value: this.currentColors.dustOuter.clone() },
      },
    });

    const dustPoints = new THREE.Points(geometry, this.dustMaterial);
    dustPoints.renderOrder = 1;
    this.treeGroup.add(dustPoints);
  }

  private buildCommentParticles(pixelRatio: number): void {
    this.commentMaterial = new THREE.ShaderMaterial({
      vertexShader: COMMENT_STAR_VERTEX_SHADER,
      fragmentShader: COMMENT_STAR_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: pixelRatio },
        uArrival: { value: 1 },
        uCoreColor: { value: this.currentColors.topperCore.clone() },
        uHaloColor: { value: this.currentColors.topperHalo.clone() },
      },
    });
  }

  /**
   * Turns every real X reply comment into a glowing 3D wish-star ornament +
   * trailing word-sparkle dust particles orbiting smoothly around the tree!
   */
  public setComments(comments: XCommentItem[]): void {
    if (this.commentPoints) {
      this.treeGroup.remove(this.commentPoints);
      this.commentPoints.geometry.dispose();
      this.commentPoints = null;
    }
    this.commentAnchors = [];

    if (!comments.length) {
      this.commentProjectionCb?.([]);
      return;
    }

    const capped = comments.slice(0, 48);
    const rand = mulberry32(739103 + capped.length * 131);
    const goldenAngle = Math.PI * (3 - Math.sqrt(5)); // ~2.39996 rad for maximally even 3D spacing

    // Count total GPU vertices: 1 core star + trailing dust motes proportional to comment length/likes
    const motesPerComment = capped.map((c) => {
      const charFactor = Math.min(40, Math.max(12, Math.floor(c.text.length * 0.7)));
      const likeBonus = Math.min(18, Math.floor(Math.sqrt(Math.max(0, c.likes))));
      return 1 + charFactor + likeBonus;
    });
    const totalVerts = motesPerComment.reduce((acc, n) => acc + n, 0);

    const positions = new Float32Array(totalVerts * 3);
    const sizes = new Float32Array(totalVerts);
    const phases = new Float32Array(totalVerts);
    const isCores = new Float32Array(totalVerts);
    const colorMixes = new Float32Array(totalVerts);

    const phiHeight = 0.6180339887498949;
    let ptr = 0;
    for (let i = 0; i < capped.length; i++) {
      const comment = capped[i];
      // Golden-ratio stratified vertical distribution so every window spans base-to-crown evenly
      const frac = capped.length === 1 ? 0.52 : (i * phiHeight + 0.13) % 1;
      const h = 0.14 + frac * 0.72;
      const coneR = coneRadiusAt(h);
      const theta = i * goldenAngle + 0.45;
      const r = coneR * 1.12 + 0.24 + (i % 3) * 0.08;

      const ax = Math.cos(theta) * r;
      const ay = TREE_BASE_Y + h * TREE_HEIGHT;
      const az = Math.sin(theta) * r;
      const phase = rand();

      this.commentAnchors.push({
        comment,
        localPos: new THREE.Vector3(ax, ay, az),
        phase,
        slotIndex: i,
      });

      // Vertex 0: Radiant 8-ray celestial wish-star ornament core
      positions[ptr * 3] = ax;
      positions[ptr * 3 + 1] = ay;
      positions[ptr * 3 + 2] = az;
      sizes[ptr] = 24 + Math.min(14, Math.sqrt(Math.max(0, comment.likes)) * 1.6);
      phases[ptr] = phase;
      isCores[ptr] = 1;
      colorMixes[ptr] = 0.65 + rand() * 0.35;
      ptr++;

      // Trailing word-sparkle dust particles curving gently behind the wish-star along the helix
      const moteCount = motesPerComment[i] - 1;
      for (let m = 0; m < moteCount; m++) {
        const mt = (m + 1) / moteCount;
        const trailAngle = theta - mt * 0.42 + (rand() - 0.5) * 0.14;
        const trailR = r + (rand() - 0.5) * (0.14 + mt * 0.16);
        const trailY = ay + (rand() - 0.5) * (0.14 + mt * 0.12) - mt * 0.04;

        positions[ptr * 3] = Math.cos(trailAngle) * trailR;
        positions[ptr * 3 + 1] = trailY;
        positions[ptr * 3 + 2] = Math.sin(trailAngle) * trailR;
        sizes[ptr] = (3.4 + rand() * 5.2) * (1.15 - mt * 0.48);
        phases[ptr] = rand();
        isCores[ptr] = 0;
        colorMixes[ptr] = rand() * 0.85;
        ptr++;
      }
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    geometry.setAttribute('aIsCore', new THREE.BufferAttribute(isCores, 1));
    geometry.setAttribute('aColorMix', new THREE.BufferAttribute(colorMixes, 1));

    this.commentPoints = new THREE.Points(geometry, this.commentMaterial);
    this.commentPoints.renderOrder = 4;
    this.treeGroup.add(this.commentPoints);
  }

  public setCommentProjectionCallback(cb: ((items: ProjectedComment[]) => void) | null): void {
    this.commentProjectionCb = cb;
  }

  public setCommentsVisible(visible: boolean): void {
    this.commentsVisible = visible;
    if (!visible) {
      this.commentProjectionCb?.([]);
    }
  }

  private buildApexTopper(): void {
    const geo = new THREE.PlaneGeometry(1, 1);
    this.topperMaterial = new THREE.ShaderMaterial({
      vertexShader: TOPPER_VERTEX_SHADER,
      fragmentShader: TOPPER_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uScale: { value: 0.72 },
        uOpacity: { value: 1 },
        uCoreColor: { value: this.currentColors.topperCore.clone() },
        uHaloColor: { value: this.currentColors.topperHalo.clone() },
      },
    });

    const topper = new THREE.Mesh(geo, this.topperMaterial);
    topper.position.set(0, TREE_TOP_Y + 0.16, 0);
    topper.renderOrder = 5;
    this.treeGroup.add(topper);
  }

  private buildSnowflakes(): void {
    const rand = mulberry32(552109);
    const positions = new Float32Array(SNOW_COUNT * 3);
    this.snowVelocities = new Float32Array(SNOW_COUNT);
    this.snowPhases = new Float32Array(SNOW_COUNT);

    for (let i = 0; i < SNOW_COUNT; i++) {
      const r = 1.6 + rand() * 9.8;
      const theta = rand() * Math.PI * 2;
      positions[i * 3] = Math.cos(theta) * r;
      positions[i * 3 + 1] = -4.8 + rand() * 12.2;
      positions[i * 3 + 2] = Math.sin(theta) * r;

      this.snowVelocities[i] = 0.24 + rand() * 0.42;
      this.snowPhases[i] = rand() * Math.PI * 2;
    }

    this.snowGeometry = new THREE.BufferGeometry();
    this.snowGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const flakeTexture = createSnowflakeTexture();
    this.snowMaterial = new THREE.PointsMaterial({
      map: flakeTexture,
      color: this.currentColors.snowTint.clone(),
      size: 0.25,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.76,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const snowPoints = new THREE.Points(this.snowGeometry, this.snowMaterial);
    snowPoints.renderOrder = 6;
    this.scene.add(snowPoints);
  }

  public setTheme(theme: TreeTheme): void {
    this.targetColors = themeToColors(theme);
  }

  public setBreakdown(breakdown: LayerBreakdown, immediate = false): void {
    this.targetProgress.stars = breakdown.starsProgress;
    this.targetProgress.bubbles = breakdown.bubblesProgress;
    this.targetProgress.stardust = breakdown.stardustProgress;
    this.targetProgress.aurora = breakdown.auroraProgress;
    this.targetProgress.overdrive = breakdown.overdrive;

    if (immediate) {
      Object.assign(this.currentProgress, this.targetProgress);
    }
  }

  public setAutoRotate(enabled: boolean): void {
    this.autoRotateEnabled = enabled;
  }

  public resetCamera = (): void => {
    this.cameraResetting = true;
  };

  public playArrival(onTick?: ArrivalCallback): void {
    this.arrivalActive = true;
    this.arrivalElapsed = 0;
    this.arrivalValue = 0;
    this.arrivalCb = onTick ?? null;
    this.arrivalCb?.(0, false);
  }

  public finishArrivalImmediately(): void {
    if (!this.arrivalActive) return;
    this.arrivalActive = false;
    this.arrivalValue = 1;
    this.arrivalCb?.(1, true);
    this.arrivalCb = null;
  }

  private handleResize = (): void => {
    if (this.disposed) return;
    const width = this.container.clientWidth || window.innerWidth;
    const height = this.container.clientHeight || window.innerHeight;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();

    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(pixelRatio);
    this.composer.setSize(width, height);
    this.composer.setPixelRatio(pixelRatio);
    this.bloomPass.resolution.set(width, height);

    this.starMaterial.uniforms.uPixelRatio.value = pixelRatio;
    this.bubbleMaterial.uniforms.uPixelRatio.value = pixelRatio;
    this.dustMaterial.uniforms.uPixelRatio.value = pixelRatio;
    this.commentMaterial.uniforms.uPixelRatio.value = pixelRatio;
  };

  private updateSnow(dt: number, elapsed: number): void {
    const posAttr = this.snowGeometry.getAttribute('position') as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;
    for (let i = 0; i < SNOW_COUNT; i++) {
      const idx = i * 3;
      const phase = this.snowPhases[i];
      arr[idx + 1] -= this.snowVelocities[i] * dt;
      arr[idx] += Math.sin(elapsed * 0.55 + phase) * 0.14 * dt;
      arr[idx + 2] += Math.cos(elapsed * 0.45 + phase) * 0.10 * dt;

      if (arr[idx + 1] < -4.8) {
        arr[idx + 1] = 7.4;
      }
    }
    posAttr.needsUpdate = true;
  }

  private lerpThemeColors(dt: number): void {
    const t = 1 - Math.exp(-dt * 4.8);

    const paletteUniform = this.starMaterial.uniforms.uPalette.value as THREE.Color[];
    for (let i = 0; i < 6; i++) {
      this.currentColors.starPalette[i].lerp(this.targetColors.starPalette[i], t);
      paletteUniform[i].copy(this.currentColors.starPalette[i]);
    }

    this.currentColors.bubbleLow.lerp(this.targetColors.bubbleLow, t);
    this.currentColors.bubbleHigh.lerp(this.targetColors.bubbleHigh, t);
    this.bubbleMaterial.uniforms.uColorLow.value.copy(this.currentColors.bubbleLow);
    this.bubbleMaterial.uniforms.uColorHigh.value.copy(this.currentColors.bubbleHigh);

    this.currentColors.dustCore.lerp(this.targetColors.dustCore, t);
    this.currentColors.dustOuter.lerp(this.targetColors.dustOuter, t);
    this.dustMaterial.uniforms.uColorCore.value.copy(this.currentColors.dustCore);
    this.dustMaterial.uniforms.uColorOuter.value.copy(this.currentColors.dustOuter);

    this.currentColors.auroraPrimary.lerp(this.targetColors.auroraPrimary, t);
    this.currentColors.auroraSecondary.lerp(this.targetColors.auroraSecondary, t);
    for (const mat of this.auroraMaterials) {
      mat.uniforms.uColorA.value.copy(this.currentColors.auroraPrimary);
      mat.uniforms.uColorB.value.copy(this.currentColors.auroraSecondary);
    }

    this.currentColors.topperCore.lerp(this.targetColors.topperCore, t);
    this.currentColors.topperHalo.lerp(this.targetColors.topperHalo, t);
    this.topperMaterial.uniforms.uCoreColor.value.copy(this.currentColors.topperCore);
    this.topperMaterial.uniforms.uHaloColor.value.copy(this.currentColors.topperHalo);
    this.commentMaterial.uniforms.uCoreColor.value.copy(this.currentColors.topperCore);
    this.commentMaterial.uniforms.uHaloColor.value.copy(this.currentColors.topperHalo);

    this.currentColors.bgCenter.lerp(this.targetColors.bgCenter, t);
    this.currentColors.bgEdge.lerp(this.targetColors.bgEdge, t);
    this.skyMaterial.uniforms.uCenterColor.value.copy(this.currentColors.bgCenter);
    this.skyMaterial.uniforms.uEdgeColor.value.copy(this.currentColors.bgEdge);

    this.currentColors.snowTint.lerp(this.targetColors.snowTint, t);
    this.snowMaterial.color.copy(this.currentColors.snowTint);

    this.currentColors.bloomStrength +=
      (this.targetColors.bloomStrength - this.currentColors.bloomStrength) * t;
    this.bloomPass.strength =
      this.currentColors.bloomStrength + this.currentProgress.overdrive * 0.08;
  }

  private animate = (): void => {
    if (this.disposed) return;
    this.rafId = requestAnimationFrame(this.animate);

    const dt = Math.min(this.clock.getDelta(), 0.05);
    const elapsed = this.clock.elapsedTime;

    // Smoothly interpolate traffic fill ratios
    const progLerp = 1 - Math.exp(-dt * 5.2);
    this.currentProgress.stars += (this.targetProgress.stars - this.currentProgress.stars) * progLerp;
    this.currentProgress.bubbles += (this.targetProgress.bubbles - this.currentProgress.bubbles) * progLerp;
    this.currentProgress.stardust += (this.targetProgress.stardust - this.currentProgress.stardust) * progLerp;
    this.currentProgress.aurora += (this.targetProgress.aurora - this.currentProgress.aurora) * progLerp;
    this.currentProgress.overdrive +=
      (this.targetProgress.overdrive - this.currentProgress.overdrive) * progLerp;

    // Arrival condensation timeline
    if (this.arrivalActive) {
      this.arrivalElapsed += dt;
      const raw = Math.min(1, this.arrivalElapsed / this.arrivalDuration);
      this.arrivalValue = raw;
      const done = raw >= 1;
      this.arrivalCb?.(raw, done);
      if (done) {
        this.arrivalActive = false;
        this.arrivalCb = null;
      }
    }

    // Smooth camera reset on double-click
    if (this.cameraResetting) {
      const rt = 1 - Math.exp(-dt * 6.5);
      this.camera.position.lerp(this.defaultCamPos, rt);
      this.controls.target.lerp(this.defaultTarget, rt);
      if (this.camera.position.distanceTo(this.defaultCamPos) < 0.02) {
        this.camera.position.copy(this.defaultCamPos);
        this.controls.target.copy(this.defaultTarget);
        this.cameraResetting = false;
      }
    }

    // Graceful continuous rotation of the tree
    if (this.autoRotateEnabled && !this.userDragging) {
      this.treeGroup.rotation.y += dt * 0.24;
    }

    // Update shader uniforms
    this.starMaterial.uniforms.uTime.value = elapsed;
    this.starMaterial.uniforms.uFillProgress.value = this.currentProgress.stars;
    this.starMaterial.uniforms.uArrival.value = this.arrivalValue;
    this.starMaterial.uniforms.uOverdrive.value = this.currentProgress.overdrive;

    this.bubbleMaterial.uniforms.uTime.value = elapsed;
    this.bubbleMaterial.uniforms.uFillProgress.value = this.currentProgress.bubbles;
    this.bubbleMaterial.uniforms.uArrival.value = this.arrivalValue;

    this.dustMaterial.uniforms.uTime.value = elapsed;
    this.dustMaterial.uniforms.uFillProgress.value = this.currentProgress.stardust;
    this.dustMaterial.uniforms.uArrival.value = this.arrivalValue;

    this.commentMaterial.uniforms.uTime.value = elapsed;
    this.commentMaterial.uniforms.uArrival.value = this.arrivalValue;

    const auroraVis =
      Math.pow(this.currentProgress.aurora, 0.72) *
      THREE.MathUtils.smoothstep(this.arrivalValue, 0.52, 0.98) *
      (1 + this.currentProgress.overdrive * 0.24);
    for (const mat of this.auroraMaterials) {
      mat.uniforms.uTime.value = elapsed;
      mat.uniforms.uIntensity.value = auroraVis;
    }

    // Topper gently scales with early growth & appears gracefully near end of arrival
    const topperReveal = THREE.MathUtils.smoothstep(this.arrivalValue, 0.56, 0.96);
    const hasStars = THREE.MathUtils.smoothstep(this.currentProgress.stars, 0.0, 0.04);
    this.topperMaterial.uniforms.uTime.value = elapsed;
    this.topperMaterial.uniforms.uOpacity.value = topperReveal * hasStars;
    this.topperMaterial.uniforms.uScale.value = 0.56 + 0.22 * Math.sqrt(this.currentProgress.stars);

    this.lerpThemeColors(dt);
    this.updateSnow(dt, elapsed);

    this.controls.update();
    this.composer.render();
    this.emitCommentProjections(elapsed);
  };

  private emitCommentProjections(elapsed: number): void {
    if (!this.commentProjectionCb || !this.commentsVisible || this.commentAnchors.length === 0) {
      return;
    }

    const reveal = THREE.MathUtils.smoothstep(this.arrivalValue, 0.72, 1.0);
    if (reveal <= 0.01) {
      this.commentProjectionCb([]);
      return;
    }

    const width = this.container.clientWidth || window.innerWidth;
    const height = this.container.clientHeight || window.innerHeight;
    const total = this.commentAnchors.length;
    // Show up to 14 well-spaced comment whispers at a time, gently rotating window when >14
    const maxVisible = width < 640 ? 7 : 12;
    const windowOffset = total > maxVisible ? Math.floor(elapsed / 9) * 3 : 0;

    this.treeGroup.updateMatrixWorld();
    const projected: ProjectedComment[] = [];

    for (let k = 0; k < Math.min(total, maxVisible); k++) {
      const idx = (k + windowOffset) % total;
      const anchor = this.commentAnchors[idx];

      this.tmpWorldPos.copy(anchor.localPos);
      this.tmpWorldPos.y += Math.sin(elapsed * 1.15 + anchor.phase * 6.2831) * 0.065;
      this.treeGroup.localToWorld(this.tmpWorldPos);

      this.tmpViewPos.copy(this.tmpWorldPos).applyMatrix4(this.camera.matrixWorldInverse);
      this.tmpCenterView
        .set(0, this.tmpWorldPos.y, 0)
        .applyMatrix4(this.camera.matrixWorldInverse);

      // Smoothly fade in on front hemisphere of the tree and dissolve smoothly behind it
      const depthDelta = this.tmpViewPos.z - this.tmpCenterView.z;
      const frontVis = THREE.MathUtils.smoothstep(depthDelta, -0.15, 1.35);
      if (frontVis <= 0.02) continue;

      this.tmpProjPos.copy(this.tmpWorldPos).project(this.camera);
      if (this.tmpProjPos.z < -1 || this.tmpProjPos.z > 1) continue;

      const sx = (this.tmpProjPos.x * 0.5 + 0.5) * width;
      const sy = (-this.tmpProjPos.y * 0.5 + 0.5) * height;
      // Keep cleanly away from top header, side edges & bottom dock
      if (sx < 28 || sx > width - 28 || sy < 78 || sy > height - 116) continue;

      projected.push({
        comment: anchor.comment,
        x: sx,
        y: sy,
        opacity: frontVis * reveal * 0.92,
        scale: 0.84 + frontVis * 0.18,
        zIndex: Math.round(10 + frontVis * 30),
      });
    }

    this.commentProjectionCb(projected);
  }

  public dispose(): void {
    this.disposed = true;
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this.handleResize);
    this.renderer.domElement.removeEventListener('dblclick', this.resetCamera);
    this.controls.dispose();
    this.composer.dispose();
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}
