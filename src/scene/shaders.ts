export const STAR_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uFillProgress;
  uniform float uArrival;
  uniform float uOverdrive;
  uniform vec3 uPalette[6];

  attribute float aOrder;
  attribute float aSize;
  attribute float aColorT;
  attribute float aPhase;
  attribute float aRot;
  attribute float aHero;
  attribute vec3 aStartPos;
  attribute float aFallDelay;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vRot;
  varying float vHero;

  vec3 samplePalette(float t) {
    float x = fract(t) * 6.0;
    int idx = int(floor(x));
    float f = fract(x);
    f = f * f * (3.0 - 2.0 * f);

    vec3 c0 = uPalette[0];
    vec3 c1 = uPalette[1];
    if (idx == 1) { c0 = uPalette[1]; c1 = uPalette[2]; }
    else if (idx == 2) { c0 = uPalette[2]; c1 = uPalette[3]; }
    else if (idx == 3) { c0 = uPalette[3]; c1 = uPalette[4]; }
    else if (idx == 4) { c0 = uPalette[4]; c1 = uPalette[5]; }
    else if (idx == 5) { c0 = uPalette[5]; c1 = uPalette[0]; }
    return mix(c0, c1, f);
  }

  void main() {
    float trafficVis = smoothstep(aOrder - 0.014, aOrder + 0.014, uFillProgress);
    if (trafficVis <= 0.001) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 0.0;
      vAlpha = 0.0;
      vColor = vec3(0.0);
      vRot = 0.0;
      vHero = 0.0;
      return;
    }

    // Arrival cascade: rain down from top sky, then swirl smoothly into the spiral tree
    float localArr = clamp((uArrival - aFallDelay) / max(0.001, (1.0 - aFallDelay)), 0.0, 1.0);
    float inv = 1.0 - localArr;
    float eased = 1.0 - inv * inv * inv * inv;

    vec3 targetPos = position;
    float breathe = sin(uTime * 1.35 + aPhase * 6.2831 + targetPos.y * 1.4) * 0.022;
    targetPos.x += breathe * cos(aPhase * 6.2831);
    targetPos.z += breathe * sin(aPhase * 6.2831);
    targetPos.y += sin(uTime * 0.9 + aPhase * 9.0) * 0.014;

    float swirlAngle = (1.0 - eased) * (2.6 + aPhase * 0.45);
    vec3 pos = mix(aStartPos, targetPos, eased);
    float cs = cos(swirlAngle);
    float sn = sin(swirlAngle);
    pos.xz = mat2(cs, -sn, sn, cs) * pos.xz;
    pos.y += sin(eased * 3.14159265) * 0.28 * (1.0 - eased);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    vec4 centerView = modelViewMatrix * vec4(0.0, pos.y, 0.0, 1.0);

    // 360-degree view-space front/back depth separation so front spiral bands stay vivid & sculptural
    float depthDelta = mvPosition.z - centerView.z;
    float frontBoost = smoothstep(-2.15, 1.05, depthDelta);
    float depthFade = mix(0.24, 1.0, frontBoost);

    // Gentle organic sparkle twinkle
    float tw = 0.76 + 0.24 * sin(uTime * (2.0 + aHero * 1.8) + aPhase * 6.2831);
    float pulseWave = max(0.0, sin(uTime * 2.7 + aPhase * 11.0));
    float heroFlash = aHero > 0.5 ? (0.82 + 0.34 * pulseWave * pulseWave * pulseWave * pulseWave) : 1.0;

    // Bright visible star rain right from the top border during arrival
    float arrivalVis = smoothstep(0.0, 0.05, localArr);
    float rainBoost = mix(1.45, 1.0, smoothstep(0.05, 0.45, localArr));

    float hueShift = sin(uTime * 0.25 + aPhase * 6.2831) * 0.015;
    vec3 baseCol = samplePalette(aColorT + hueShift);
    vColor = mix(baseCol, vec3(1.0), aHero * 0.14 + uOverdrive * 0.05);

    // Boost size & brightness when tree is sparse (<2,500 views) so early seedlings sparkle clearly
    float sparseSizeBoost = mix(1.82, 1.0, smoothstep(0.02, 0.38, uFillProgress));
    float sparseAlphaBoost = mix(1.95, 1.0, smoothstep(0.02, 0.42, uFillProgress));

    // Gently dial alpha down slightly near the dense narrow tip so colors stay saturated instead of blowing white
    float apexDamp = mix(1.0, 0.62, smoothstep(0.65, 1.0, (targetPos.y + 2.02) / 4.52));
    float baseAlpha = mix(0.21, 0.72, aHero);
    vAlpha = clamp(
      baseAlpha * apexDamp * trafficVis * arrivalVis * depthFade * tw * heroFlash * sparseAlphaBoost * rainBoost,
      0.0,
      1.0
    );
    vRot = aRot + sin(uTime * 0.55 + aPhase * 6.2831) * 0.1;
    vHero = aHero;

    float dist = max(1.8, -mvPosition.z);
    float pointSize =
      aSize *
      sparseSizeBoost *
      mix(1.22, 1.0, smoothstep(0.05, 0.45, localArr)) *
      (0.92 + 0.14 * tw) *
      (1.0 + uOverdrive * 0.08) *
      uPixelRatio *
      (10.6 / dist);
    gl_PointSize = clamp(pointSize, 2.2, 62.0 * uPixelRatio);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const STAR_FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  varying float vRot;
  varying float vHero;

  void main() {
    if (vAlpha <= 0.002) discard;

    vec2 p = (gl_PointCoord - 0.5) * 2.0;
    float ca = cos(vRot);
    float sa = sin(vRot);
    vec2 q = vec2(p.x * ca - p.y * sa, p.x * sa + p.y * ca);
    vec2 a = max(abs(q), vec2(0.0001));

    // Razor-crisp concave 4-point diamond star (✦) with spec-safe smoothstep
    float starDist = pow(a.x, 0.56) + pow(a.y, 0.56);
    float crispStar = 1.0 - smoothstep(0.42, 0.98, starDist);
    float core = 1.0 - smoothstep(0.06, 0.52, starDist);

    // Soft pastel glow halo around each star
    float r2 = dot(p, p);
    float halo = exp(-r2 * 4.4) * (0.34 + 0.24 * vHero);

    float shape = clamp(crispStar * 0.96 + halo, 0.0, 1.0);
    if (shape <= 0.006) discard;

    // Keep pastel ribbons richly saturated with delicate pearly core glints
    vec3 col = mix(vColor, vec3(1.0), core * (0.10 + 0.26 * vHero));
    float finalAlpha = shape * vAlpha;

    gl_FragColor = vec4(col * finalAlpha, finalAlpha);
  }
