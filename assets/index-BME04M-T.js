import{C as _e,G as Le,V as X,W as Ve,A as Ne,S as Fe,a as ze,b as E,P as He,O as Oe,E as Ue,R as De,U as $e,c as Ge,d as We,e as je,f as q,B as Xe,M as Ut,g as at,h as b,i as ne,j as O,k as it,l as qe,D as Ye,m as Ke,n as pt,o as Ze}from"./vendor-CD_Kdt_i.js";(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const i of o)if(i.type==="childList")for(const a of i.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&s(a)}).observe(document,{childList:!0,subtree:!0});function t(o){const i={};return o.integrity&&(i.integrity=o.integrity),o.referrerPolicy&&(i.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?i.credentials="include":o.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(o){if(o.ep)return;o.ep=!0;const i=t(o);fetch(o.href,i)}})();const g={stars:1e4,bubbles:2e4,stardust:4e4,aurora:3e4},Je=g.stars+g.bubbles+g.stardust+g.aurora,U={views:25e3,likes:1500,reposts:300,replies:80},Qe=[{label:"初芽",views:500},{label:"星树",views:9800},{label:"泡泡",views:28e3},{label:"星河",views:66e3},{label:"极光",views:97002}],tr=[{label:"刚发出",metrics:{views:320,likes:18,reposts:5,replies:4}},{label:"小火",metrics:{views:6800,likes:420,reposts:76,replies:24}},{label:"热帖",metrics:{views:48e3,likes:2600,reposts:420,replies:96}},{label:"爆款",metrics:{views:32e4,likes:12800,reposts:2400,replies:580}}];function St(e,r){if(e<=0)return 0;const t=Math.min(1,e/r);return Math.min(1,Math.max(.035,Math.pow(t,.56)))}function fe(e){const r=Math.max(0,Math.floor(Number.isFinite(e.views)?e.views:0)),t=Math.max(0,Math.floor(Number.isFinite(e.likes)?e.likes:0)),s=Math.max(0,Math.floor(Number.isFinite(e.reposts)?e.reposts:0)),o=Math.max(0,Math.floor(Number.isFinite(e.replies)?e.replies:0)),i=r>0?r:Math.max(t*18+s*40+o*30,0),a=St(i,U.views),n=St(t,U.likes),l=St(s,U.reposts),m=St(o,U.replies),c=Math.round(a*g.stars),d=Math.round(n*g.bubbles),u=Math.round(l*g.stardust),h=Math.round(m*g.aurora),v=i/U.views+t/U.likes+s/U.reposts+o/U.replies,f=Math.min(1,Math.max(0,(v-4)/8));let w=0,p="初绽微光";return o>0&&m>=.72?(w=3,p=f>.2?"极光盛放":"星语极光"):s>0&&l>=.45?(w=2,p="星河涌动"):t>0&&n>=.3?(w=1,p="泡泡轻舞"):i>=1500&&(w=0,p="繁星成形"),{mode:"x",views:i,metricValues:[i,t,s,o],metricLabels:["观看 · 树星","点赞 · 泡泡","转发 · 星砂","评论 · 极光"],stars:c,starsMax:g.stars,bubbles:d,bubblesMax:g.bubbles,stardust:u,stardustMax:g.stardust,aurora:h,auroraMax:g.aurora,starsProgress:a,bubblesProgress:n,stardustProgress:l,auroraProgress:m,overdrive:f,activeTier:w,stageLabel:p}}function pe(e){const r=Math.max(0,Math.floor(Number.isFinite(e)?e:0)),t=Math.min(r,g.stars),s=Math.max(0,r-g.stars),o=Math.min(s,g.bubbles),i=Math.max(0,s-g.bubbles),a=Math.min(i,g.stardust),n=Math.max(0,i-g.stardust),l=Math.min(n,g.aurora),m=Math.min(1,Math.max(0,r-Je)/1e5);let c=0,d="树星萌芽";return r>=7e4?(c=3,d=r>=1e5?"极光圆满":"极光初现"):r>=3e4?(c=2,d="星河涌动"):r>=1e4?(c=1,d="泡泡环绕"):r>=3e3&&(c=0,d="繁星成形"),{mode:"video",views:r,metricValues:[t,o,a,l],metricLabels:["树星","泡泡","星砂","极光"],stars:t,starsMax:g.stars,bubbles:o,bubblesMax:g.bubbles,stardust:a,stardustMax:g.stardust,aurora:l,auroraMax:g.aurora,starsProgress:t/g.stars,bubblesProgress:o/g.bubbles,stardustProgress:a/g.stardust,auroraProgress:l/g.aurora,overdrive:m,activeTier:c,stageLabel:d}}const Ft=Math.log10(10),ve=Math.log10(15e4);function er(e){const r=Math.max(10,Math.min(15e4,e)),t=(Math.log10(r)-Ft)/(ve-Ft);return Math.round(t*1e3)}function rr(e){const r=Math.max(0,Math.min(1,e/1e3)),t=Math.pow(10,Ft+r*(ve-Ft));return t<100?Math.round(t):t<1e3?Math.round(t/10)*10:t<1e4?Math.round(t/50)*50:Math.round(t/100)*100}function mt(e){return Math.floor(e).toLocaleString("en-US")}function z(e){return e>=1e8?`${(e/1e8).toFixed(1)}亿`:e>=1e4?`${(e/1e4).toFixed(e>=1e5?1:2)}万`:mt(e)}const or="";function sr(){return typeof window>"u"?!1:/(^|\.)(bilibili\.com|bilibilitoy\.com)$/i.test(window.location.hostname)}function qt(){if(typeof window>"u"||!sr())return null;const e=window.toy;return!e||typeof e!="object"?null:e}function ge(e){const r=e.trim().match(/BV[0-9A-Za-z]{10}/);return r?r[0]:null}function Yt(e){if(!e)return[];if(Array.isArray(e))return e;if(typeof e=="object"){const r=e;for(const t of["videos","list","items","archives","data"]){const s=r[t];if(Array.isArray(s))return s;if(s&&typeof s=="object"){const o=Yt(s);if(o.length>0)return o}}}return[]}function be(e,r=""){const t=e.bvid||(e.aid?`av${e.aid}`:""),s=Number(e.stat?.view??e.stat?.play??e.view??e.play??0);return!t&&!Number.isFinite(s)?null:{bvid:t||"author-video",title:e.title||t||"作者关联视频",author:r,views:Math.max(0,Math.floor(Number.isFinite(s)?s:0)),likes:Number(e.stat?.like??e.like??0)||0,coins:Number(e.stat?.coin??e.coin??0)||0,source:"toy-sdk"}}async function ar(e){const r=qt();if(!r)return null;let t="";try{const s=await r.getAuthorProfile?.();t=s?.name||s?.uname||""}catch{}if(r.getAuthorVideoRange)try{const s=Math.floor(Date.now()/1e3),o=s-360*24*60*60,i=await r.getAuthorVideoRange({start:o,end:s}),a=Yt(i);if(a.length>0){const n=[...a].sort((d,u)=>Number(u.pubdate??u.created??0)-Number(d.pubdate??d.created??0)),m=n.find(d=>/圣诞|星愿|粒子树|christmas/i.test(d.title||""))??n[0],c=be(m,t);if(c)return c}}catch{return null}return null}function ir(e,r=6e3){return new Promise((t,s)=>{const o=`__biliTreeCb_${Date.now()}_${Math.floor(Math.random()*1e5)}`,i=document.createElement("script"),a=window;let n=!1;const l=()=>{n||(n=!0,window.clearTimeout(m),delete a[o],i.remove())},m=window.setTimeout(()=>{l(),s(new Error("拉取超时，可直接拖动滑块体验各流量阶段"))},r);a[o]=c=>{l();const d=c?.data,u=d?.stat;if(c?.code!==0||!d||!u){s(new Error(c?.message||"未找到该视频，请检查 BV 号"));return}t({bvid:d.bvid||e,title:d.title||e,author:d.owner?.name||"",views:Number(u.view)||0,likes:Number(u.like)||0,coins:Number(u.coin)||0,source:"bili-proxy"})},i.onerror=()=>{l(),s(new Error("浏览器拦截了跨域接口，可直接粘贴 X 帖子链接或拖动滑块体验"))},i.src=`https://api.bilibili.com/x/web-interface/view?bvid=${encodeURIComponent(e)}&jsonp=jsonp&callback=${o}`,document.head.appendChild(i)})}async function nr(e){const r=ge(e);if(!r)throw new Error("请输入有效的 B 站 BV 号或视频链接（如 BV1xx411c7mD）");const t=qt();if(t?.getAuthorVideos)try{const o=await t.getAuthorVideos({videos:[{bvid:r}]}),i=Yt(o);if(i.length>0){let a="";try{const l=await t.getAuthorProfile?.();a=l?.name||l?.uname||""}catch{}const n=be(i[0],a);if(n)return n}}catch{}if(typeof window<"u"&&/^(localhost|127\.0\.0\.1|\[::1\])$/.test(window.location.hostname))try{const o=`/api/bili/x/web-interface/view?bvid=${encodeURIComponent(r)}`,i=await fetch(o,{headers:{Accept:"application/json"}});if(i.ok){const a=await i.json();if(a?.code===0&&a?.data?.stat){const n=a.data;return{bvid:n.bvid||r,title:n.title||r,author:n.owner?.name||"",views:Number(n.stat.view)||0,likes:Number(n.stat.like)||0,coins:Number(n.stat.coin)||0,source:"bili-proxy"}}}}catch{}return ir(r)}const lr=`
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
`,cr=`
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
`,ur=`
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
`,dr=`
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
`,hr=`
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
`,mr=`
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
`,fr=`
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
`,pr=`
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
`,vr=`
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
`,gr=`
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
`,br=`
  varying vec3 vWorldDir;
  void main() {
    vWorldDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,wr=`
  uniform vec3 uCenterColor;
  uniform vec3 uEdgeColor;
  varying vec3 vWorldDir;

  void main() {
    float horizon = 1.0 - clamp(abs(vWorldDir.y), 0.0, 1.0);
    float radial = smoothstep(0.0, 1.0, pow(max(horizon, 0.0001), 1.6));
    vec3 col = mix(uEdgeColor, uCenterColor, radial * 0.75);
    gl_FragColor = vec4(col, 1.0);
  }
