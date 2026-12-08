import{C as ie,G as ne,V as _t,W as le,A as ce,S as ue,a as de,b as P,P as he,O as fe,E as me,R as pe,U as ve,c as be,d as ge,e as we,f as D,B as ye,M as pt,g as $,h as f,i as Ft,j as F,k as j,l as Pe,D as Ce,m as Me,n as vt,o as Ae}from"./vendor-CD_Kdt_i.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const i of a.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&s(i)}).observe(document,{childList:!0,subtree:!0});function t(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function s(o){if(o.ep)return;o.ep=!0;const a=t(o);fetch(o.href,a)}})();const m={stars:1e4,bubbles:2e4,stardust:4e4,aurora:3e4},xe=m.stars+m.bubbles+m.stardust+m.aurora,Se=[{label:"初芽",views:500},{label:"星树",views:9800},{label:"泡泡",views:28e3},{label:"星河",views:66e3},{label:"极光",views:97002}];function ct(r){const e=Math.max(0,Math.floor(Number.isFinite(r)?r:0)),t=Math.min(e,m.stars),s=Math.max(0,e-m.stars),o=Math.min(s,m.bubbles),a=Math.max(0,s-m.bubbles),i=Math.min(a,m.stardust),n=Math.max(0,a-m.stardust),l=Math.min(n,m.aurora),p=Math.min(1,Math.max(0,e-xe)/1e5);let u=0,h="树星萌芽";return e>=7e4?(u=3,h=e>=1e5?"极光圆满":"极光初现"):e>=3e4?(u=2,h="星河涌动"):e>=1e4?(u=1,h="泡泡环绕"):e>=3e3&&(u=0,h="繁星成形"),{views:e,stars:t,starsMax:m.stars,bubbles:o,bubblesMax:m.bubbles,stardust:i,stardustMax:m.stardust,aurora:l,auroraMax:m.aurora,starsProgress:t/m.stars,bubblesProgress:o/m.bubbles,stardustProgress:i/m.stardust,auroraProgress:l/m.aurora,overdrive:p,activeTier:u,stageLabel:h}}const ut=Math.log10(10),Nt=Math.log10(15e4);function Ee(r){const e=Math.max(10,Math.min(15e4,r)),t=(Math.log10(e)-ut)/(Nt-ut);return Math.round(t*1e3)}function Te(r){const e=Math.max(0,Math.min(1,r/1e3)),t=Math.pow(10,ut+e*(Nt-ut));return t<100?Math.round(t):t<1e3?Math.round(t/10)*10:t<1e4?Math.round(t/50)*50:Math.round(t/100)*100}function H(r){return Math.floor(r).toLocaleString("en-US")}function Dt(r){return r>=1e8?`${(r/1e8).toFixed(1)}亿`:r>=1e4?`${(r/1e4).toFixed(r>=1e5?1:2)}万`:H(r)}const Re="";function Be(){return typeof window>"u"?!1:/(^|\.)(bilibili\.com|bilibilitoy\.com)$/i.test(window.location.hostname)}function Et(){if(typeof window>"u"||!Be())return null;const r=window.toy;return!r||typeof r!="object"?null:r}function Ie(r){const e=r.trim().match(/BV[0-9A-Za-z]{10}/);return e?e[0]:null}function Tt(r){if(!r)return[];if(Array.isArray(r))return r;if(typeof r=="object"){const e=r;for(const t of["videos","list","items","archives","data"]){const s=e[t];if(Array.isArray(s))return s;if(s&&typeof s=="object"){const o=Tt(s);if(o.length>0)return o}}}return[]}function Gt(r,e=""){const t=r.bvid||(r.aid?`av${r.aid}`:""),s=Number(r.stat?.view??r.stat?.play??r.view??r.play??0);return!t&&!Number.isFinite(s)?null:{bvid:t||"author-video",title:r.title||t||"作者关联视频",author:e,views:Math.max(0,Math.floor(Number.isFinite(s)?s:0)),likes:Number(r.stat?.like??r.like??0)||0,coins:Number(r.stat?.coin??r.coin??0)||0,source:"toy-sdk"}}async function Le(r){const e=Et();if(!e)return null;let t="";try{const s=await e.getAuthorProfile?.();t=s?.name||s?.uname||""}catch{}if(e.getAuthorVideoRange)try{const s=Math.floor(Date.now()/1e3),o=s-360*24*60*60,a=await e.getAuthorVideoRange({start:o,end:s}),i=Tt(a);if(i.length>0){const n=[...i].sort((h,c)=>Number(c.pubdate??c.created??0)-Number(h.pubdate??h.created??0)),p=n.find(h=>/圣诞|星愿|粒子树|christmas/i.test(h.title||""))??n[0],u=Gt(p,t);if(u)return u}}catch{return null}return null}function Ve(r,e=6e3){return new Promise((t,s)=>{const o=`__biliTreeCb_${Date.now()}_${Math.floor(Math.random()*1e5)}`,a=document.createElement("script"),i=window;let n=!1;const l=()=>{n||(n=!0,window.clearTimeout(p),delete i[o],a.remove())},p=window.setTimeout(()=>{l(),s(new Error("拉取超时，可直接拖动滑块体验各流量阶段"))},e);i[o]=u=>{l();const h=u?.data,c=h?.stat;if(u?.code!==0||!h||!c){s(new Error(u?.message||"未找到该视频，请检查 BV 号"));return}t({bvid:h.bvid||r,title:h.title||r,author:h.owner?.name||"",views:Number(c.view)||0,likes:Number(c.like)||0,coins:Number(c.coin)||0,source:"bili-proxy"})},a.onerror=()=>{l(),s(new Error("浏览器拦截了跨域接口，发布到 B 站 Toy 后将通过官方 SDK 自动读取播放量"))},a.src=`https://api.bilibili.com/x/web-interface/view?bvid=${encodeURIComponent(r)}&jsonp=jsonp&callback=${o}`,document.head.appendChild(a)})}async function _e(r){const e=Ie(r);if(!e)throw new Error("请输入有效的 B 站 BV 号或视频链接（如 BV1xx411c7mD）");const t=Et();if(t?.getAuthorVideos)try{const o=await t.getAuthorVideos({videos:[{bvid:e}]}),a=Tt(o);if(a.length>0){let i="";try{const l=await t.getAuthorProfile?.();i=l?.name||l?.uname||""}catch{}const n=Gt(a[0],i);if(n)return n}}catch{}if(typeof window<"u"&&/^(localhost|127\.0\.0\.1|\[::1\])$/.test(window.location.hostname))try{const o=`/api/bili/x/web-interface/view?bvid=${encodeURIComponent(e)}`,a=await fetch(o,{headers:{Accept:"application/json"}});if(a.ok){const i=await a.json();if(i?.code===0&&i?.data?.stat){const n=i.data;return{bvid:n.bvid||e,title:n.title||e,author:n.owner?.name||"",views:Number(n.stat.view)||0,likes:Number(n.stat.like)||0,coins:Number(n.stat.coin)||0,source:"bili-proxy"}}}}catch{}return Ve(e)}const Fe=`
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
`,ke=`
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
`,ze=`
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
`,He=`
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
`,Oe=`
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
`,Ne=`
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
`,De=`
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
`,Ge=`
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
`,Ue=`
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
`,We=`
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
`,$e=`
  varying vec3 vWorldDir;
  void main() {
    vWorldDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,je=`
  uniform vec3 uCenterColor;
  uniform vec3 uEdgeColor;
  varying vec3 vWorldDir;

  void main() {
    float horizon = 1.0 - clamp(abs(vWorldDir.y), 0.0, 1.0);
    float radial = smoothstep(0.0, 1.0, pow(max(horizon, 0.0001), 1.6));
    vec3 col = mix(uEdgeColor, uCenterColor, radial * 0.75);
    gl_FragColor = vec4(col, 1.0);
  }
`,C=m.stars,k=m.bubbles,I=m.stardust,q=220,kt=360,z=-2.02,G=4.52,qe=z+G;function X(r){let e=r>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function bt(r){const e=Math.max(1e-6,r()),t=r();return Math.sqrt(-2*Math.log(e))*Math.cos(2*Math.PI*t)}function Xe(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d"),s=128/2;t.clearRect(0,0,128,128),t.translate(s,s);const o=t.createRadialGradient(0,0,2,0,0,s*.85);o.addColorStop(0,"rgba(255,255,255,0.45)"),o.addColorStop(.45,"rgba(225,242,255,0.14)"),o.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=o,t.beginPath(),t.arc(0,0,s*.85,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(255,255,255,0.95)",t.lineCap="round";const a=s*.72;for(let n=0;n<6;n++){t.save(),t.rotate(n*Math.PI/3),t.lineWidth=3.2,t.beginPath(),t.moveTo(0,0),t.lineTo(0,-a),t.stroke(),t.lineWidth=2.4;const l=a*.25;t.beginPath(),t.moveTo(-l*.72,-20.275199999999998-l*.65),t.lineTo(0,-20.275199999999998),t.lineTo(l*.72,-20.275199999999998-l*.65),t.stroke(),t.lineWidth=2;const p=a*.19;t.beginPath(),t.moveTo(-p*.72,-33.1776-p*.65),t.lineTo(0,-33.1776),t.lineTo(p*.72,-33.1776-p*.65),t.stroke(),t.restore()}t.fillStyle="#ffffff",t.beginPath(),t.arc(0,0,4.2,0,Math.PI*2),t.fill();const i=new Ae(e);return i.needsUpdate=!0,i}function ot(r){const e=Math.max(0,Math.min(1,r)),t=2.02*Math.pow(1-e,.88)+.04,s=Math.exp(-e*9.5)*.18,o=1+.045*Math.sin(e*Math.PI*6.5);return(t+s)*o}function gt(r){return{starPalette:r.starPalette.map(e=>new P(e)),bubbleLow:new P(r.bubbleLow),bubbleHigh:new P(r.bubbleHigh),dustCore:new P(r.dustCore),dustOuter:new P(r.dustOuter),auroraPrimary:new P(r.auroraPrimary),auroraSecondary:new P(r.auroraSecondary),topperCore:new P(r.topperCore),topperHalo:new P(r.topperHalo),bgCenter:new P(r.bgCenter),bgEdge:new P(r.bgEdge),snowTint:new P(r.snowTint),bloomStrength:r.bloomStrength}}class Ye{container;renderer;scene;camera;controls;composer;bloomPass;clock=new ie;treeGroup=new ne;starMaterial;bubbleMaterial;dustMaterial;auroraMaterials=[];topperMaterial;skyMaterial;snowMaterial;snowGeometry;snowVelocities;snowPhases;currentColors;targetColors;currentProgress={stars:0,bubbles:0,stardust:0,aurora:0,overdrive:0};targetProgress={stars:1,bubbles:1,stardust:1,aurora:1,overdrive:0};arrivalActive=!1;arrivalElapsed=0;arrivalDuration=4.6;arrivalValue=1;arrivalCb=null;defaultCamPos=new _t(0,1.02,11.45);defaultTarget=new _t(0,.05,0);cameraResetting=!1;autoRotateEnabled=!0;userDragging=!1;rafId=0;disposed=!1;constructor(e,t,s){this.container=e,this.currentColors=gt(t),this.targetColors=gt(t);const o=e.clientWidth||window.innerWidth,a=e.clientHeight||window.innerHeight,i=Math.min(window.devicePixelRatio||1,2);this.renderer=new le({antialias:!0,powerPreference:"high-performance",alpha:!1}),this.renderer.setSize(o,a),this.renderer.setPixelRatio(i),this.renderer.toneMapping=ce,this.renderer.toneMappingExposure=1.05,this.renderer.outputColorSpace=ue,e.appendChild(this.renderer.domElement),this.scene=new de,this.scene.background=new P("#040508"),this.camera=new he(42,o/a,.1,120),this.camera.position.copy(this.defaultCamPos),this.controls=new fe(this.camera,this.renderer.domElement),this.controls.target.copy(this.defaultTarget),this.controls.enableDamping=!0,this.controls.dampingFactor=.055,this.controls.enablePan=!1,this.controls.rotateSpeed=.72,this.controls.zoomSpeed=.75,this.controls.minDistance=5.2,this.controls.maxDistance=15.5,this.controls.minPolarAngle=.56,this.controls.maxPolarAngle=1.72,this.controls.autoRotate=!1,this.controls.addEventListener("start",()=>{this.userDragging=!0,this.cameraResetting=!1}),this.controls.addEventListener("end",()=>{this.userDragging=!1}),this.composer=new me(this.renderer),this.composer.setPixelRatio(i),this.composer.setSize(o,a),this.composer.addPass(new pe(this.scene,this.camera)),this.bloomPass=new ve(new be(o,a),t.bloomStrength,.52,.66),this.composer.addPass(this.bloomPass),this.composer.addPass(new ge),this.buildSkyBackdrop(),this.buildBackgroundStars(),this.buildAuroraCurtains(),this.scene.add(this.treeGroup),this.treeGroup.position.y=.28,this.buildStardustBase(),this.buildStarTree(i),this.buildBubbleHalo(i),this.buildApexTopper(),this.buildSnowflakes(),this.setBreakdown(s,!0),window.addEventListener("resize",this.handleResize),this.renderer.domElement.addEventListener("dblclick",this.resetCamera),this.animate()}buildSkyBackdrop(){const e=new we(48,32,24);this.skyMaterial=new D({vertexShader:$e,fragmentShader:je,side:ye,depthWrite:!1,uniforms:{uCenterColor:{value:this.currentColors.bgCenter.clone()},uEdgeColor:{value:this.currentColors.bgEdge.clone()}}});const t=new pt(e,this.skyMaterial);t.renderOrder=-10,this.scene.add(t)}buildBackgroundStars(){const e=X(99107),t=new Float32Array(kt*3);for(let i=0;i<kt;i++){const n=e()*Math.PI*2,l=Math.acos(2*e()-1),p=24+e()*14;t[i*3]=p*Math.sin(l)*Math.cos(n),t[i*3+1]=p*Math.cos(l),t[i*3+2]=p*Math.sin(l)*Math.sin(n)}const s=new $;s.setAttribute("position",new f(t,3));const o=new Ft({color:14412542,size:.085,transparent:!0,opacity:.34,depthWrite:!1,blending:F}),a=new j(s,o);a.renderOrder=-8,this.scene.add(a)}buildAuroraCurtains(){const e=[{radius:15.5,yBottom:2.95,height:6.4,seed:1.2,arcStart:-Math.PI*1.15,arcLen:Math.PI*1.85},{radius:18.2,yBottom:3.3,height:7.2,seed:4.7,arcStart:-Math.PI*.45,arcLen:Math.PI*1.95},{radius:21,yBottom:2.7,height:7.8,seed:8.3,arcStart:Math.PI*.15,arcLen:Math.PI*1.85}];for(const t of e){const s=new Pe(t.radius*.94,t.radius,t.height,128,12,!0,t.arcStart,t.arcLen);s.translate(0,t.yBottom+t.height*.5,0);const o=new D({vertexShader:De,fragmentShader:Ge,transparent:!0,depthWrite:!1,side:Ce,blending:F,uniforms:{uTime:{value:0},uIntensity:{value:0},uSeed:{value:t.seed},uColorA:{value:this.currentColors.auroraPrimary.clone()},uColorB:{value:this.currentColors.auroraSecondary.clone()}}}),a=new pt(s,o);a.renderOrder=-5,this.auroraMaterials.push(o),this.scene.add(a)}}buildStarTree(e){const t=X(20261225),s=new Float32Array(C*3),o=new Float32Array(C*3),a=new Float32Array(C),i=new Float32Array(C),n=new Float32Array(C),l=new Float32Array(C),p=new Float32Array(C),u=new Float32Array(C),h=new Float32Array(C),c=.6180339887498949,w=Math.floor(C*.77),y=Math.floor(C*.89);for(let d=0;d<C;d++){a[d]=(d*c+t()*.015)%1;let T=0,A=0,x=0,S=0,tt=14,et=0;if(d<w){const _=d%2,B=t(),g=1-Math.pow(1-B,.72),N=ot(g),rt=g*Math.PI*2*5.25+_*Math.PI,at=.27*(1-.52*g)+.055,ae=.18*(1-.46*g)+.04,It=Math.pow(t(),.62),Lt=t()*Math.PI*2,oe=g<.08?Math.pow((.08-g)/.08,1.5)*.22:0,Vt=Math.max(.02,N+Math.cos(Lt)*at*It+oe),se=(t()-.5)*.16,mt=rt+se;T=Math.cos(mt)*Vt,x=Math.sin(mt)*Vt,A=z+g*G+Math.sin(Lt)*ae*It,S=(g*2.05+_*.48+mt/(Math.PI*2)*.07+(t()-.5)*.04)%1,S<0&&(S+=1),tt=(10.5+t()*11.5)*(1.06-.25*g),et=0}else if(d<y){const _=t(),B=1-Math.pow(1-_,.76),N=ot(B)*(.34+t()*.52),W=t()*Math.PI*2;T=Math.cos(W)*N,x=Math.sin(W)*N,A=z+B*G+(t()-.5)*.14,S=(B*2.05+W/(Math.PI*2)*.22)%1,tt=(9.5+t()*10)*(1.02-.24*B),et=0}else{const _=d%2,B=t(),g=1-Math.pow(1-B,.78),N=ot(g),rt=g*Math.PI*2*5.25+_*Math.PI+(t()-.5)*.34,at=N*(.94+t()*.22);T=Math.cos(rt)*at,x=Math.sin(rt)*at,A=z+g*G+(t()-.5)*.2,S=(g*2.05+_*.48+(t()-.5)*.06)%1,S<0&&(S+=1),tt=(18+t()*17)*(1.05-.24*g),et=1}s[d*3]=T,s[d*3+1]=A,s[d*3+2]=x,i[d]=tt,n[d]=S;const te=(t()-.5)*9.8,ee=(t()-.5)*5.8;o[d*3]=te,o[d*3+1]=4.5+t()*3.4,o[d*3+2]=ee,l[d]=t(),p[d]=(t()-.5)*.48,u[d]=et;const re=Math.max(0,Math.min(1,(A-z)/G));h[d]=re*.22+t()*.24}const b=new $;b.setAttribute("position",new f(s,3)),b.setAttribute("aStartPos",new f(o,3)),b.setAttribute("aOrder",new f(a,1)),b.setAttribute("aSize",new f(i,1)),b.setAttribute("aColorT",new f(n,1)),b.setAttribute("aPhase",new f(l,1)),b.setAttribute("aRot",new f(p,1)),b.setAttribute("aHero",new f(u,1)),b.setAttribute("aFallDelay",new f(h,1)),this.starMaterial=new D({vertexShader:Fe,fragmentShader:ke,transparent:!0,depthWrite:!1,blending:F,uniforms:{uTime:{value:0},uPixelRatio:{value:e},uFillProgress:{value:1},uArrival:{value:1},uOverdrive:{value:0},uPalette:{value:this.currentColors.starPalette.map(d=>d.clone())}}});const M=new j(b,this.starMaterial);M.renderOrder=2,this.treeGroup.add(M)}buildBubbleHalo(e){const t=X(417892),s=new Float32Array(k*3),o=new Float32Array(k),a=new Float32Array(k),i=new Float32Array(k),n=new Float32Array(k),l=new Float32Array(k),p=.6180339887498949;for(let c=0;c<k;c++){o[c]=(c*p+t()*.012)%1;const w=t(),y=1-Math.pow(1-w,.76),b=ot(y),M=Math.pow(t(),.42),d=.98+M*(.44+.3*y),T=.1+.28*Math.sin(y*Math.PI),A=b*d+T*M,x=t()*Math.PI*2;s[c*3]=Math.cos(x)*A,s[c*3+1]=z-.04+y*(G+.28)+(t()-.5)*.22,s[c*3+2]=Math.sin(x)*A,a[c]=4.6+Math.pow(t(),1.5)*11.8,i[c]=y,n[c]=t(),l[c]=t()}const u=new $;u.setAttribute("position",new f(s,3)),u.setAttribute("aOrder",new f(o,1)),u.setAttribute("aSize",new f(a,1)),u.setAttribute("aHeightT",new f(i,1)),u.setAttribute("aPhase",new f(n,1)),u.setAttribute("aDrift",new f(l,1)),this.bubbleMaterial=new D({vertexShader:ze,fragmentShader:He,transparent:!0,depthWrite:!1,blending:F,uniforms:{uTime:{value:0},uPixelRatio:{value:e},uFillProgress:{value:1},uArrival:{value:1},uColorLow:{value:this.currentColors.bubbleLow.clone()},uColorHigh:{value:this.currentColors.bubbleHigh.clone()}}});const h=new j(u,this.bubbleMaterial);h.renderOrder=3,this.treeGroup.add(h)}buildStardustBase(){const e=X(883127),t=new Float32Array(I*3),s=new Float32Array(I),o=new Float32Array(I),a=new Float32Array(I),i=new Float32Array(I),n=new Float32Array(I),l=.6180339887498949,p=Math.floor(I*.56);for(let c=0;c<I;c++){s[c]=(c*l+e()*.01)%1;let w=0,y=0,b=0,M=.4;if(c<p){const d=c%2,T=e();w=1.32+Math.pow(T,.72)*2.45;const A=d*Math.PI+2.45*Math.log(w*.78+.52),x=bt(e)*(.14+.14*T);y=A+x,b=bt(e)*.045;const S=Math.sin(Math.min(1,Math.max(0,(w-1.3)/2.45))*Math.PI);M=Math.max(.2,Math.min(1,.55+S*.45-Math.abs(x)*.7))}else{w=.58+Math.pow(e(),.62)*3.55,y=e()*Math.PI*2;const d=.5+.5*Math.cos(2*(y-2.45*Math.log(w*.78+.52)));b=bt(e)*(.065+w*.014),M=.18+d*.46}t[c*3]=Math.cos(y)*w,t[c*3+1]=z-.16+b,t[c*3+2]=Math.sin(y)*w,o[c]=2.6+Math.pow(e(),1.8)*6.8+M*2.2,a[c]=M,i[c]=e(),n[c]=w}const u=new $;u.setAttribute("position",new f(t,3)),u.setAttribute("aOrder",new f(s,1)),u.setAttribute("aSize",new f(o,1)),u.setAttribute("aArmStrength",new f(a,1)),u.setAttribute("aPhase",new f(i,1)),u.setAttribute("aRadius",new f(n,1)),this.dustMaterial=new D({vertexShader:Oe,fragmentShader:Ne,transparent:!0,depthWrite:!1,blending:F,uniforms:{uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uFillProgress:{value:1},uArrival:{value:1},uColorCore:{value:this.currentColors.dustCore.clone()},uColorOuter:{value:this.currentColors.dustOuter.clone()}}});const h=new j(u,this.dustMaterial);h.renderOrder=1,this.treeGroup.add(h)}buildApexTopper(){const e=new Me(1,1);this.topperMaterial=new D({vertexShader:Ue,fragmentShader:We,transparent:!0,depthWrite:!1,blending:F,uniforms:{uTime:{value:0},uScale:{value:.72},uOpacity:{value:1},uCoreColor:{value:this.currentColors.topperCore.clone()},uHaloColor:{value:this.currentColors.topperHalo.clone()}}});const t=new pt(e,this.topperMaterial);t.position.set(0,qe+.16,0),t.renderOrder=5,this.treeGroup.add(t)}buildSnowflakes(){const e=X(552109),t=new Float32Array(q*3);this.snowVelocities=new Float32Array(q),this.snowPhases=new Float32Array(q);for(let a=0;a<q;a++){const i=1.6+e()*9.8,n=e()*Math.PI*2;t[a*3]=Math.cos(n)*i,t[a*3+1]=-4.8+e()*12.2,t[a*3+2]=Math.sin(n)*i,this.snowVelocities[a]=.24+e()*.42,this.snowPhases[a]=e()*Math.PI*2}this.snowGeometry=new $,this.snowGeometry.setAttribute("position",new f(t,3));const s=Xe();this.snowMaterial=new Ft({map:s,color:this.currentColors.snowTint.clone(),size:.25,sizeAttenuation:!0,transparent:!0,opacity:.76,depthWrite:!1,blending:F});const o=new j(this.snowGeometry,this.snowMaterial);o.renderOrder=6,this.scene.add(o)}setTheme(e){this.targetColors=gt(e)}setBreakdown(e,t=!1){this.targetProgress.stars=e.starsProgress,this.targetProgress.bubbles=e.bubblesProgress,this.targetProgress.stardust=e.stardustProgress,this.targetProgress.aurora=e.auroraProgress,this.targetProgress.overdrive=e.overdrive,t&&Object.assign(this.currentProgress,this.targetProgress)}setAutoRotate(e){this.autoRotateEnabled=e}resetCamera=()=>{this.cameraResetting=!0};playArrival(e){this.arrivalActive=!0,this.arrivalElapsed=0,this.arrivalValue=0,this.arrivalCb=e??null,this.arrivalCb?.(0,!1)}finishArrivalImmediately(){this.arrivalActive&&(this.arrivalActive=!1,this.arrivalValue=1,this.arrivalCb?.(1,!0),this.arrivalCb=null)}handleResize=()=>{if(this.disposed)return;const e=this.container.clientWidth||window.innerWidth,t=this.container.clientHeight||window.innerHeight,s=Math.min(window.devicePixelRatio||1,2);this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t),this.renderer.setPixelRatio(s),this.composer.setSize(e,t),this.composer.setPixelRatio(s),this.bloomPass.resolution.set(e,t),this.starMaterial.uniforms.uPixelRatio.value=s,this.bubbleMaterial.uniforms.uPixelRatio.value=s,this.dustMaterial.uniforms.uPixelRatio.value=s};updateSnow(e,t){const s=this.snowGeometry.getAttribute("position"),o=s.array;for(let a=0;a<q;a++){const i=a*3,n=this.snowPhases[a];o[i+1]-=this.snowVelocities[a]*e,o[i]+=Math.sin(t*.55+n)*.14*e,o[i+2]+=Math.cos(t*.45+n)*.1*e,o[i+1]<-4.8&&(o[i+1]=7.4)}s.needsUpdate=!0}lerpThemeColors(e){const t=1-Math.exp(-e*4.8),s=this.starMaterial.uniforms.uPalette.value;for(let o=0;o<6;o++)this.currentColors.starPalette[o].lerp(this.targetColors.starPalette[o],t),s[o].copy(this.currentColors.starPalette[o]);this.currentColors.bubbleLow.lerp(this.targetColors.bubbleLow,t),this.currentColors.bubbleHigh.lerp(this.targetColors.bubbleHigh,t),this.bubbleMaterial.uniforms.uColorLow.value.copy(this.currentColors.bubbleLow),this.bubbleMaterial.uniforms.uColorHigh.value.copy(this.currentColors.bubbleHigh),this.currentColors.dustCore.lerp(this.targetColors.dustCore,t),this.currentColors.dustOuter.lerp(this.targetColors.dustOuter,t),this.dustMaterial.uniforms.uColorCore.value.copy(this.currentColors.dustCore),this.dustMaterial.uniforms.uColorOuter.value.copy(this.currentColors.dustOuter),this.currentColors.auroraPrimary.lerp(this.targetColors.auroraPrimary,t),this.currentColors.auroraSecondary.lerp(this.targetColors.auroraSecondary,t);for(const o of this.auroraMaterials)o.uniforms.uColorA.value.copy(this.currentColors.auroraPrimary),o.uniforms.uColorB.value.copy(this.currentColors.auroraSecondary);this.currentColors.topperCore.lerp(this.targetColors.topperCore,t),this.currentColors.topperHalo.lerp(this.targetColors.topperHalo,t),this.topperMaterial.uniforms.uCoreColor.value.copy(this.currentColors.topperCore),this.topperMaterial.uniforms.uHaloColor.value.copy(this.currentColors.topperHalo),this.currentColors.bgCenter.lerp(this.targetColors.bgCenter,t),this.currentColors.bgEdge.lerp(this.targetColors.bgEdge,t),this.skyMaterial.uniforms.uCenterColor.value.copy(this.currentColors.bgCenter),this.skyMaterial.uniforms.uEdgeColor.value.copy(this.currentColors.bgEdge),this.currentColors.snowTint.lerp(this.targetColors.snowTint,t),this.snowMaterial.color.copy(this.currentColors.snowTint),this.currentColors.bloomStrength+=(this.targetColors.bloomStrength-this.currentColors.bloomStrength)*t,this.bloomPass.strength=this.currentColors.bloomStrength+this.currentProgress.overdrive*.08}animate=()=>{if(this.disposed)return;this.rafId=requestAnimationFrame(this.animate);const e=Math.min(this.clock.getDelta(),.05),t=this.clock.elapsedTime,s=1-Math.exp(-e*5.2);if(this.currentProgress.stars+=(this.targetProgress.stars-this.currentProgress.stars)*s,this.currentProgress.bubbles+=(this.targetProgress.bubbles-this.currentProgress.bubbles)*s,this.currentProgress.stardust+=(this.targetProgress.stardust-this.currentProgress.stardust)*s,this.currentProgress.aurora+=(this.targetProgress.aurora-this.currentProgress.aurora)*s,this.currentProgress.overdrive+=(this.targetProgress.overdrive-this.currentProgress.overdrive)*s,this.arrivalActive){this.arrivalElapsed+=e;const n=Math.min(1,this.arrivalElapsed/this.arrivalDuration);this.arrivalValue=n;const l=n>=1;this.arrivalCb?.(n,l),l&&(this.arrivalActive=!1,this.arrivalCb=null)}if(this.cameraResetting){const n=1-Math.exp(-e*6.5);this.camera.position.lerp(this.defaultCamPos,n),this.controls.target.lerp(this.defaultTarget,n),this.camera.position.distanceTo(this.defaultCamPos)<.02&&(this.camera.position.copy(this.defaultCamPos),this.controls.target.copy(this.defaultTarget),this.cameraResetting=!1)}this.autoRotateEnabled&&!this.userDragging&&(this.treeGroup.rotation.y+=e*.24),this.starMaterial.uniforms.uTime.value=t,this.starMaterial.uniforms.uFillProgress.value=this.currentProgress.stars,this.starMaterial.uniforms.uArrival.value=this.arrivalValue,this.starMaterial.uniforms.uOverdrive.value=this.currentProgress.overdrive,this.bubbleMaterial.uniforms.uTime.value=t,this.bubbleMaterial.uniforms.uFillProgress.value=this.currentProgress.bubbles,this.bubbleMaterial.uniforms.uArrival.value=this.arrivalValue,this.dustMaterial.uniforms.uTime.value=t,this.dustMaterial.uniforms.uFillProgress.value=this.currentProgress.stardust,this.dustMaterial.uniforms.uArrival.value=this.arrivalValue;const o=Math.pow(this.currentProgress.aurora,.72)*vt.smoothstep(this.arrivalValue,.52,.98)*(1+this.currentProgress.overdrive*.24);for(const n of this.auroraMaterials)n.uniforms.uTime.value=t,n.uniforms.uIntensity.value=o;const a=vt.smoothstep(this.arrivalValue,.56,.96),i=vt.smoothstep(this.currentProgress.stars,0,.04);this.topperMaterial.uniforms.uTime.value=t,this.topperMaterial.uniforms.uOpacity.value=a*i,this.topperMaterial.uniforms.uScale.value=.56+.22*Math.sqrt(this.currentProgress.stars),this.lerpThemeColors(e),this.updateSnow(e,t),this.controls.update(),this.composer.render()};dispose(){this.disposed=!0,cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.handleResize),this.renderer.domElement.removeEventListener("dblclick",this.resetCamera),this.controls.dispose(),this.composer.dispose(),this.renderer.dispose(),this.renderer.domElement.remove()}}const K=[{id:"aurora-prism",name:"极光幻彩",subtitle:"虹彩四角星 · 翡翠极光",swatch:["#7ef5c5","#d08bff"],accent:"#7ef5c5",starPalette:["#ffc933","#ff6e4a","#ff5cc8","#7d6bff","#2ed8ff","#3eff92"],bubbleLow:"#4be8dc",bubbleHigh:"#b78cff",dustCore:"#ffe0a3",dustOuter:"#d9964a",auroraPrimary:"#1ef585",auroraSecondary:"#15b8cc",topperCore:"#ebffff",topperHalo:"#8ff6ff",bgCenter:"#0a0d14",bgEdge:"#040508",snowTint:"#edf6ff",bloomStrength:.36},{id:"frost-crystal",name:"冰雪琉璃",subtitle:"冰晶蓝白 · 极夜星穹",swatch:["#9be7ff","#6b8cff"],accent:"#9be7ff",starPalette:["#e8f9ff","#84ecff","#38b6ff","#587cff","#9699ff","#47f0de"],bubbleLow:"#70e2ff",bubbleHigh:"#a8bdff",dustCore:"#d8f1ff",dustOuter:"#5d8fd1",auroraPrimary:"#36ddff",auroraSecondary:"#5866ff",topperCore:"#ffffff",topperHalo:"#a3ebff",bgCenter:"#070d18",bgEdge:"#03050a",snowTint:"#f2faff",bloomStrength:.38},{id:"gilded-noel",name:"暖金圣诞",subtitle:"香槟流金 · 复古暖冬",swatch:["#ffd27d","#ff6e6e"],accent:"#ffd27d",starPalette:["#ffdc73","#ffa826","#ff4d42","#35cc74","#ffc947","#ff7c4d"],bubbleLow:"#ffc670",bubbleHigh:"#ff8da3",dustCore:"#ffe09c",dustOuter:"#c97b30",auroraPrimary:"#3ad47e",auroraSecondary:"#e8a238",topperCore:"#fff8db",topperHalo:"#ffd06b",bgCenter:"#110c09",bgEdge:"#050404",snowTint:"#fff7ea",bloomStrength:.37},{id:"sakura-dream",name:"樱粉梦境",subtitle:"粉黛星纱 · 玫瑰星云",swatch:["#ff9ed2","#d2a8ff"],accent:"#ffa6d5",starPalette:["#ffd6e8","#ff7cc2","#ff4fa1","#c073ff","#ff9c6e","#948cff"],bubbleLow:"#ff8cc8",bubbleHigh:"#c796ff",dustCore:"#ffd6e6",dustOuter:"#d4749c",auroraPrimary:"#f05ec0",auroraSecondary:"#8c66ff",topperCore:"#fff2f8",topperHalo:"#ff96d0",bgCenter:"#120a14",bgEdge:"#050308",snowTint:"#fff2f8",bloomStrength:.38},{id:"cyber-neon",name:"赛博霓虹",subtitle:"电光青紫 · 未来星塔",swatch:["#33f6ff","#ff47c2"],accent:"#42f5ff",starPalette:["#1ef5ff","#2eff8b","#ff2eb8","#8842ff","#2ea2ff","#ff4d8c"],bubbleLow:"#24ebff",bubbleHigh:"#ff52d4",dustCore:"#8cf7ff",dustOuter:"#8d42ff",auroraPrimary:"#ff2ec0",auroraSecondary:"#1aeaff",topperCore:"#e8ffff",topperHalo:"#4df4ff",bgCenter:"#090716",bgEdge:"#030309",snowTint:"#e6f7ff",bloomStrength:.42}];function Ke(r){return K.find(e=>e.id===r)??K[0]}const Ut="star_tree_theme_v1",Wt="star_tree_views_v1",dt=new URLSearchParams(window.location.search),st=dt.get("views"),Je=dt.get("style"),Ze=dt.get("bvid"),Qe=dt.get("instant")==="1",tr=(()=>{if(st!==null&&!Number.isNaN(Number(st)))return Math.max(0,Math.floor(Number(st)));const r=localStorage.getItem(Wt);return r!==null&&!Number.isNaN(Number(r))?Math.max(0,Math.floor(Number(r))):97002})();let J=Ke(Je??localStorage.getItem(Ut)),v=tr,E=null,Y=!0,O=!1,it=null,ht=!1,$t=!1;const jt=document.getElementById("stage"),er=document.getElementById("theme-tag"),wt=document.getElementById("meta-text"),Pt=document.getElementById("theme-swatches"),rr=document.getElementById("dock-views"),ar=document.getElementById("dock-stage"),qt=document.getElementById("btn-traffic"),Z=document.getElementById("btn-live"),nt=document.getElementById("btn-rotate"),or=document.getElementById("btn-replay"),sr=document.getElementById("btn-hide-ui"),Xt=document.getElementById("btn-restore-ui"),ir=document.getElementById("btn-close-panel"),Yt=document.getElementById("traffic-panel"),yt=document.getElementById("bound-video-label"),Ct=document.getElementById("views-input"),Mt=document.getElementById("views-slider"),At=document.getElementById("preset-row"),nr=document.getElementById("bili-form"),xt=document.getElementById("bili-input"),zt=document.getElementById("btn-bili-sync"),L=document.getElementById("bili-status"),Rt=document.getElementById("gesture-hint"),St=document.getElementById("arrival-overlay"),Ht=Array.from(St.querySelectorAll(".arrival-cell")),lr=[document.getElementById("arr-stars"),document.getElementById("arr-bubbles"),document.getElementById("arr-dust"),document.getElementById("arr-aurora")],cr=[document.getElementById("arr-bar-0"),document.getElementById("arr-bar-1"),document.getElementById("arr-bar-2"),document.getElementById("arr-bar-3")],ur=Array.from(Yt.querySelectorAll(".tier-chip")),dr=[document.getElementById("tier-val-0"),document.getElementById("tier-val-1"),document.getElementById("tier-val-2"),document.getElementById("tier-val-3")],hr=[document.getElementById("tier-prog-0"),document.getElementById("tier-prog-1"),document.getElementById("tier-prog-2"),document.getElementById("tier-prog-3")],fr=ct(v),ft=new Ye(jt,J,fr);function Kt(r){document.documentElement.style.setProperty("--accent",r.accent),er.textContent=r.name}function mr(){Pt.innerHTML="";for(const r of K){const e=document.createElement("button");e.type="button",e.className="swatch-btn",e.dataset.themeId=r.id,e.dataset.name=r.name,e.setAttribute("role","radio"),e.setAttribute("aria-label",`${r.name}风格`),e.setAttribute("aria-checked",String(r.id===J.id)),e.style.background=`linear-gradient(135deg, ${r.swatch[0]}, ${r.swatch[1]})`,e.style.setProperty("--swatch-glow",r.accent),r.id===J.id&&e.classList.add("is-active"),e.addEventListener("click",()=>Jt(r)),Pt.appendChild(e)}}function Jt(r){J=r,localStorage.setItem(Ut,r.id),ft.setTheme(r),Kt(r);for(const e of Array.from(Pt.querySelectorAll(".swatch-btn"))){const t=e.dataset.themeId===r.id;e.classList.toggle("is-active",t),e.setAttribute("aria-checked",String(t))}}function pr(){At.innerHTML="";for(const r of Se){const e=document.createElement("button");e.type="button",e.className="preset-chip",e.dataset.views=String(r.views),e.textContent=`${r.label} ${Dt(r.views)}`,e.addEventListener("click",()=>{Q(),E=null,R(),V(r.views)}),At.appendChild(e)}}function R(){if(E){const r=O?" · 实时增长中":"";wt.textContent=`${E.title}${r}`,yt.textContent=`已绑定：${E.title}${E.author?` · UP ${E.author}`:""}`}else O?(wt.textContent=`实时流量涌入中 · ${H(v)} 播放`,yt.textContent="正在模拟视频播放量实时增长，星叶持续绽放"):(wt.textContent="视频每播放一次 · 点亮一片星叶",yt.textContent="拖动滑块体验不同播放量，或绑定 B 站 BV 号")}function V(r,e={}){v=Math.max(0,Math.floor(r)),localStorage.setItem(Wt,String(v));const t=ct(v);ft.setBreakdown(t),rr.textContent=H(v),ar.textContent=t.stageLabel;const s=[t.stars,t.bubbles,t.stardust,t.aurora],o=[t.starsProgress,t.bubblesProgress,t.stardustProgress,t.auroraProgress];for(let a=0;a<4;a++)dr[a].textContent=H(s[a]),hr[a].style.width=`${Math.round(o[a]*100)}%`,ur[a].classList.toggle("is-lit",s[a]>0);e.syncInput!==!1&&(Ct.value=String(v)),e.syncSlider!==!1&&(Mt.value=String(Ee(v)));for(const a of Array.from(At.querySelectorAll(".preset-chip"))){const i=Number(a.dataset.views);a.classList.toggle("is-active",Math.abs(i-v)<=20)}O&&R()}function U(r){ht=r,Yt.hidden=!r,qt.setAttribute("aria-expanded",String(r)),r&&Rt.classList.add("is-faded")}function Bt(r){$t=r,document.body.classList.toggle("is-pure",r),Xt.hidden=!r,r&&U(!1)}function Q(){O&&(O=!1,it!==null&&(window.clearInterval(it),it=null),document.body.classList.remove("is-live"),Z.classList.remove("is-active"),Z.setAttribute("aria-pressed","false"),R())}function vr(){if(O){Q();return}v>=96e3&&V(1200),O=!0,document.body.classList.add("is-live"),Z.classList.add("is-active"),Z.setAttribute("aria-pressed","true"),R(),it=window.setInterval(()=>{let r=0;v<1e4?r=Math.floor(140+Math.random()*260):v<3e4?r=Math.floor(320+Math.random()*520):v<7e4?r=Math.floor(550+Math.random()*900):v<105e3?r=Math.floor(420+Math.random()*680):r=Math.floor(40+Math.random()*90),V(v+r)},160)}function Zt(){U(!1),document.body.classList.add("is-arriving"),St.classList.add("is-visible");const r=ct(v);ft.playArrival((e,t)=>{const s=1-Math.pow(1-e,2.2),o=Math.floor(r.views*s),a=ct(o),i=[a.stars,a.bubbles,a.stardust,a.aurora],n=[a.starsProgress,a.bubblesProgress,a.stardustProgress,a.auroraProgress];for(let l=0;l<4;l++)lr[l].textContent=H(i[l]),cr[l].style.width=`${Math.round(n[l]*100)}%`,Ht[l].classList.toggle("is-lit",i[l]>0||l===0),Ht[l].classList.toggle("is-active",l===a.activeTier);t&&window.setTimeout(()=>{St.classList.remove("is-visible"),document.body.classList.remove("is-arriving")},420)})}async function Qt(r){L.className="bili-status",L.textContent="正在读取视频播放量…",zt.disabled=!0;try{const e=await _e(r);Q(),E=e,R(),V(e.views),L.className="bili-status is-ok",L.textContent=`已同步 ${e.bvid} · ${H(e.views)} 播放（赞 ${Dt(e.likes)}）`}catch(e){L.className="bili-status is-error",L.textContent=e instanceof Error?e.message:"同步失败，请稍后重试"}finally{zt.disabled=!1}}qt.addEventListener("click",()=>U(!ht));ir.addEventListener("click",()=>U(!1));nt.addEventListener("click",()=>{Y=!Y,ft.setAutoRotate(Y),nt.classList.toggle("is-active",Y),nt.setAttribute("aria-pressed",String(Y))});Z.addEventListener("click",vr);or.addEventListener("click",()=>{Zt()});sr.addEventListener("click",()=>Bt(!0));Xt.addEventListener("click",()=>Bt(!1));Mt.addEventListener("input",()=>{Q(),E=null,R(),V(Te(Number(Mt.value)),{syncSlider:!1})});Ct.addEventListener("input",()=>{const r=Number(Ct.value);!Number.isNaN(r)&&r>=0&&(Q(),E=null,R(),V(r,{syncInput:!1}))});nr.addEventListener("submit",r=>{r.preventDefault(),Qt(xt.value)});jt.addEventListener("pointerdown",()=>{Rt.classList.add("is-faded"),ht&&U(!1)});window.addEventListener("keydown",r=>{const e=r.target?.tagName;e==="INPUT"||e==="TEXTAREA"||(r.key==="h"||r.key==="H"?Bt(!$t):r.key===" "?(r.preventDefault(),nt.click()):r.key==="Escape"&&ht?U(!1):r.key>="1"&&r.key<=String(K.length)&&Jt(K[Number(r.key)-1]))});window.setTimeout(()=>{Rt.classList.add("is-faded")},10500);Kt(J);mr();pr();V(v);R();const lt=Et(),Ot=r=>{const e=Math.max(0,Number(r?.safeArea?.bottom)||0),t=Math.max(0,Number(r?.safeArea?.top)||0);document.documentElement.style.setProperty("--safe-bottom",`${e}px`),document.documentElement.style.setProperty("--safe-top",`${t}px`)};if(lt){try{lt.getContainerState?.().then(Ot).catch(()=>{})}catch{}try{lt.onContainerChange?.(Ot)}catch{}}async function br(){const r=Ze||Re;if(r){xt.value=r,await Qt(r);return}if(lt&&st===null){const e=await Le();e&&e.views>0&&(E=e,xt.value=e.bvid,R(),V(e.views),L.className="bili-status is-ok",L.textContent=`已自动联动 UP 主视频 · ${H(e.views)} 播放`)}}const gr=Promise.race([br(),new Promise(r=>window.setTimeout(r,900))]);gr.finally(()=>{Qe||Zt()});