`;

export const BUBBLE_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uFillProgress;
  uniform float uArrival;
  uniform vec3 uColorLow;
  uniform vec3 uColorHigh;

  attribute float aOrder;
  attribute float aSize;
  attribute float aHeightT;
  attribute float aPhase;
  attribute float aDrift;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float trafficVis = smoothstep(aOrder - 0.02, aOrder + 0.02, uFillProgress);
    float arrVis = smoothstep(0.45, 0.94, uArrival);
    if (trafficVis <= 0.001 || arrVis <= 0.001) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 0.0;
      vAlpha = 0.0;
      vColor = vec3(0.0);
      return;
    }

    vec3 pos = position;
    float floatY = sin(uTime * (0.52 + aDrift * 0.36) + aPhase * 6.2831) * 0.13;
    float sway = cos(uTime * 0.4 + aPhase * 4.5) * 0.07;
    pos.y += floatY;
    pos.x += sway * cos(aPhase * 6.2831);
    pos.z += sway * sin(aPhase * 6.2831);

    float arrScale = mix(0.65, 1.0, arrVis);
    pos.xz *= arrScale;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    vec4 centerView = modelViewMatrix * vec4(0.0, pos.y, 0.0, 1.0);
    float depthDelta = mvPosition.z - centerView.z;
    float depthFade = mix(0.38, 1.0, smoothstep(-3.0, 1.6, depthDelta));

    // Gently emphasize outer-rim silhouette bubbles so the inner star spirals shine cleanly
    float radialRim = smoothstep(0.15, 0.95, length(pos.xz) / 2.2);
    float twinkle = 0.56 + 0.44 * sin(uTime * 1.4 + aPhase * 9.0);
    float gradT = clamp(aHeightT + sin(aPhase * 3.0) * 0.12, 0.0, 1.0);
    vColor = mix(uColorLow, uColorHigh, gradT);

    vAlpha = 0.21 * mix(0.65, 1.12, radialRim) * trafficVis * arrVis * depthFade * twinkle;

    float dist = max(2.0, -mvPosition.z);
    float size = aSize * uPixelRatio * (10.2 / dist);
    gl_PointSize = clamp(size, 2.2, 28.0 * uPixelRatio);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const BUBBLE_FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    if (vAlpha <= 0.002) discard;

    vec2 p = (gl_PointCoord - 0.5) * 2.0;
    float r = length(p);
    if (r > 1.0) discard;

    // Delicate hollow circular bubble ring (○)
    float ring = exp(-pow((r - 0.77) / 0.12, 2.0));
    float sheen = (1.0 - smoothstep(0.0, 0.44, length(p - vec2(-0.34, -0.34)))) * 0.35;
    float fill = (1.0 - smoothstep(0.0, 0.86, r)) * 0.055;

    float shape = clamp(ring * 0.92 + fill + sheen * ring, 0.0, 1.0);
    vec3 col = mix(vColor, vec3(1.0), sheen * 0.55);
    float alpha = shape * vAlpha;

    gl_FragColor = vec4(col * alpha, alpha);
  }
`;