`,yr=`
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
`,xr=`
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
`,R=g.stars,Y=g.bubbles,D=g.stardust,vt=220,le=360,$=-2.02,K=4.52,Pr=$+K;function nt(e){let r=e>>>0;return()=>{r|=0,r=r+1831565813|0;let t=Math.imul(r^r>>>15,1|r);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Dt(e){const r=Math.max(1e-6,e()),t=e();return Math.sqrt(-2*Math.log(r))*Math.cos(2*Math.PI*t)}function Cr(){const r=document.createElement("canvas");r.width=128,r.height=128;const t=r.getContext("2d"),s=128/2;t.clearRect(0,0,128,128),t.translate(s,s);const o=t.createRadialGradient(0,0,2,0,0,s*.85);o.addColorStop(0,"rgba(255,255,255,0.45)"),o.addColorStop(.45,"rgba(225,242,255,0.14)"),o.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=o,t.beginPath(),t.arc(0,0,s*.85,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(255,255,255,0.95)",t.lineCap="round";const i=s*.72;for(let n=0;n<6;n++){t.save(),t.rotate(n*Math.PI/3),t.lineWidth=3.2,t.beginPath(),t.moveTo(0,0),t.lineTo(0,-i),t.stroke(),t.lineWidth=2.4;const l=i*.25;t.beginPath(),t.moveTo(-l*.72,-20.275199999999998-l*.65),t.lineTo(0,-20.275199999999998),t.lineTo(l*.72,-20.275199999999998-l*.65),t.stroke(),t.lineWidth=2;const m=i*.19;t.beginPath(),t.moveTo(-m*.72,-33.1776-m*.65),t.lineTo(0,-33.1776),t.lineTo(m*.72,-33.1776-m*.65),t.stroke(),t.restore()}t.fillStyle="#ffffff",t.beginPath(),t.arc(0,0,4.2,0,Math.PI*2),t.fill();const a=new Ze(r);return a.needsUpdate=!0,a}function gt(e){const r=Math.max(0,Math.min(1,e)),t=2.02*Math.pow(1-r,.88)+.04,s=Math.exp(-r*9.5)*.18,o=1+.045*Math.sin(r*Math.PI*6.5);return(t+s)*o}function $t(e){return{starPalette:e.starPalette.map(r=>new E(r)),bubbleLow:new E(e.bubbleLow),bubbleHigh:new E(e.bubbleHigh),dustCore:new E(e.dustCore),dustOuter:new E(e.dustOuter),auroraPrimary:new E(e.auroraPrimary),auroraSecondary:new E(e.auroraSecondary),topperCore:new E(e.topperCore),topperHalo:new E(e.topperHalo),bgCenter:new E(e.bgCenter),bgEdge:new E(e.bgEdge),snowTint:new E(e.snowTint),bloomStrength:e.bloomStrength}}class Mr{container;renderer;scene;camera;controls;composer;bloomPass;clock=new _e;treeGroup=new Le;starMaterial;bubbleMaterial;dustMaterial;auroraMaterials=[];topperMaterial;skyMaterial;snowMaterial;snowGeometry;snowVelocities;snowPhases;commentPoints=null;commentMaterial;commentAnchors=[];commentProjectionCb=null;commentsVisible=!0;tmpWorldPos=new X;tmpViewPos=new X;tmpCenterView=new X;tmpProjPos=new X;currentColors;targetColors;currentProgress={stars:0,bubbles:0,stardust:0,aurora:0,overdrive:0};targetProgress={stars:1,bubbles:1,stardust:1,aurora:1,overdrive:0};arrivalActive=!1;arrivalElapsed=0;arrivalDuration=4.6;arrivalValue=1;arrivalCb=null;defaultCamPos=new X(0,1.02,11.45);defaultTarget=new X(0,.05,0);cameraResetting=!1;autoRotateEnabled=!0;userDragging=!1;rafId=0;disposed=!1;constructor(r,t,s){this.container=r,this.currentColors=$t(t),this.targetColors=$t(t);const o=r.clientWidth||window.innerWidth,i=r.clientHeight||window.innerHeight,a=Math.min(window.devicePixelRatio||1,2);this.renderer=new Ve({antialias:!0,powerPreference:"high-performance",alpha:!1}),this.renderer.setSize(o,i),this.renderer.setPixelRatio(a),this.renderer.toneMapping=Ne,this.renderer.toneMappingExposure=1.05,this.renderer.outputColorSpace=Fe,r.appendChild(this.renderer.domElement),this.scene=new ze,this.scene.background=new E("#040508"),this.camera=new He(42,o/i,.1,120),this.camera.position.copy(this.defaultCamPos),this.controls=new Oe(this.camera,this.renderer.domElement),this.controls.target.copy(this.defaultTarget),this.controls.enableDamping=!0,this.controls.dampingFactor=.055,this.controls.enablePan=!1,this.controls.rotateSpeed=.72,this.controls.zoomSpeed=.75,this.controls.minDistance=5.2,this.controls.maxDistance=15.5,this.controls.minPolarAngle=.56,this.controls.maxPolarAngle=1.72,this.controls.autoRotate=!1,this.controls.addEventListener("start",()=>{this.userDragging=!0,this.cameraResetting=!1}),this.controls.addEventListener("end",()=>{this.userDragging=!1}),this.composer=new Ue(this.renderer),this.composer.setPixelRatio(a),this.composer.setSize(o,i),this.composer.addPass(new De(this.scene,this.camera)),this.bloomPass=new $e(new Ge(o,i),t.bloomStrength,.52,.66),this.composer.addPass(this.bloomPass),this.composer.addPass(new We),this.buildSkyBackdrop(),this.buildBackgroundStars(),this.buildAuroraCurtains(),this.scene.add(this.treeGroup),this.treeGroup.position.y=.28,this.buildStardustBase(),this.buildStarTree(a),this.buildBubbleHalo(a),this.buildCommentParticles(a),this.buildApexTopper(),this.buildSnowflakes(),this.setBreakdown(s,!0),window.addEventListener("resize",this.handleResize),this.renderer.domElement.addEventListener("dblclick",this.resetCamera),this.animate()}buildSkyBackdrop(){const r=new je(48,32,24);this.skyMaterial=new q({vertexShader:br,fragmentShader:wr,side:Xe,depthWrite:!1,uniforms:{uCenterColor:{value:this.currentColors.bgCenter.clone()},uEdgeColor:{value:this.currentColors.bgEdge.clone()}}});const t=new Ut(r,this.skyMaterial);t.renderOrder=-10,this.scene.add(t)}buildBackgroundStars(){const r=nt(99107),t=new Float32Array(le*3);for(let a=0;a<le;a++){const n=r()*Math.PI*2,l=Math.acos(2*r()-1),m=24+r()*14;t[a*3]=m*Math.sin(l)*Math.cos(n),t[a*3+1]=m*Math.cos(l),t[a*3+2]=m*Math.sin(l)*Math.sin(n)}const s=new at;s.setAttribute("position",new b(t,3));const o=new ne({color:14412542,size:.085,transparent:!0,opacity:.34,depthWrite:!1,blending:O}),i=new it(s,o);i.renderOrder=-8,this.scene.add(i)}buildAuroraCurtains(){const r=[{radius:15.5,yBottom:2.95,height:6.4,seed:1.2,arcStart:-Math.PI*1.15,arcLen:Math.PI*1.85},{radius:18.2,yBottom:3.3,height:7.2,seed:4.7,arcStart:-Math.PI*.45,arcLen:Math.PI*1.95},{radius:21,yBottom:2.7,height:7.8,seed:8.3,arcStart:Math.PI*.15,arcLen:Math.PI*1.85}];for(const t of r){const s=new qe(t.radius*.94,t.radius,t.height,128,12,!0,t.arcStart,t.arcLen);s.translate(0,t.yBottom+t.height*.5,0);const o=new q({vertexShader:fr,fragmentShader:pr,transparent:!0,depthWrite:!1,side:Ye,blending:O,uniforms:{uTime:{value:0},uIntensity:{value:0},uSeed:{value:t.seed},uColorA:{value:this.currentColors.auroraPrimary.clone()},uColorB:{value:this.currentColors.auroraSecondary.clone()}}}),i=new Ut(s,o);i.renderOrder=-5,this.auroraMaterials.push(o),this.scene.add(i)}}buildStarTree(r){const t=nt(20261225),s=new Float32Array(R*3),o=new Float32Array(R*3),i=new Float32Array(R),a=new Float32Array(R),n=new Float32Array(R),l=new Float32Array(R),m=new Float32Array(R),c=new Float32Array(R),d=new Float32Array(R),u=.6180339887498949,h=Math.floor(R*.77),v=Math.floor(R*.89);for(let p=0;p<R;p++){i[p]=(p*u+t()*.015)%1;let T=0,I=0,M=0,A=0,W=14,H=0;if(p<h){const k=p%2,S=t(),P=1-Math.pow(1-S,.72),N=gt(P),Mt=P*Math.PI*2*5.25+k*Math.PI,At=.27*(1-.52*P)+.055,Re=.18*(1-.46*P)+.04,se=Math.pow(t(),.62),ae=t()*Math.PI*2,ke=P<.08?Math.pow((.08-P)/.08,1.5)*.22:0,ie=Math.max(.02,N+Math.cos(ae)*At*se+ke),Be=(t()-.5)*.16,Ot=Mt+Be;T=Math.cos(Ot)*ie,M=Math.sin(Ot)*ie,I=$+P*K+Math.sin(ae)*Re*se,A=(P*2.05+k*.48+Ot/(Math.PI*2)*.07+(t()-.5)*.04)%1,A<0&&(A+=1),W=(10.5+t()*11.5)*(1.06-.25*P),H=0}else if(p<v){const k=t(),S=1-Math.pow(1-k,.76),N=gt(S)*(.34+t()*.52),j=t()*Math.PI*2;T=Math.cos(j)*N,M=Math.sin(j)*N,I=$+S*K+(t()-.5)*.14,A=(S*2.05+j/(Math.PI*2)*.22)%1,W=(9.5+t()*10)*(1.02-.24*S),H=0}else{const k=p%2,S=t(),P=1-Math.pow(1-S,.78),N=gt(P),Mt=P*Math.PI*2*5.25+k*Math.PI+(t()-.5)*.34,At=N*(.94+t()*.22);T=Math.cos(Mt)*At,M=Math.sin(Mt)*At,I=$+P*K+(t()-.5)*.2,A=(P*2.05+k*.48+(t()-.5)*.06)%1,A<0&&(A+=1),W=(18+t()*17)*(1.05-.24*P),H=1}s[p*3]=T,s[p*3+1]=I,s[p*3+2]=M,a[p]=W,n[p]=A;const xt=(t()-.5)*9.8,Pt=(t()-.5)*5.8;o[p*3]=xt,o[p*3+1]=4.5+t()*3.4,o[p*3+2]=Pt,l[p]=t(),m[p]=(t()-.5)*.48,c[p]=H;const Ct=Math.max(0,Math.min(1,(I-$)/K));d[p]=Ct*.22+t()*.24}const f=new at;f.setAttribute("position",new b(s,3)),f.setAttribute("aStartPos",new b(o,3)),f.setAttribute("aOrder",new b(i,1)),f.setAttribute("aSize",new b(a,1)),f.setAttribute("aColorT",new b(n,1)),f.setAttribute("aPhase",new b(l,1)),f.setAttribute("aRot",new b(m,1)),f.setAttribute("aHero",new b(c,1)),f.setAttribute("aFallDelay",new b(d,1)),this.starMaterial=new q({vertexShader:lr,fragmentShader:cr,transparent:!0,depthWrite:!1,blending:O,uniforms:{uTime:{value:0},uPixelRatio:{value:r},uFillProgress:{value:1},uArrival:{value:1},uOverdrive:{value:0},uPalette:{value:this.currentColors.starPalette.map(p=>p.clone())}}});const w=new it(f,this.starMaterial);w.renderOrder=2,this.treeGroup.add(w)}buildBubbleHalo(r){const t=nt(417892),s=new Float32Array(Y*3),o=new Float32Array(Y),i=new Float32Array(Y),a=new Float32Array(Y),n=new Float32Array(Y),l=new Float32Array(Y),m=.6180339887498949;for(let u=0;u<Y;u++){o[u]=(u*m+t()*.012)%1;const h=t(),v=1-Math.pow(1-h,.76),f=gt(v),w=Math.pow(t(),.42),p=.98+w*(.44+.3*v),T=.1+.28*Math.sin(v*Math.PI),I=f*p+T*w,M=t()*Math.PI*2;s[u*3]=Math.cos(M)*I,s[u*3+1]=$-.04+v*(K+.28)+(t()-.5)*.22,s[u*3+2]=Math.sin(M)*I,i[u]=4.6+Math.pow(t(),1.5)*11.8,a[u]=v,n[u]=t(),l[u]=t()}const c=new at;c.setAttribute("position",new b(s,3)),c.setAttribute("aOrder",new b(o,1)),c.setAttribute("aSize",new b(i,1)),c.setAttribute("aHeightT",new b(a,1)),c.setAttribute("aPhase",new b(n,1)),c.setAttribute("aDrift",new b(l,1)),this.bubbleMaterial=new q({vertexShader:ur,fragmentShader:dr,transparent:!0,depthWrite:!1,blending:O,uniforms:{uTime:{value:0},uPixelRatio:{value:r},uFillProgress:{value:1},uArrival:{value:1},uColorLow:{value:this.currentColors.bubbleLow.clone()},uColorHigh:{value:this.currentColors.bubbleHigh.clone()}}});const d=new it(c,this.bubbleMaterial);d.renderOrder=3,this.treeGroup.add(d)}buildStardustBase(){const r=nt(883127),t=new Float32Array(D*3),s=new Float32Array(D),o=new Float32Array(D),i=new Float32Array(D),a=new Float32Array(D),n=new Float32Array(D),l=.6180339887498949,m=Math.floor(D*.56);for(let u=0;u<D;u++){s[u]=(u*l+r()*.01)%1;let h=0,v=0,f=0,w=.4;if(u<m){const p=u%2,T=r();h=1.32+Math.pow(T,.72)*2.45;const I=p*Math.PI+2.45*Math.log(h*.78+.52),M=Dt(r)*(.14+.14*T);v=I+M,f=Dt(r)*.045;const A=Math.sin(Math.min(1,Math.max(0,(h-1.3)/2.45))*Math.PI);w=Math.max(.2,Math.min(1,.55+A*.45-Math.abs(M)*.7))}else{h=.58+Math.pow(r(),.62)*3.55,v=r()*Math.PI*2;const p=.5+.5*Math.cos(2*(v-2.45*Math.log(h*.78+.52)));f=Dt(r)*(.065+h*.014),w=.18+p*.46}t[u*3]=Math.cos(v)*h,t[u*3+1]=$-.16+f,t[u*3+2]=Math.sin(v)*h,o[u]=2.6+Math.pow(r(),1.8)*6.8+w*2.2,i[u]=w,a[u]=r(),n[u]=h}const c=new at;c.setAttribute("position",new b(t,3)),c.setAttribute("aOrder",new b(s,1)),c.setAttribute("aSize",new b(o,1)),c.setAttribute("aArmStrength",new b(i,1)),c.setAttribute("aPhase",new b(a,1)),c.setAttribute("aRadius",new b(n,1)),this.dustMaterial=new q({vertexShader:hr,fragmentShader:mr,transparent:!0,depthWrite:!1,blending:O,uniforms:{uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uFillProgress:{value:1},uArrival:{value:1},uColorCore:{value:this.currentColors.dustCore.clone()},uColorOuter:{value:this.currentColors.dustOuter.clone()}}});const d=new it(c,this.dustMaterial);d.renderOrder=1,this.treeGroup.add(d)}buildCommentParticles(r){this.commentMaterial=new q({vertexShader:yr,fragmentShader:xr,transparent:!0,depthWrite:!1,blending:O,uniforms:{uTime:{value:0},uPixelRatio:{value:r},uArrival:{value:1},uCoreColor:{value:this.currentColors.topperCore.clone()},uHaloColor:{value:this.currentColors.topperHalo.clone()}}})}setComments(r){if(this.commentPoints&&(this.treeGroup.remove(this.commentPoints),this.commentPoints.geometry.dispose(),this.commentPoints=null),this.commentAnchors=[],!r.length){this.commentProjectionCb?.([]);return}const t=r.slice(0,48),s=nt(739103+t.length*131),o=Math.PI*(3-Math.sqrt(5)),i=t.map(f=>{const w=Math.min(40,Math.max(12,Math.floor(f.text.length*.7))),p=Math.min(18,Math.floor(Math.sqrt(Math.max(0,f.likes))));return 1+w+p}),a=i.reduce((f,w)=>f+w,0),n=new Float32Array(a*3),l=new Float32Array(a),m=new Float32Array(a),c=new Float32Array(a),d=new Float32Array(a),u=.6180339887498949;let h=0;for(let f=0;f<t.length;f++){const w=t[f],T=.14+(t.length===1?.52:(f*u+.13)%1)*.72,I=gt(T),M=f*o+.45,A=I*1.12+.24+f%3*.08,W=Math.cos(M)*A,H=$+T*K,xt=Math.sin(M)*A,Pt=s();this.commentAnchors.push({comment:w,localPos:new X(W,H,xt),phase:Pt,slotIndex:f}),n[h*3]=W,n[h*3+1]=H,n[h*3+2]=xt,l[h]=24+Math.min(14,Math.sqrt(Math.max(0,w.likes))*1.6),m[h]=Pt,c[h]=1,d[h]=.65+s()*.35,h++;const Ct=i[f]-1;for(let k=0;k<Ct;k++){const S=(k+1)/Ct,P=M-S*.42+(s()-.5)*.14,N=A+(s()-.5)*(.14+S*.16),j=H+(s()-.5)*(.14+S*.12)-S*.04;n[h*3]=Math.cos(P)*N,n[h*3+1]=j,n[h*3+2]=Math.sin(P)*N,l[h]=(3.4+s()*5.2)*(1.15-S*.48),m[h]=s(),c[h]=0,d[h]=s()*.85,h++}}const v=new at;v.setAttribute("position",new b(n,3)),v.setAttribute("aSize",new b(l,1)),v.setAttribute("aPhase",new b(m,1)),v.setAttribute("aIsCore",new b(c,1)),v.setAttribute("aColorMix",new b(d,1)),this.commentPoints=new it(v,this.commentMaterial),this.commentPoints.renderOrder=4,this.treeGroup.add(this.commentPoints)}setCommentProjectionCallback(r){this.commentProjectionCb=r}setCommentsVisible(r){this.commentsVisible=r,r||this.commentProjectionCb?.([])}buildApexTopper(){const r=new Ke(1,1);this.topperMaterial=new q({vertexShader:vr,fragmentShader:gr,transparent:!0,depthWrite:!1,blending:O,uniforms:{uTime:{value:0},uScale:{value:.72},uOpacity:{value:1},uCoreColor:{value:this.currentColors.topperCore.clone()},uHaloColor:{value:this.currentColors.topperHalo.clone()}}});const t=new Ut(r,this.topperMaterial);t.position.set(0,Pr+.16,0),t.renderOrder=5,this.treeGroup.add(t)}buildSnowflakes(){const r=nt(552109),t=new Float32Array(vt*3);this.snowVelocities=new Float32Array(vt),this.snowPhases=new Float32Array(vt);for(let i=0;i<vt;i++){const a=1.6+r()*9.8,n=r()*Math.PI*2;t[i*3]=Math.cos(n)*a,t[i*3+1]=-4.8+r()*12.2,t[i*3+2]=Math.sin(n)*a,this.snowVelocities[i]=.24+r()*.42,this.snowPhases[i]=r()*Math.PI*2}this.snowGeometry=new at,this.snowGeometry.setAttribute("position",new b(t,3));const s=Cr();this.snowMaterial=new ne({map:s,color:this.currentColors.snowTint.clone(),size:.25,sizeAttenuation:!0,transparent:!0,opacity:.76,depthWrite:!1,blending:O});const o=new it(this.snowGeometry,this.snowMaterial);o.renderOrder=6,this.scene.add(o)}setTheme(r){this.targetColors=$t(r)}setBreakdown(r,t=!1){this.targetProgress.stars=r.starsProgress,this.targetProgress.bubbles=r.bubblesProgress,this.targetProgress.stardust=r.stardustProgress,this.targetProgress.aurora=r.auroraProgress,this.targetProgress.overdrive=r.overdrive,t&&Object.assign(this.currentProgress,this.targetProgress)}setAutoRotate(r){this.autoRotateEnabled=r}resetCamera=()=>{this.cameraResetting=!0};playArrival(r){this.arrivalActive=!0,this.arrivalElapsed=0,this.arrivalValue=0,this.arrivalCb=r??null,this.arrivalCb?.(0,!1)}finishArrivalImmediately(){this.arrivalActive&&(this.arrivalActive=!1,this.arrivalValue=1,this.arrivalCb?.(1,!0),this.arrivalCb=null)}handleResize=()=>{if(this.disposed)return;const r=this.container.clientWidth||window.innerWidth,t=this.container.clientHeight||window.innerHeight,s=Math.min(window.devicePixelRatio||1,2);this.camera.aspect=r/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(r,t),this.renderer.setPixelRatio(s),this.composer.setSize(r,t),this.composer.setPixelRatio(s),this.bloomPass.resolution.set(r,t),this.starMaterial.uniforms.uPixelRatio.value=s,this.bubbleMaterial.uniforms.uPixelRatio.value=s,this.dustMaterial.uniforms.uPixelRatio.value=s,this.commentMaterial.uniforms.uPixelRatio.value=s};updateSnow(r,t){const s=this.snowGeometry.getAttribute("position"),o=s.array;for(let i=0;i<vt;i++){const a=i*3,n=this.snowPhases[i];o[a+1]-=this.snowVelocities[i]*r,o[a]+=Math.sin(t*.55+n)*.14*r,o[a+2]+=Math.cos(t*.45+n)*.1*r,o[a+1]<-4.8&&(o[a+1]=7.4)}s.needsUpdate=!0}lerpThemeColors(r){const t=1-Math.exp(-r*4.8),s=this.starMaterial.uniforms.uPalette.value;for(let o=0;o<6;o++)this.currentColors.starPalette[o].lerp(this.targetColors.starPalette[o],t),s[o].copy(this.currentColors.starPalette[o]);this.currentColors.bubbleLow.lerp(this.targetColors.bubbleLow,t),this.currentColors.bubbleHigh.lerp(this.targetColors.bubbleHigh,t),this.bubbleMaterial.uniforms.uColorLow.value.copy(this.currentColors.bubbleLow),this.bubbleMaterial.uniforms.uColorHigh.value.copy(this.currentColors.bubbleHigh),this.currentColors.dustCore.lerp(this.targetColors.dustCore,t),this.currentColors.dustOuter.lerp(this.targetColors.dustOuter,t),this.dustMaterial.uniforms.uColorCore.value.copy(this.currentColors.dustCore),this.dustMaterial.uniforms.uColorOuter.value.copy(this.currentColors.dustOuter),this.currentColors.auroraPrimary.lerp(this.targetColors.auroraPrimary,t),this.currentColors.auroraSecondary.lerp(this.targetColors.auroraSecondary,t);for(const o of this.auroraMaterials)o.uniforms.uColorA.value.copy(this.currentColors.auroraPrimary),o.uniforms.uColorB.value.copy(this.currentColors.auroraSecondary);this.currentColors.topperCore.lerp(this.targetColors.topperCore,t),this.currentColors.topperHalo.lerp(this.targetColors.topperHalo,t),this.topperMaterial.uniforms.uCoreColor.value.copy(this.currentColors.topperCore),this.topperMaterial.uniforms.uHaloColor.value.copy(this.currentColors.topperHalo),this.commentMaterial.uniforms.uCoreColor.value.copy(this.currentColors.topperCore),this.commentMaterial.uniforms.uHaloColor.value.copy(this.currentColors.topperHalo),this.currentColors.bgCenter.lerp(this.targetColors.bgCenter,t),this.currentColors.bgEdge.lerp(this.targetColors.bgEdge,t),this.skyMaterial.uniforms.uCenterColor.value.copy(this.currentColors.bgCenter),this.skyMaterial.uniforms.uEdgeColor.value.copy(this.currentColors.bgEdge),this.currentColors.snowTint.lerp(this.targetColors.snowTint,t),this.snowMaterial.color.copy(this.currentColors.snowTint),this.currentColors.bloomStrength+=(this.targetColors.bloomStrength-this.currentColors.bloomStrength)*t,this.bloomPass.strength=this.currentColors.bloomStrength+this.currentProgress.overdrive*.08}animate=()=>{if(this.disposed)return;this.rafId=requestAnimationFrame(this.animate);const r=Math.min(this.clock.getDelta(),.05),t=this.clock.elapsedTime,s=1-Math.exp(-r*5.2);if(this.currentProgress.stars+=(this.targetProgress.stars-this.currentProgress.stars)*s,this.currentProgress.bubbles+=(this.targetProgress.bubbles-this.currentProgress.bubbles)*s,this.currentProgress.stardust+=(this.targetProgress.stardust-this.currentProgress.stardust)*s,this.currentProgress.aurora+=(this.targetProgress.aurora-this.currentProgress.aurora)*s,this.currentProgress.overdrive+=(this.targetProgress.overdrive-this.currentProgress.overdrive)*s,this.arrivalActive){this.arrivalElapsed+=r;const n=Math.min(1,this.arrivalElapsed/this.arrivalDuration);this.arrivalValue=n;const l=n>=1;this.arrivalCb?.(n,l),l&&(this.arrivalActive=!1,this.arrivalCb=null)}if(this.cameraResetting){const n=1-Math.exp(-r*6.5);this.camera.position.lerp(this.defaultCamPos,n),this.controls.target.lerp(this.defaultTarget,n),this.camera.position.distanceTo(this.defaultCamPos)<.02&&(this.camera.position.copy(this.defaultCamPos),this.controls.target.copy(this.defaultTarget),this.cameraResetting=!1)}this.autoRotateEnabled&&!this.userDragging&&(this.treeGroup.rotation.y+=r*.24),this.starMaterial.uniforms.uTime.value=t,this.starMaterial.uniforms.uFillProgress.value=this.currentProgress.stars,this.starMaterial.uniforms.uArrival.value=this.arrivalValue,this.starMaterial.uniforms.uOverdrive.value=this.currentProgress.overdrive,this.bubbleMaterial.uniforms.uTime.value=t,this.bubbleMaterial.uniforms.uFillProgress.value=this.currentProgress.bubbles,this.bubbleMaterial.uniforms.uArrival.value=this.arrivalValue,this.dustMaterial.uniforms.uTime.value=t,this.dustMaterial.uniforms.uFillProgress.value=this.currentProgress.stardust,this.dustMaterial.uniforms.uArrival.value=this.arrivalValue,this.commentMaterial.uniforms.uTime.value=t,this.commentMaterial.uniforms.uArrival.value=this.arrivalValue;const o=Math.pow(this.currentProgress.aurora,.72)*pt.smoothstep(this.arrivalValue,.52,.98)*(1+this.currentProgress.overdrive*.24);for(const n of this.auroraMaterials)n.uniforms.uTime.value=t,n.uniforms.uIntensity.value=o;const i=pt.smoothstep(this.arrivalValue,.56,.96),a=pt.smoothstep(this.currentProgress.stars,0,.04);this.topperMaterial.uniforms.uTime.value=t,this.topperMaterial.uniforms.uOpacity.value=i*a,this.topperMaterial.uniforms.uScale.value=.56+.22*Math.sqrt(this.currentProgress.stars),this.lerpThemeColors(r),this.updateSnow(r,t),this.controls.update(),this.composer.render(),this.emitCommentProjections(t)};emitCommentProjections(r){if(!this.commentProjectionCb||!this.commentsVisible||this.commentAnchors.length===0)return;const t=pt.smoothstep(this.arrivalValue,.72,1);if(t<=.01){this.commentProjectionCb([]);return}const s=this.container.clientWidth||window.innerWidth,o=this.container.clientHeight||window.innerHeight,i=this.commentAnchors.length,a=s<640?7:12,n=i>a?Math.floor(r/9)*3:0;this.treeGroup.updateMatrixWorld();const l=[];for(let m=0;m<Math.min(i,a);m++){const c=(m+n)%i,d=this.commentAnchors[c];this.tmpWorldPos.copy(d.localPos),this.tmpWorldPos.y+=Math.sin(r*1.15+d.phase*6.2831)*.065,this.treeGroup.localToWorld(this.tmpWorldPos),this.tmpViewPos.copy(this.tmpWorldPos).applyMatrix4(this.camera.matrixWorldInverse),this.tmpCenterView.set(0,this.tmpWorldPos.y,0).applyMatrix4(this.camera.matrixWorldInverse);const u=this.tmpViewPos.z-this.tmpCenterView.z,h=pt.smoothstep(u,-.15,1.35);if(h<=.02||(this.tmpProjPos.copy(this.tmpWorldPos).project(this.camera),this.tmpProjPos.z<-1||this.tmpProjPos.z>1))continue;const v=(this.tmpProjPos.x*.5+.5)*s,f=(-this.tmpProjPos.y*.5+.5)*o;v<28||v>s-28||f<78||f>o-116||l.push({comment:d.comment,x:v,y:f,opacity:h*t*.92,scale:.84+h*.18,zIndex:Math.round(10+h*30)})}this.commentProjectionCb(l)}dispose(){this.disposed=!0,cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.handleResize),this.renderer.domElement.removeEventListener("dblclick",this.resetCamera),this.controls.dispose(),this.composer.dispose(),this.renderer.dispose(),this.renderer.domElement.remove()}}const ht=[{id:"aurora-prism",name:"极光幻彩",subtitle:"虹彩四角星 · 翡翠极光",swatch:["#7ef5c5","#d08bff"],accent:"#7ef5c5",starPalette:["#ffc933","#ff6e4a","#ff5cc8","#7d6bff","#2ed8ff","#3eff92"],bubbleLow:"#4be8dc",bubbleHigh:"#b78cff",dustCore:"#ffe0a3",dustOuter:"#d9964a",auroraPrimary:"#1ef585",auroraSecondary:"#15b8cc",topperCore:"#ebffff",topperHalo:"#8ff6ff",bgCenter:"#0a0d14",bgEdge:"#040508",snowTint:"#edf6ff",bloomStrength:.36},{id:"frost-crystal",name:"冰雪琉璃",subtitle:"冰晶蓝白 · 极夜星穹",swatch:["#9be7ff","#6b8cff"],accent:"#9be7ff",starPalette:["#e8f9ff","#84ecff","#38b6ff","#587cff","#9699ff","#47f0de"],bubbleLow:"#70e2ff",bubbleHigh:"#a8bdff",dustCore:"#d8f1ff",dustOuter:"#5d8fd1",auroraPrimary:"#36ddff",auroraSecondary:"#5866ff",topperCore:"#ffffff",topperHalo:"#a3ebff",bgCenter:"#070d18",bgEdge:"#03050a",snowTint:"#f2faff",bloomStrength:.38},{id:"gilded-noel",name:"暖金圣诞",subtitle:"香槟流金 · 复古暖冬",swatch:["#ffd27d","#ff6e6e"],accent:"#ffd27d",starPalette:["#ffdc73","#ffa826","#ff4d42","#35cc74","#ffc947","#ff7c4d"],bubbleLow:"#ffc670",bubbleHigh:"#ff8da3",dustCore:"#ffe09c",dustOuter:"#c97b30",auroraPrimary:"#3ad47e",auroraSecondary:"#e8a238",topperCore:"#fff8db",topperHalo:"#ffd06b",bgCenter:"#110c09",bgEdge:"#050404",snowTint:"#fff7ea",bloomStrength:.37},{id:"sakura-dream",name:"樱粉梦境",subtitle:"粉黛星纱 · 玫瑰星云",swatch:["#ff9ed2","#d2a8ff"],accent:"#ffa6d5",starPalette:["#ffd6e8","#ff7cc2","#ff4fa1","#c073ff","#ff9c6e","#948cff"],bubbleLow:"#ff8cc8",bubbleHigh:"#c796ff",dustCore:"#ffd6e6",dustOuter:"#d4749c",auroraPrimary:"#f05ec0",auroraSecondary:"#8c66ff",topperCore:"#fff2f8",topperHalo:"#ff96d0",bgCenter:"#120a14",bgEdge:"#050308",snowTint:"#fff2f8",bloomStrength:.38},{id:"cyber-neon",name:"赛博霓虹",subtitle:"电光青紫 · 未来星塔",swatch:["#33f6ff","#ff47c2"],accent:"#42f5ff",starPalette:["#1ef5ff","#2eff8b","#ff2eb8","#8842ff","#2ea2ff","#ff4d8c"],bubbleLow:"#24ebff",bubbleHigh:"#ff52d4",dustCore:"#8cf7ff",dustOuter:"#8d42ff",auroraPrimary:"#ff2ec0",auroraSecondary:"#1aeaff",topperCore:"#e8ffff",topperHalo:"#4df4ff",bgCenter:"#090716",bgEdge:"#030309",snowTint:"#e6f7ff",bloomStrength:.42}];function Ar(e){return ht.find(r=>r.id===e)??ht[0]}function lt(e){if(!e)return null;let r=e.trim();try{r=decodeURIComponent(r)}catch{}const t=r.match(/(?:(?:https?:\/{1,2})?(?:(?:www|mobile)\.)?(?:x|twitter|fxtwitter|vxtwitter|fixupx|fixvx)\.com\/)?([A-Za-z0-9_]{1,32})\/status(?:es)?\/(\d{1,22})/i);if(t){const o=t[1],i=t[2];return{tweetId:i,screenName:o.toLowerCase()==="i"?void 0:o,canonicalUrl:`https://x.com/${o}/status/${i}`}}const s=r.match(/status(?:es)?\/(\d{1,22})/i);if(s){const o=s[1];return{tweetId:o,canonicalUrl:`https://x.com/i/status/${o}`}}return/^\d{1,22}$/.test(r)?{tweetId:r,canonicalUrl:`https://x.com/i/status/${r}`}:null}function Sr(e=window.location){const r=new URLSearchParams(e.search);for(const t of["x","url","tweet","post"]){const s=r.get(t);if(s){const o=lt(s);if(o)return o}}if(e.search&&e.search.length>1){const t=e.search.slice(1),s=lt(t);if(s)return s}if(e.hash&&e.hash.length>1){const t=e.hash.slice(1).replace(/^x=/i,""),s=lt(t);if(s)return s}if(e.pathname&&/status(?:es)?\/\d+/i.test(e.pathname)){const t=lt(e.pathname);if(t)return t}return null}function It(e){return e.replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#39;/g,"'")}function Er(e,r){let t=It(e||"");if(t=t.replace(/^(?:@[A-Za-z0-9_]+\s+)+/,"").trim(),r){const s=new RegExp(`^@${r}\\b\\s*`,"i");t=t.replace(s,"").trim()}return t=t.replace(/https?:\/\/t\.co\/[A-Za-z0-9]+/g,"").trim(),t=t.replace(/\s+/g," ").trim(),t}function ce(e,r){if(!Array.isArray(e))return[];const t=new Set,s=[];for(const o of e){if(!o||typeof o!="object")continue;const i=String(o.id||"");if(i&&t.has(i))continue;i&&t.add(i);const a=Er(o.text||"",r);!a||a.length===0||s.push({id:i||`reply_${s.length}`,authorName:o.author?.name||o.author?.screen_name||"X 用户",handle:o.author?.screen_name||"user",avatarUrl:o.author?.avatar_url||"",text:a,likes:Number(o.likes)||0,createdTimestamp:Number(o.created_timestamp)||0})}return s}async function Tr(e){const r=lt(e);if(!r)throw new Error("请输入有效的 X 帖子链接（如 https://x.com/用户名/status/帖子ID）");try{const o=await fetch(`https://api.fxtwitter.com/2/conversation/${encodeURIComponent(r.tweetId)}`,{headers:{Accept:"application/json"}});if(o.ok){const i=await o.json(),a=i.status;if(a&&a.id){const n=a.author?.screen_name||r.screenName;let l=ce(i.replies,n);const m=i.cursor?.bottom;if(m&&l.length<32)try{const c=await fetch(`https://api.fxtwitter.com/2/conversation/${encodeURIComponent(r.tweetId)}?cursor=${encodeURIComponent(m)}`,{headers:{Accept:"application/json"}});if(c.ok){const d=await c.json(),u=ce(d.replies,n),h=new Set(l.map(v=>v.id));for(const v of u)h.has(v.id)||(l.push(v),h.add(v.id))}}catch{}return l=l.sort((c,d)=>d.likes-c.likes||d.text.length-c.text.length).slice(0,48),{id:String(a.id),url:a.url||r.canonicalUrl,text:It(a.text||"").replace(/\s+/g," ").trim(),authorName:a.author?.name||n||"X 用户",handle:n||"x",avatarUrl:a.author?.avatar_url||"",views:typeof a.views=="number"&&Number.isFinite(a.views)?a.views:null,likes:Number(a.likes)||0,reposts:Number(a.reposts??a.retweets)||0,replies:Number(a.replies)||l.length,bookmarks:Number(a.bookmarks)||0,comments:l}}}}catch{}const t=r.screenName||"i";try{const o=await fetch(`https://api.fxtwitter.com/${encodeURIComponent(t)}/status/${encodeURIComponent(r.tweetId)}`,{headers:{Accept:"application/json"}});if(o.ok){const a=(await o.json()).tweet;if(a&&a.id)return{id:String(a.id),url:a.url||r.canonicalUrl,text:It(a.text||"").replace(/\s+/g," ").trim(),authorName:a.author?.name||a.author?.screen_name||"X 用户",handle:a.author?.screen_name||t,avatarUrl:a.author?.avatar_url||"",views:typeof a.views=="number"&&Number.isFinite(a.views)?a.views:null,likes:Number(a.likes)||0,reposts:Number(a.retweets??a.reposts)||0,replies:Number(a.replies)||0,bookmarks:Number(a.bookmarks)||0,comments:[]}}}catch{}const s=await fetch(`https://api.vxtwitter.com/${encodeURIComponent(t)}/status/${encodeURIComponent(r.tweetId)}`,{headers:{Accept:"application/json"}});if(s.ok){const o=await s.json();if(o&&o.tweetID)return{id:String(o.tweetID),url:o.tweetURL||r.canonicalUrl,text:It(o.text||"").replace(/\s+/g," ").trim(),authorName:o.user_name||o.user_screen_name||"X 用户",handle:o.user_screen_name||t,avatarUrl:o.user_profile_image_url||"",views:null,likes:Number(o.likes)||0,reposts:Number(o.retweets)||0,replies:Number(o.replies)||0,bookmarks:0,comments:[]}}throw new Error("未能读取该 X 帖子（可能是私密账号、已删除或暂时限流）")}const we=[{id:"demo-1",authorName:"星海旅人",handle:"star_wanderer",avatarUrl:"",text:"Merry Christmas! 愿今年所有的心愿都能发光 ✨",likes:128,createdTimestamp:0},{id:"demo-2",authorName:"Luna",handle:"luna_dev",avatarUrl:"",text:"每一条转发和评论都变成星尘挂在树上，好浪漫",likes:94,createdTimestamp:0},{id:"demo-3",authorName:"Aurora",handle:"aurora_sky",avatarUrl:"",text:"祝看到这棵圣诞树的每个人冬天温暖顺遂 ❄️",likes:76,createdTimestamp:0},{id:"demo-4",authorName:"Nova",handle:"nova_pixel",avatarUrl:"",text:"This particle tree is pure magic on X!",likes:62,createdTimestamp:0},{id:"demo-5",authorName:"冬日来信",handle:"winter_letter",avatarUrl:"",text:"把我们的祝福一起点亮极光吧 ～",likes:51,createdTimestamp:0},{id:"demo-6",authorName:"Kira",handle:"kira_spark",avatarUrl:"",text:"在新的一年继续闪闪发光 ✦",likes:43,createdTimestamp:0}],ye="star_tree_theme_v1",Kt="star_tree_views_v1",Ir="https://captsteven.github.io/star-christmas-tree/",ue="https://x.com/derbederdusler/status/1770888775830262034",Ht=new URLSearchParams(window.location.search),Rt=Ht.get("views"),Rr=Ht.get("style"),xe=Ht.get("bvid"),kr=Ht.get("instant")==="1",kt=Sr(window.location),Br=(()=>{if(Rt!==null&&!Number.isNaN(Number(Rt)))return Math.max(0,Math.floor(Number(Rt)));const e=localStorage.getItem(Kt);return e!==null&&!Number.isNaN(Number(e))?Math.max(0,Math.floor(Number(e))):48e3})();let Z=Ar(Rr??localStorage.getItem(ye)),B=xe?"video":"x",L=Br,F={views:48e3,likes:2600,reposts:420,replies:96},J=B==="x"?fe(F):pe(L),x=null,C=null,wt=[...we],G=!0,bt=!0,Q=!1,Bt=null,ft=!1,Zt=!1;const Pe=document.getElementById("stage"),_r=document.getElementById("comment-layer"),V=document.getElementById("comment-detail"),Lr=document.getElementById("detail-author"),Vr=document.getElementById("detail-likes"),Nr=document.getElementById("detail-text"),Fr=document.getElementById("btn-close-detail"),zr=document.getElementById("theme-tag"),Et=document.getElementById("meta-text"),Gt=document.getElementById("theme-swatches"),Hr=document.getElementById("dock-views"),Or=document.getElementById("dock-stage"),Ce=document.getElementById("btn-traffic"),_t=document.getElementById("btn-comments"),yt=document.getElementById("btn-live"),Lt=document.getElementById("btn-rotate"),Ur=document.getElementById("btn-replay"),Dr=document.getElementById("btn-hide-ui"),Me=document.getElementById("btn-restore-ui"),$r=document.getElementById("btn-close-panel"),Ae=document.getElementById("traffic-panel"),Tt=document.getElementById("bound-source-label"),Wt=document.getElementById("views-input"),jt=document.getElementById("views-slider"),Vt=document.getElementById("preset-row"),Gr=document.getElementById("source-form"),ut=document.getElementById("source-input"),zt=document.getElementById("btn-source-sync"),y=document.getElementById("source-status"),Wr=document.getElementById("wish-form"),de=document.getElementById("wish-input"),jr=document.getElementById("btn-copy-link"),Xr=document.getElementById("btn-share-x"),qr=document.getElementById("btn-demo-x"),Jt=document.getElementById("gesture-hint"),Xt=document.getElementById("arrival-overlay"),Yr=document.getElementById("arrival-caption"),he=Array.from(Xt.querySelectorAll(".arrival-cell")),Kr=[document.getElementById("arr-label-0"),document.getElementById("arr-label-1"),document.getElementById("arr-label-2"),document.getElementById("arr-label-3")],Zr=[document.getElementById("arr-stars"),document.getElementById("arr-bubbles"),document.getElementById("arr-dust"),document.getElementById("arr-aurora")],Jr=[document.getElementById("arr-bar-0"),document.getElementById("arr-bar-1"),document.getElementById("arr-bar-2"),document.getElementById("arr-bar-3")],Qr=Array.from(Ae.querySelectorAll(".tier-chip")),to=[document.getElementById("tier-label-0"),document.getElementById("tier-label-1"),document.getElementById("tier-label-2"),document.getElementById("tier-label-3")],eo=[document.getElementById("tier-val-0"),document.getElementById("tier-val-1"),document.getElementById("tier-val-2"),document.getElementById("tier-val-3")],ro=[document.getElementById("tier-prog-0"),document.getElementById("tier-prog-1"),document.getElementById("tier-prog-2"),document.getElementById("tier-prog-3")],ot=new Mr(Pe,Z,J),ct=new Map;function oo(e){Lr.textContent=`${e.authorName} · @${e.handle}`,Vr.textContent=e.likes>0?`♥ ${z(e.likes)}`:"✧ 星愿评论",Nr.textContent=e.text,V.hidden=!1,ft&&st(!1)}function so(e){if(!G||Zt||ft){for(const t of ct.values())t.style.opacity="0",t.style.pointerEvents="none";return}const r=new Set;for(const t of e){const s=t.comment.id;r.add(s);let o=ct.get(s);if(!o){o=document.createElement("button"),o.type="button",o.className="comment-whisper";const c=document.createElement("span");c.className="whisper-star",c.textContent="✧";const d=document.createElement("span");d.className="whisper-text",d.textContent=t.comment.text;const u=document.createElement("span");u.className="whisper-handle",u.textContent=`@${t.comment.handle}`,o.append(c,d,u);const h=t.comment;o.addEventListener("click",v=>{v.stopPropagation(),oo(h)}),_r.appendChild(o),ct.set(s,o)}const i=window.innerWidth,a=Math.min(224,o.offsetWidth||210),l=t.x>i*.64?t.x-a-12:t.x+12,m=Math.max(14,Math.min(i-a-14,l));o.style.transform=`translate3d(${m.toFixed(1)}px, ${(t.y-14).toFixed(1)}px, 0) scale(${t.scale.toFixed(3)})`,o.style.opacity=t.opacity.toFixed(3),o.style.zIndex=String(t.zIndex),o.style.pointerEvents=t.opacity>.25?"auto":"none"}for(const[t,s]of ct.entries())r.has(t)||(s.style.opacity="0",s.style.pointerEvents="none")}function dt(e){wt=e;for(const r of ct.values())r.remove();ct.clear(),ot.setComments(wt)}ot.setCommentProjectionCallback(so);function Se(e){document.documentElement.style.setProperty("--accent",e.accent),zr.textContent=e.name}function ao(){Gt.innerHTML="";for(const e of ht){const r=document.createElement("button");r.type="button",r.className="swatch-btn",r.dataset.themeId=e.id,r.dataset.name=e.name,r.setAttribute("role","radio"),r.setAttribute("aria-label",`${e.name}风格`),r.setAttribute("aria-checked",String(e.id===Z.id)),r.style.background=`linear-gradient(135deg, ${e.swatch[0]}, ${e.swatch[1]})`,r.style.setProperty("--swatch-glow",e.accent),e.id===Z.id&&r.classList.add("is-active"),r.addEventListener("click",()=>Ee(e)),Gt.appendChild(r)}}function Ee(e){Z=e,localStorage.setItem(ye,e.id),ot.setTheme(e),Se(e);for(const r of Array.from(Gt.querySelectorAll(".swatch-btn"))){const t=r.dataset.themeId===e.id;r.classList.toggle("is-active",t),r.setAttribute("aria-checked",String(t))}}function Qt(){if(Vt.innerHTML="",B==="x")for(const e of tr){const r=document.createElement("button");r.type="button",r.className="preset-chip",r.dataset.views=String(e.metrics.views),r.textContent=`${e.label} ${z(e.metrics.views)}`,r.addEventListener("click",()=>{rt(),x=null,C=null,tt({...e.metrics}),wt.length===0&&dt([...we]),_()}),Vt.appendChild(r)}else for(const e of Qe){const r=document.createElement("button");r.type="button",r.className="preset-chip",r.dataset.views=String(e.views),r.textContent=`${e.label} ${z(e.views)}`,r.addEventListener("click",()=>{rt(),C=null,et(e.views),_()}),Vt.appendChild(r)}}function _(){if(x){const e=x.comments.length>0?` · ${x.comments.length} 条星语环绕`:"";Et.textContent=`X @${x.handle} · ${z(J.views)} 观看${e}`;const r=x.text?`「${x.text.slice(0,34)}${x.text.length>34?"…":""}」`:x.url;Tt.textContent=`已联动 @${x.handle}：${r}`}else if(C){const e=Q?" · 实时增长中":"";Et.textContent=`${C.title}${e}`,Tt.textContent=`已绑定 B 站：${C.title}${C.author?` · UP ${C.author}`:""}`}else Q?(Et.textContent=`实时互动涌入中 · ${mt(J.views)} 观看`,Tt.textContent="正在模拟互动数据实时增长，四层粒子同步绽放"):(Et.textContent="网址后接 X 帖子链接 · 把互动与评论变成圣诞树",Tt.textContent="在网址后接上任意 X 链接，或直接粘贴到下方同步")}function te(e,r={}){J=e,ot.setBreakdown(e),Hr.textContent=mt(e.views),Or.textContent=e.stageLabel;const t=[e.starsProgress,e.bubblesProgress,e.stardustProgress,e.auroraProgress];for(let s=0;s<4;s++)to[s].textContent=e.metricLabels[s],eo[s].textContent=z(e.metricValues[s]),ro[s].style.width=`${Math.round(t[s]*100)}%`,Qr[s].classList.toggle("is-lit",e.metricValues[s]>0);r.syncInput!==!1&&(Wt.value=String(e.views)),r.syncSlider!==!1&&(jt.value=String(er(e.views)));for(const s of Array.from(Vt.querySelectorAll(".preset-chip"))){const o=Number(s.dataset.views);s.classList.toggle("is-active",Math.abs(o-e.views)<=20)}Q&&_()}function tt(e,r={}){const t=B!=="x";B="x",F={...e},L=e.views,localStorage.setItem(Kt,String(L)),t&&Qt(),te(fe(e),r)}function et(e,r={}){const t=B!=="video";B="video",L=Math.max(0,Math.floor(e)),localStorage.setItem(Kt,String(L)),t&&Qt(),te(pe(L),r)}function st(e){ft=e,Ae.hidden=!e,Ce.setAttribute("aria-expanded",String(e)),e&&(V.hidden=!0,Jt.classList.add("is-faded"))}function ee(e){Zt=e,document.body.classList.toggle("is-pure",e),Me.hidden=!e,e&&(st(!1),V.hidden=!0)}function rt(){Q&&(Q=!1,Bt!==null&&(window.clearInterval(Bt),Bt=null),document.body.classList.remove("is-live"),yt.classList.remove("is-active"),yt.setAttribute("aria-pressed","false"),_())}function io(){if(Q){rt();return}B==="x"?F.views>=4e4&&tt({views:260,likes:14,reposts:3,replies:2}):L>=96e3&&et(1200),Q=!0,document.body.classList.add("is-live"),yt.classList.add("is-active"),yt.setAttribute("aria-pressed","true"),_(),Bt=window.setInterval(()=>{if(B==="x"){const e=F.views+Math.floor(220+Math.random()*520),r=F.likes+Math.floor(12+Math.random()*34),t=F.reposts+Math.floor(2+Math.random()*7),s=F.replies+(Math.random()<.65?Math.floor(1+Math.random()*3):0);tt({views:e,likes:r,reposts:t,replies:s})}else{const e=L<1e4?Math.floor(140+Math.random()*260):L<7e4?Math.floor(450+Math.random()*820):Math.floor(160+Math.random()*360);et(L+e)}},160)}function re(){st(!1),V.hidden=!0,document.body.classList.add("is-arriving"),Xt.classList.add("is-visible");const e=J,r=e.mode==="x"?["观看","点赞","转发","评论"]:["树星","泡泡","星砂","极光"];for(let t=0;t<4;t++)Kr[t].textContent=r[t];Yr.textContent=x?`@${x.handle} · X 互动凝树中`:C?`${C.title}`:"",ot.playArrival((t,s)=>{const o=1-Math.pow(1-t,2.2),i=[e.starsProgress,e.bubblesProgress,e.stardustProgress,e.auroraProgress];for(let a=0;a<4;a++){const n=Math.floor(e.metricValues[a]*o);Zr[a].textContent=mt(n),Jr[a].style.width=`${Math.round(i[a]*o*100)}%`,he[a].classList.toggle("is-lit",n>0||a===0),he[a].classList.toggle("is-active",a===e.activeTier)}s&&window.setTimeout(()=>{Xt.classList.remove("is-visible"),document.body.classList.remove("is-arriving")},420)})}function Te(){const e=window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1"?Ir:`${window.location.origin}${window.location.pathname}`,r=e.endsWith("/")?e:`${e.replace(/index\.html$/,"")}`,t=new URLSearchParams;return x?t.set("x",x.url):C?t.set("bvid",C.bvid):t.set("views",String(J.views)),Z.id!==ht[0].id&&t.set("style",Z.id),`${r}?${t.toString()}`}async function oe(e,r=!1){y.className="bili-status",y.textContent="正在读取 X 帖子互动与评论内容…",zt.disabled=!0;try{const t=await Tr(e);rt(),x=t,C=null;const s=t.views??0;tt({views:s,likes:t.likes,reposts:t.reposts,replies:t.replies,viewsEstimated:t.views===null}),t.comments.length>0?dt(t.comments):t.text?dt([{id:t.id,authorName:t.authorName,handle:t.handle,avatarUrl:t.avatarUrl,text:t.text,likes:t.likes,createdTimestamp:0}]):dt([]),ut.value=t.url,_();try{const i=new URL(window.location.href);i.searchParams.set("x",t.url),i.searchParams.delete("bvid"),i.hash="",window.history.replaceState(null,"",i.toString())}catch{}const o=t.views!==null?`${z(t.views)} 观看`:"历史帖";y.className="bili-status is-ok",y.textContent=`已同步 @${t.handle} · ${o} · ${z(t.likes)} 赞 · ${z(t.reposts)} 转 · ${t.comments.length} 条评论已化作星语`,r&&re()}catch(t){y.className="bili-status is-error",y.textContent=t instanceof Error?t.message:"同步 X 帖子失败，请检查链接"}finally{zt.disabled=!1}}async function Ie(e){y.className="bili-status",y.textContent="正在读取 B 站视频播放量…",zt.disabled=!0;try{const r=await nr(e);rt(),C=r,x=null,et(r.views),_(),y.className="bili-status is-ok",y.textContent=`已同步 ${r.bvid} · ${mt(r.views)} 播放（赞 ${z(r.likes)}）`}catch(r){y.className="bili-status is-error",y.textContent=r instanceof Error?r.message:"同步失败，请稍后重试"}finally{zt.disabled=!1}}async function no(e,r=!1){const t=e.trim();if(t){if(ge(t)){await Ie(t);return}if(lt(t)){await oe(t,r);return}y.className="bili-status is-error",y.textContent="请粘贴有效的 X 帖子链接（如 https://x.com/用户名/status/ID）或 B 站 BV 号"}}Ce.addEventListener("click",()=>st(!ft));$r.addEventListener("click",()=>st(!1));Fr.addEventListener("click",()=>{V.hidden=!0});_t.addEventListener("click",()=>{G=!G,ot.setCommentsVisible(G),_t.classList.toggle("is-active",G),_t.setAttribute("aria-pressed",String(G)),G||(V.hidden=!0)});Lt.addEventListener("click",()=>{bt=!bt,ot.setAutoRotate(bt),Lt.classList.toggle("is-active",bt),Lt.setAttribute("aria-pressed",String(bt))});yt.addEventListener("click",io);Ur.addEventListener("click",()=>re());Dr.addEventListener("click",()=>ee(!0));Me.addEventListener("click",()=>ee(!1));jt.addEventListener("input",()=>{rt(),x=null,C=null;const e=rr(Number(jt.value));B==="x"?tt({views:e,likes:Math.round(e*.055),reposts:Math.round(e*.009),replies:Math.round(e*.0022)},{syncSlider:!1}):et(e,{syncSlider:!1}),_()});Wt.addEventListener("input",()=>{const e=Number(Wt.value);!Number.isNaN(e)&&e>=0&&(rt(),x=null,C=null,B==="x"?tt({views:e,likes:Math.round(e*.055),reposts:Math.round(e*.009),replies:Math.round(e*.0022)},{syncInput:!1}):et(e,{syncInput:!1}),_())});Gr.addEventListener("submit",e=>{e.preventDefault(),no(ut.value,!1)});Wr.addEventListener("submit",e=>{e.preventDefault();const r=de.value.trim();if(!r)return;const t={id:`wish_${Date.now()}`,authorName:"你的星愿",handle:"you",avatarUrl:"",text:r,likes:1,createdTimestamp:Math.floor(Date.now()/1e3)};dt([t,...wt].slice(0,48)),B==="x"&&tt({...F,replies:F.replies+1}),G||_t.click(),de.value="",y.className="bili-status is-ok",y.textContent=`「${r.slice(0,20)}」已化作发光星语挂上圣诞树 ✧`});jr.addEventListener("click",async()=>{const e=Te();try{await navigator.clipboard.writeText(e),y.className="bili-status is-ok",y.textContent=`已复制链接：${e}`}catch{y.className="bili-status is-ok",y.textContent=e}});Xr.addEventListener("click",()=>{const e=Te(),r=x?`我把 @${x.handle} 这条帖子的观看、点赞、转发和评论变成了一颗 3D 发光粒子圣诞树 ✦🎄`:"做了一颗和 X 互动挂钩的 3D 发光粒子圣诞树，在网址后面加上任意 X 帖子链接就能把观看、点赞、转发和评论挂上树 ✦🎄",t=`https://x.com/intent/tweet?text=${encodeURIComponent(r)}&url=${encodeURIComponent(e)}`;window.open(t,"_blank","noopener,noreferrer")});qr.addEventListener("click",()=>{ut.value=ue,oe(ue,!1)});Pe.addEventListener("pointerdown",()=>{Jt.classList.add("is-faded"),ft&&st(!1),V.hidden||(V.hidden=!0)});window.addEventListener("keydown",e=>{const r=e.target?.tagName;r==="INPUT"||r==="TEXTAREA"||(e.key==="h"||e.key==="H"?ee(!Zt):e.key===" "?(e.preventDefault(),Lt.click()):e.key==="Escape"?(ft&&st(!1),V.hidden||(V.hidden=!0)):e.key>="1"&&e.key<=String(ht.length)&&Ee(ht[Number(e.key)-1]))});window.setTimeout(()=>{Jt.classList.add("is-faded")},10500);Se(Z);ao();Qt();te(J);dt(wt);_();const Nt=qt(),me=e=>{const r=Math.max(0,Number(e?.safeArea?.bottom)||0),t=Math.max(0,Number(e?.safeArea?.top)||0);document.documentElement.style.setProperty("--safe-bottom",`${r}px`),document.documentElement.style.setProperty("--safe-top",`${t}px`)};if(Nt){try{Nt.getContainerState?.().then(me).catch(()=>{})}catch{}try{Nt.onContainerChange?.(me)}catch{}}async function lo(){if(kt){ut.value=kt.canonicalUrl,await oe(kt.canonicalUrl,!1);return}const e=xe||or;if(e){ut.value=e,await Ie(e);return}if(Nt&&Rt===null){const r=await ar();r&&r.views>0&&(C=r,ut.value=r.bvid,et(r.views),_(),y.className="bili-status is-ok",y.textContent=`已自动联动 UP 主视频 · ${mt(r.views)} 播放`)}}const co=kt?2200:900,uo=Promise.race([lo(),new Promise(e=>window.setTimeout(e,co))]);uo.finally(()=>{kr||re()});