export const STARDUST_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uFillProgress;
  uniform float uArrival;
  uniform vec3 uColorCore;
  uniform vec3 uColorOuter;

  attribute float aOrder;
  attribute float aSize;
  attribute float aArmStrength;
  attribute float aPhase;
  attribute float aRadius;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float trafficVis = smoothstep(aOrder - 0.02, aOrder + 0.02, uFillProgress);
    float arrVis = smoothstep(0.46, 0.95, uArrival);
    if (trafficVis <= 0.001 || arrVis <= 0.001) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 0.0;
      vAlpha = 0.0;
      vColor = vec3(0.0);
      return;
    }

    float angularVel = 0.095 / (0.65 + aRadius * 0.35);
    float swirl = uTime * angularVel + (1.0 - arrVis) * 1.4;
    float cs = cos(swirl);
    float sn = sin(swirl);

    vec3 pos = position;
    pos.xz = mat2(cs, -sn, sn, cs) * pos.xz;
    pos.xz *= mix(1.32, 1.0, arrVis);
    pos.y += sin(uTime * 1.1 + aPhase * 6.2831 + aRadius * 1.8) * 0.022;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);

    float shimmer = 0.72 + 0.28 * sin(uTime * 2.2 + aPhase * 12.56);
    vColor = mix(uColorOuter, uColorCore, aArmStrength);

    float baseAlpha = mix(0.11, 0.29, aArmStrength);
    vAlpha = baseAlpha * trafficVis * arrVis * shimmer;

    float dist = max(2.0, -mvPosition.z);
    float size = aSize * uPixelRatio * (9.8 / dist);
    gl_PointSize = clamp(size, 1.4, 18.0 * uPixelRatio);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const STARDUST_FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    if (vAlpha <= 0.002) discard;

    vec2 p = (gl_PointCoord - 0.5) * 2.0;
    float r2 = dot(p, p);
    if (r2 > 1.0) discard;

    float glow = exp(-r2 * 4.4);
    float core = exp(-r2 * 14.0) * 0.45;
    vec3 col = mix(vColor, vec3(1.0, 0.98, 0.92), core);
    float alpha = glow * vAlpha;

    gl_FragColor = vec4(col * alpha, alpha);
  }
`;

export const AURORA_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uSeed;

  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 pos = position;

    float wave1 = sin(uv.x * 12.566 + uTime * 0.24 + uSeed) * 0.55;
    float wave2 = cos(uv.x * 25.132 - uTime * 0.16 + uSeed * 2.3) * 0.28;
    float radialDisplace = (wave1 + wave2) * (0.4 + 0.6 * uv.y);

    vec2 horiz = normalize(pos.xz + vec2(0.0001));
    pos.xz += horiz * radialDisplace;
    pos.y += sin(uv.x * 9.0 + uTime * 0.18 + uSeed) * 0.22 * uv.y;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

export const AURORA_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uIntensity;
  uniform float uSeed;
  uniform vec3 uColorA;
  uniform vec3 uColorB;

  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = p * 2.04 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    if (uIntensity <= 0.002) discard;

    float x = vUv.x * 10.5;
    float y = vUv.y;

    float drift = uTime * 0.13 + uSeed * 3.1;
    float curtain = fbm(vec2(x * 0.85 + drift, y * 0.42 - uTime * 0.04));
    float fineRays = fbm(vec2(x * 3.8 - drift * 1.2 + curtain * 1.35, y * 0.65));
    float verticalRibs = 0.5 + 0.5 * sin(x * 20.0 + curtain * 10.0 + uTime * 0.35);

    float cluster = smoothstep(0.28, 0.76, curtain);
    float rays = mix(0.42, 1.32, fineRays) * mix(0.74, 1.18, verticalRibs);

    float bottomEdge = smoothstep(0.0, 0.22, y);
    float topFade = pow(max(0.0001, 1.0 - y), 1.25);
    float lowerGlow = exp(-pow((y - 0.24) / 0.22, 2.0)) * 0.82;

    float edgeFade = smoothstep(0.0, 0.09, vUv.x) * (1.0 - smoothstep(0.91, 1.0, vUv.x));

    float alpha = cluster * rays * (bottomEdge * topFade + lowerGlow * bottomEdge) * edgeFade * uIntensity * 0.52;
    if (alpha <= 0.002) discard;

    vec3 col = mix(uColorA, uColorB, clamp(y * 1.25 + fineRays * 0.35 - 0.15, 0.0, 1.0));
    col += uColorA * lowerGlow * 0.35;

    gl_FragColor = vec4(col * alpha, alpha);
  }
`;

export const TOPPER_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uScale;

  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec4 mvCenter = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    float pulse = 1.0 + 0.08 * sin(uTime * 2.4);
    mvCenter.xy += position.xy * uScale * pulse;
    gl_Position = projectionMatrix * mvCenter;
  }
`;

export const TOPPER_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uOpacity;
  uniform vec3 uCoreColor;
  uniform vec3 uHaloColor;

  varying vec2 vUv;

  void main() {
    if (uOpacity <= 0.002) discard;

    vec2 p = (vUv - 0.5) * 2.0;
    vec2 a = max(abs(p), vec2(0.0001));

    // Crisp iconic apex 4-point diamond star (✦)
    float star = pow(a.x, 0.50) + pow(a.y, 0.50);
    float starBody = 1.0 - smoothstep(0.36, 0.88, star);
    float innerCore = 1.0 - smoothstep(0.04, 0.50, star);

    vec2 d = max(abs(vec2(p.x * 0.7071 - p.y * 0.7071, p.x * 0.7071 + p.y * 0.7071)), vec2(0.0001));
    float diagStar = (1.0 - smoothstep(0.14, 0.52, pow(d.x, 0.58) + pow(d.y, 0.58))) * 0.3;

    float r2 = dot(p, p);
    float aura = exp(-r2 * 4.5) * 0.56;
    float outerGlow = exp(-r2 * 1.8) * 0.18;

    float shimmer = 0.92 + 0.08 * sin(uTime * 3.8);
    float intensity = clamp(starBody * 1.15 + diagStar + aura + outerGlow, 0.0, 1.4) * shimmer * uOpacity;

    vec3 col = mix(uHaloColor, uCoreColor, clamp(starBody * 0.85 + innerCore * 0.5, 0.0, 1.0));
    col += vec3(0.42) * innerCore;

    gl_FragColor = vec4(col * intensity, clamp(intensity, 0.0, 1.0));
  }
`;

export const SKY_VERTEX_SHADER = /* glsl */ `
  varying vec3 vWorldDir;
  void main() {
    vWorldDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const SKY_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uCenterColor;
  uniform vec3 uEdgeColor;
  varying vec3 vWorldDir;

  void main() {
    float horizon = 1.0 - clamp(abs(vWorldDir.y), 0.0, 1.0);
    float radial = smoothstep(0.0, 1.0, pow(max(horizon, 0.0001), 1.6));
    vec3 col = mix(uEdgeColor, uCenterColor, radial * 0.75);
    gl_FragColor = vec4(col, 1.0);
  }
`;

export const COMMENT_STAR_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uArrival;
  uniform vec3 uCoreColor;
  uniform vec3 uHaloColor;

  attribute float aSize;
  attribute float aPhase;
  attribute float aIsCore;
  attribute float aColorMix;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vIsCore;
  varying float vPhase;

  void main() {
    float arrVis = smoothstep(0.55, 0.98, uArrival);
    if (arrVis <= 0.001) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 0.0;
      vAlpha = 0.0;
      vColor = vec3(0.0);
      vIsCore = 0.0;
      vPhase = 0.0;
      return;
    }

    vec3 pos = position;
    // Gentle vertical float synchronized with projected wish text anchors
    pos.y += sin(uTime * 1.15 + aPhase * 6.2831) * (aIsCore > 0.5 ? 0.065 : 0.085);
    if (aIsCore < 0.5) {
      // Micro dust motes orbiting delicately around their parent comment star
      float drift = uTime * 0.75 + aPhase * 6.2831;
      pos.x += cos(drift) * 0.035;
      pos.z += sin(drift) * 0.035;
    }

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    vec4 centerView = modelViewMatrix * vec4(0.0, pos.y, 0.0, 1.0);
    float depthDelta = mvPosition.z - centerView.z;
    float depthFade = mix(0.28, 1.0, smoothstep(-2.4, 1.4, depthDelta));

    float twinkle = 0.74 + 0.26 * sin(uTime * (2.6 + aIsCore * 1.4) + aPhase * 12.566);
    vColor = mix(uHaloColor, uCoreColor, clamp(aColorMix + aIsCore * 0.45, 0.0, 1.0));
    vAlpha = mix(0.42, 0.96, aIsCore) * arrVis * depthFade * twinkle;
    vIsCore = aIsCore;
    vPhase = aPhase;

    float dist = max(1.8, -mvPosition.z);
    float size = aSize * (0.92 + 0.16 * twinkle) * uPixelRatio * (11.2 / dist);
    gl_PointSize = clamp(size, 2.0, 56.0 * uPixelRatio);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const COMMENT_STAR_FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  varying float vIsCore;
  varying float vPhase;

  void main() {
    if (vAlpha <= 0.002) discard;

    vec2 p = (gl_PointCoord - 0.5) * 2.0;
    float r2 = dot(p, p);
    if (r2 > 1.0) discard;

    if (vIsCore > 0.5) {
      // Radiant 8-ray celestial wish ornament star (✧)
      vec2 a = max(abs(p), vec2(0.0001));
      float mainStar = 1.0 - smoothstep(0.32, 0.92, pow(a.x, 0.52) + pow(a.y, 0.52));
      vec2 d = max(abs(vec2(p.x * 0.7071 - p.y * 0.7071, p.x * 0.7071 + p.y * 0.7071)), vec2(0.0001));
      float diagStar = (1.0 - smoothstep(0.18, 0.62, pow(d.x, 0.56) + pow(d.y, 0.56))) * 0.45;
      float ring = exp(-pow((sqrt(r2) - 0.52) / 0.11, 2.0)) * 0.34;
      float halo = exp(-r2 * 4.2) * 0.55;
      float shape = clamp(mainStar + diagStar + ring + halo, 0.0, 1.0);
      vec3 col = mix(vColor, vec3(1.0), clamp(mainStar * 0.55, 0.0, 0.85));
      float alpha = shape * vAlpha;
      gl_FragColor = vec4(col * alpha, alpha);
    } else {
      // Soft glowing letter-sparkle mote trailing each comment
      float glow = exp(-r2 * 5.2);
      float center = exp(-r2 * 16.0) * 0.5;
      vec3 col = mix(vColor, vec3(1.0), center);
      float alpha = glow * vAlpha;
      gl_FragColor = vec4(col * alpha, alpha);
    }
  }
`;
