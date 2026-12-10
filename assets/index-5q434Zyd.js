import{C as Lt,G as _t,V as X,W as Nt,A as Vt,S as Ft,a as zt,b as E,P as Ht,O as Ut,E as $t,R as Ot,U as Dt,c as Gt,d as Wt,e as jt,f as q,B as Xt,M as $e,g as ae,h as b,i as nt,j as U,k as ie,l as qt,D as Yt,m as Kt,n as pe,o as Zt}from"./vendor-CD_Kdt_i.js";(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const i of o)if(i.type==="childList")for(const a of i.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&s(a)}).observe(document,{childList:!0,subtree:!0});function e(o){const i={};return o.integrity&&(i.integrity=o.integrity),o.referrerPolicy&&(i.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?i.credentials="include":o.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(o){if(o.ep)return;o.ep=!0;const i=e(o);fetch(o.href,i)}})();const g={stars:1e4,bubbles:2e4,stardust:4e4,aurora:3e4},Jt=g.stars+g.bubbles+g.stardust+g.aurora,$={views:25e3,likes:1500,reposts:300,replies:80},Qt=[{label:"Spark",views:500},{label:"Stars",views:9800},{label:"Halo",views:28e3},{label:"Galaxy",views:66e3},{label:"Aurora",views:97002}],er=[{label:"New",metrics:{views:320,likes:18,reposts:5,replies:4}},{label:"Rising",metrics:{views:6800,likes:420,reposts:76,replies:24}},{label:"Viral",metrics:{views:48e3,likes:2600,reposts:420,replies:96}},{label:"Mega",metrics:{views:32e4,likes:12800,reposts:2400,replies:580}}];function Ae(t,r){if(t<=0)return 0;const e=Math.min(1,t/r);return Math.min(1,Math.max(.035,Math.pow(e,.56)))}function ft(t){const r=Math.max(0,Math.floor(Number.isFinite(t.views)?t.views:0)),e=Math.max(0,Math.floor(Number.isFinite(t.likes)?t.likes:0)),s=Math.max(0,Math.floor(Number.isFinite(t.reposts)?t.reposts:0)),o=Math.max(0,Math.floor(Number.isFinite(t.replies)?t.replies:0)),i=r>0?r:Math.max(e*18+s*40+o*30,0),a=Ae(i,$.views),n=Ae(e,$.likes),l=Ae(s,$.reposts),m=Ae(o,$.replies),c=Math.round(a*g.stars),d=Math.round(n*g.bubbles),u=Math.round(l*g.stardust),h=Math.round(m*g.aurora),v=i/$.views+e/$.likes+s/$.reposts+o/$.replies,f=Math.min(1,Math.max(0,(v-4)/8));let w=0,p="First Spark";return o>0&&m>=.72?(w=3,p=f>.2?"Full Radiance":"Aurora Bloom"):s>0&&l>=.45?(w=2,p="Stardust Galaxy"):e>0&&n>=.3?(w=1,p="Bubble Halo"):i>=1500&&(w=0,p="Starlit Tree"),{mode:"x",views:i,metricValues:[i,e,s,o],metricLabels:["Views · Stars","Likes · Halo","Reposts · Dust","Replies · Sky"],stars:c,starsMax:g.stars,bubbles:d,bubblesMax:g.bubbles,stardust:u,stardustMax:g.stardust,aurora:h,auroraMax:g.aurora,starsProgress:a,bubblesProgress:n,stardustProgress:l,auroraProgress:m,overdrive:f,activeTier:w,stageLabel:p}}function pt(t){const r=Math.max(0,Math.floor(Number.isFinite(t)?t:0)),e=Math.min(r,g.stars),s=Math.max(0,r-g.stars),o=Math.min(s,g.bubbles),i=Math.max(0,s-g.bubbles),a=Math.min(i,g.stardust),n=Math.max(0,i-g.stardust),l=Math.min(n,g.aurora),m=Math.min(1,Math.max(0,r-Jt)/1e5);let c=0,d="First Spark";return r>=7e4?(c=3,d=r>=1e5?"Full Aurora":"Aurora Rise"):r>=3e4?(c=2,d="Stardust Galaxy"):r>=1e4?(c=1,d="Bubble Halo"):r>=3e3&&(c=0,d="Starlit Tree"),{mode:"video",views:r,metricValues:[e,o,a,l],metricLabels:["Stars","Bubbles","Stardust","Aurora"],stars:e,starsMax:g.stars,bubbles:o,bubblesMax:g.bubbles,stardust:a,stardustMax:g.stardust,aurora:l,auroraMax:g.aurora,starsProgress:e/g.stars,bubblesProgress:o/g.bubbles,stardustProgress:a/g.stardust,auroraProgress:l/g.aurora,overdrive:m,activeTier:c,stageLabel:d}}const Fe=Math.log10(10),vt=Math.log10(15e4);function tr(t){const r=Math.max(10,Math.min(15e4,t)),e=(Math.log10(r)-Fe)/(vt-Fe);return Math.round(e*1e3)}function rr(t){const r=Math.max(0,Math.min(1,t/1e3)),e=Math.pow(10,Fe+r*(vt-Fe));return e<100?Math.round(e):e<1e3?Math.round(e/10)*10:e<1e4?Math.round(e/50)*50:Math.round(e/100)*100}function me(t){return Math.floor(t).toLocaleString("en-US")}function z(t){return t>=1e9?`${(t/1e9).toFixed(1)}B`:t>=1e6?`${(t/1e6).toFixed(1)}M`:t>=1e4?`${(t/1e3).toFixed(t>=1e5?0:1)}K`:t>=1e3?`${(t/1e3).toFixed(1)}K`:me(t)}const or="";function sr(){return typeof window>"u"?!1:/(^|\.)(bilibili\.com|bilibilitoy\.com)$/i.test(window.location.hostname)}function qe(){if(typeof window>"u"||!sr())return null;const t=window.toy;return!t||typeof t!="object"?null:t}function gt(t){const r=t.trim().match(/BV[0-9A-Za-z]{10}/);return r?r[0]:null}function Ye(t){if(!t)return[];if(Array.isArray(t))return t;if(typeof t=="object"){const r=t;for(const e of["videos","list","items","archives","data"]){const s=r[e];if(Array.isArray(s))return s;if(s&&typeof s=="object"){const o=Ye(s);if(o.length>0)return o}}}return[]}function bt(t,r=""){const e=t.bvid||(t.aid?`av${t.aid}`:""),s=Number(t.stat?.view??t.stat?.play??t.view??t.play??0);return!e&&!Number.isFinite(s)?null:{bvid:e||"author-video",title:t.title||e||"Linked Video",author:r,views:Math.max(0,Math.floor(Number.isFinite(s)?s:0)),likes:Number(t.stat?.like??t.like??0)||0,coins:Number(t.stat?.coin??t.coin??0)||0,source:"toy-sdk"}}async function ar(t){const r=qe();if(!r)return null;let e="";try{const s=await r.getAuthorProfile?.();e=s?.name||s?.uname||""}catch{}if(r.getAuthorVideoRange)try{const s=Math.floor(Date.now()/1e3),o=s-360*24*60*60,i=await r.getAuthorVideoRange({start:o,end:s}),a=Ye(i);if(a.length>0){const n=[...a].sort((d,u)=>Number(u.pubdate??u.created??0)-Number(d.pubdate??d.created??0)),m=n.find(d=>/christmas|starlight|tree|圣诞|星愿/i.test(d.title||""))??n[0],c=bt(m,e);if(c)return c}}catch{return null}return null}function ir(t,r=6e3){return new Promise((e,s)=>{const o=`__biliTreeCb_${Date.now()}_${Math.floor(Math.random()*1e5)}`,i=document.createElement("script"),a=window;let n=!1;const l=()=>{n||(n=!0,window.clearTimeout(m),delete a[o],i.remove())},m=window.setTimeout(()=>{l(),s(new Error("Request timed out. Use the slider to preview engagement levels."))},r);a[o]=c=>{l();const d=c?.data,u=d?.stat;if(c?.code!==0||!d||!u){s(new Error(c?.message||"Video not found. Please check the link."));return}e({bvid:d.bvid||t,title:d.title||t,author:d.owner?.name||"",views:Number(u.view)||0,likes:Number(u.like)||0,coins:Number(u.coin)||0,source:"bili-proxy"})},i.onerror=()=>{l(),s(new Error("Cross-origin video lookup blocked. Paste an X post URL or drag the slider instead."))},i.src=`https://api.bilibili.com/x/web-interface/view?bvid=${encodeURIComponent(t)}&jsonp=jsonp&callback=${o}`,document.head.appendChild(i)})}async function nr(t){const r=gt(t);if(!r)throw new Error("Please enter a valid X post URL or video ID.");const e=qe();if(e?.getAuthorVideos)try{const o=await e.getAuthorVideos({videos:[{bvid:r}]}),i=Ye(o);if(i.length>0){let a="";try{const l=await e.getAuthorProfile?.();a=l?.name||l?.uname||""}catch{}const n=bt(i[0],a);if(n)return n}}catch{}if(typeof window<"u"&&/^(localhost|127\.0\.0\.1|\[::1\])$/.test(window.location.hostname))try{const o=`/api/bili/x/web-interface/view?bvid=${encodeURIComponent(r)}`,i=await fetch(o,{headers:{Accept:"application/json"}});if(i.ok){const a=await i.json();if(a?.code===0&&a?.data?.stat){const n=a.data;return{bvid:n.bvid||r,title:n.title||r,author:n.owner?.name||"",views:Number(n.stat.view)||0,likes:Number(n.stat.like)||0,coins:Number(n.stat.coin)||0,source:"bili-proxy"}}}}catch{}return ir(r)}const lr=`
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
`,R=g.stars,Y=g.bubbles,O=g.stardust,ve=220,lt=360,D=-2.02,K=4.52,Pr=D+K;function ne(t){let r=t>>>0;return()=>{r|=0,r=r+1831565813|0;let e=Math.imul(r^r>>>15,1|r);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Oe(t){const r=Math.max(1e-6,t()),e=t();return Math.sqrt(-2*Math.log(r))*Math.cos(2*Math.PI*e)}function Cr(){const r=document.createElement("canvas");r.width=128,r.height=128;const e=r.getContext("2d"),s=128/2;e.clearRect(0,0,128,128),e.translate(s,s);const o=e.createRadialGradient(0,0,2,0,0,s*.85);o.addColorStop(0,"rgba(255,255,255,0.45)"),o.addColorStop(.45,"rgba(225,242,255,0.14)"),o.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=o,e.beginPath(),e.arc(0,0,s*.85,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(255,255,255,0.95)",e.lineCap="round";const i=s*.72;for(let n=0;n<6;n++){e.save(),e.rotate(n*Math.PI/3),e.lineWidth=3.2,e.beginPath(),e.moveTo(0,0),e.lineTo(0,-i),e.stroke(),e.lineWidth=2.4;const l=i*.25;e.beginPath(),e.moveTo(-l*.72,-20.275199999999998-l*.65),e.lineTo(0,-20.275199999999998),e.lineTo(l*.72,-20.275199999999998-l*.65),e.stroke(),e.lineWidth=2;const m=i*.19;e.beginPath(),e.moveTo(-m*.72,-33.1776-m*.65),e.lineTo(0,-33.1776),e.lineTo(m*.72,-33.1776-m*.65),e.stroke(),e.restore()}e.fillStyle="#ffffff",e.beginPath(),e.arc(0,0,4.2,0,Math.PI*2),e.fill();const a=new Zt(r);return a.needsUpdate=!0,a}function ge(t){const r=Math.max(0,Math.min(1,t)),e=2.02*Math.pow(1-r,.88)+.04,s=Math.exp(-r*9.5)*.18,o=1+.045*Math.sin(r*Math.PI*6.5);return(e+s)*o}function De(t){return{starPalette:t.starPalette.map(r=>new E(r)),bubbleLow:new E(t.bubbleLow),bubbleHigh:new E(t.bubbleHigh),dustCore:new E(t.dustCore),dustOuter:new E(t.dustOuter),auroraPrimary:new E(t.auroraPrimary),auroraSecondary:new E(t.auroraSecondary),topperCore:new E(t.topperCore),topperHalo:new E(t.topperHalo),bgCenter:new E(t.bgCenter),bgEdge:new E(t.bgEdge),snowTint:new E(t.snowTint),bloomStrength:t.bloomStrength}}class Mr{container;renderer;scene;camera;controls;composer;bloomPass;clock=new Lt;treeGroup=new _t;starMaterial;bubbleMaterial;dustMaterial;auroraMaterials=[];topperMaterial;skyMaterial;snowMaterial;snowGeometry;snowVelocities;snowPhases;commentPoints=null;commentMaterial;commentAnchors=[];commentProjectionCb=null;commentsVisible=!0;tmpWorldPos=new X;tmpViewPos=new X;tmpCenterView=new X;tmpProjPos=new X;currentColors;targetColors;currentProgress={stars:0,bubbles:0,stardust:0,aurora:0,overdrive:0};targetProgress={stars:1,bubbles:1,stardust:1,aurora:1,overdrive:0};arrivalActive=!1;arrivalElapsed=0;arrivalDuration=4.6;arrivalValue=1;arrivalCb=null;defaultCamPos=new X(0,1.02,11.45);defaultTarget=new X(0,.05,0);cameraResetting=!1;autoRotateEnabled=!0;userDragging=!1;rafId=0;disposed=!1;constructor(r,e,s){this.container=r,this.currentColors=De(e),this.targetColors=De(e);const o=r.clientWidth||window.innerWidth,i=r.clientHeight||window.innerHeight,a=Math.min(window.devicePixelRatio||1,2);this.renderer=new Nt({antialias:!0,powerPreference:"high-performance",alpha:!1}),this.renderer.setSize(o,i),this.renderer.setPixelRatio(a),this.renderer.toneMapping=Vt,this.renderer.toneMappingExposure=1.05,this.renderer.outputColorSpace=Ft,r.appendChild(this.renderer.domElement),this.scene=new zt,this.scene.background=new E("#040508"),this.camera=new Ht(42,o/i,.1,120),this.camera.position.copy(this.defaultCamPos),this.controls=new Ut(this.camera,this.renderer.domElement),this.controls.target.copy(this.defaultTarget),this.controls.enableDamping=!0,this.controls.dampingFactor=.055,this.controls.enablePan=!1,this.controls.rotateSpeed=.72,this.controls.zoomSpeed=.75,this.controls.minDistance=5.2,this.controls.maxDistance=15.5,this.controls.minPolarAngle=.56,this.controls.maxPolarAngle=1.72,this.controls.autoRotate=!1,this.controls.addEventListener("start",()=>{this.userDragging=!0,this.cameraResetting=!1}),this.controls.addEventListener("end",()=>{this.userDragging=!1}),this.composer=new $t(this.renderer),this.composer.setPixelRatio(a),this.composer.setSize(o,i),this.composer.addPass(new Ot(this.scene,this.camera)),this.bloomPass=new Dt(new Gt(o,i),e.bloomStrength,.52,.66),this.composer.addPass(this.bloomPass),this.composer.addPass(new Wt),this.buildSkyBackdrop(),this.buildBackgroundStars(),this.buildAuroraCurtains(),this.scene.add(this.treeGroup),this.treeGroup.position.y=.28,this.buildStardustBase(),this.buildStarTree(a),this.buildBubbleHalo(a),this.buildCommentParticles(a),this.buildApexTopper(),this.buildSnowflakes(),this.setBreakdown(s,!0),window.addEventListener("resize",this.handleResize),this.renderer.domElement.addEventListener("dblclick",this.resetCamera),this.animate()}buildSkyBackdrop(){const r=new jt(48,32,24);this.skyMaterial=new q({vertexShader:br,fragmentShader:wr,side:Xt,depthWrite:!1,uniforms:{uCenterColor:{value:this.currentColors.bgCenter.clone()},uEdgeColor:{value:this.currentColors.bgEdge.clone()}}});const e=new $e(r,this.skyMaterial);e.renderOrder=-10,this.scene.add(e)}buildBackgroundStars(){const r=ne(99107),e=new Float32Array(lt*3);for(let a=0;a<lt;a++){const n=r()*Math.PI*2,l=Math.acos(2*r()-1),m=24+r()*14;e[a*3]=m*Math.sin(l)*Math.cos(n),e[a*3+1]=m*Math.cos(l),e[a*3+2]=m*Math.sin(l)*Math.sin(n)}const s=new ae;s.setAttribute("position",new b(e,3));const o=new nt({color:14412542,size:.085,transparent:!0,opacity:.34,depthWrite:!1,blending:U}),i=new ie(s,o);i.renderOrder=-8,this.scene.add(i)}buildAuroraCurtains(){const r=[{radius:15.5,yBottom:2.95,height:6.4,seed:1.2,arcStart:-Math.PI*1.15,arcLen:Math.PI*1.85},{radius:18.2,yBottom:3.3,height:7.2,seed:4.7,arcStart:-Math.PI*.45,arcLen:Math.PI*1.95},{radius:21,yBottom:2.7,height:7.8,seed:8.3,arcStart:Math.PI*.15,arcLen:Math.PI*1.85}];for(const e of r){const s=new qt(e.radius*.94,e.radius,e.height,128,12,!0,e.arcStart,e.arcLen);s.translate(0,e.yBottom+e.height*.5,0);const o=new q({vertexShader:fr,fragmentShader:pr,transparent:!0,depthWrite:!1,side:Yt,blending:U,uniforms:{uTime:{value:0},uIntensity:{value:0},uSeed:{value:e.seed},uColorA:{value:this.currentColors.auroraPrimary.clone()},uColorB:{value:this.currentColors.auroraSecondary.clone()}}}),i=new $e(s,o);i.renderOrder=-5,this.auroraMaterials.push(o),this.scene.add(i)}}buildStarTree(r){const e=ne(20261225),s=new Float32Array(R*3),o=new Float32Array(R*3),i=new Float32Array(R),a=new Float32Array(R),n=new Float32Array(R),l=new Float32Array(R),m=new Float32Array(R),c=new Float32Array(R),d=new Float32Array(R),u=.6180339887498949,h=Math.floor(R*.77),v=Math.floor(R*.89);for(let p=0;p<R;p++){i[p]=(p*u+e()*.015)%1;let T=0,k=0,M=0,S=0,W=14,H=0;if(p<h){const I=p%2,A=e(),P=1-Math.pow(1-A,.72),V=ge(P),Me=P*Math.PI*2*5.25+I*Math.PI,Se=.27*(1-.52*P)+.055,Rt=.18*(1-.46*P)+.04,st=Math.pow(e(),.62),at=e()*Math.PI*2,It=P<.08?Math.pow((.08-P)/.08,1.5)*.22:0,it=Math.max(.02,V+Math.cos(at)*Se*st+It),Bt=(e()-.5)*.16,Ue=Me+Bt;T=Math.cos(Ue)*it,M=Math.sin(Ue)*it,k=D+P*K+Math.sin(at)*Rt*st,S=(P*2.05+I*.48+Ue/(Math.PI*2)*.07+(e()-.5)*.04)%1,S<0&&(S+=1),W=(10.5+e()*11.5)*(1.06-.25*P),H=0}else if(p<v){const I=e(),A=1-Math.pow(1-I,.76),V=ge(A)*(.34+e()*.52),j=e()*Math.PI*2;T=Math.cos(j)*V,M=Math.sin(j)*V,k=D+A*K+(e()-.5)*.14,S=(A*2.05+j/(Math.PI*2)*.22)%1,W=(9.5+e()*10)*(1.02-.24*A),H=0}else{const I=p%2,A=e(),P=1-Math.pow(1-A,.78),V=ge(P),Me=P*Math.PI*2*5.25+I*Math.PI+(e()-.5)*.34,Se=V*(.94+e()*.22);T=Math.cos(Me)*Se,M=Math.sin(Me)*Se,k=D+P*K+(e()-.5)*.2,S=(P*2.05+I*.48+(e()-.5)*.06)%1,S<0&&(S+=1),W=(18+e()*17)*(1.05-.24*P),H=1}s[p*3]=T,s[p*3+1]=k,s[p*3+2]=M,a[p]=W,n[p]=S;const xe=(e()-.5)*9.8,Pe=(e()-.5)*5.8;o[p*3]=xe,o[p*3+1]=4.5+e()*3.4,o[p*3+2]=Pe,l[p]=e(),m[p]=(e()-.5)*.48,c[p]=H;const Ce=Math.max(0,Math.min(1,(k-D)/K));d[p]=Ce*.22+e()*.24}const f=new ae;f.setAttribute("position",new b(s,3)),f.setAttribute("aStartPos",new b(o,3)),f.setAttribute("aOrder",new b(i,1)),f.setAttribute("aSize",new b(a,1)),f.setAttribute("aColorT",new b(n,1)),f.setAttribute("aPhase",new b(l,1)),f.setAttribute("aRot",new b(m,1)),f.setAttribute("aHero",new b(c,1)),f.setAttribute("aFallDelay",new b(d,1)),this.starMaterial=new q({vertexShader:lr,fragmentShader:cr,transparent:!0,depthWrite:!1,blending:U,uniforms:{uTime:{value:0},uPixelRatio:{value:r},uFillProgress:{value:1},uArrival:{value:1},uOverdrive:{value:0},uPalette:{value:this.currentColors.starPalette.map(p=>p.clone())}}});const w=new ie(f,this.starMaterial);w.renderOrder=2,this.treeGroup.add(w)}buildBubbleHalo(r){const e=ne(417892),s=new Float32Array(Y*3),o=new Float32Array(Y),i=new Float32Array(Y),a=new Float32Array(Y),n=new Float32Array(Y),l=new Float32Array(Y),m=.6180339887498949;for(let u=0;u<Y;u++){o[u]=(u*m+e()*.012)%1;const h=e(),v=1-Math.pow(1-h,.76),f=ge(v),w=Math.pow(e(),.42),p=.98+w*(.44+.3*v),T=.1+.28*Math.sin(v*Math.PI),k=f*p+T*w,M=e()*Math.PI*2;s[u*3]=Math.cos(M)*k,s[u*3+1]=D-.04+v*(K+.28)+(e()-.5)*.22,s[u*3+2]=Math.sin(M)*k,i[u]=4.6+Math.pow(e(),1.5)*11.8,a[u]=v,n[u]=e(),l[u]=e()}const c=new ae;c.setAttribute("position",new b(s,3)),c.setAttribute("aOrder",new b(o,1)),c.setAttribute("aSize",new b(i,1)),c.setAttribute("aHeightT",new b(a,1)),c.setAttribute("aPhase",new b(n,1)),c.setAttribute("aDrift",new b(l,1)),this.bubbleMaterial=new q({vertexShader:ur,fragmentShader:dr,transparent:!0,depthWrite:!1,blending:U,uniforms:{uTime:{value:0},uPixelRatio:{value:r},uFillProgress:{value:1},uArrival:{value:1},uColorLow:{value:this.currentColors.bubbleLow.clone()},uColorHigh:{value:this.currentColors.bubbleHigh.clone()}}});const d=new ie(c,this.bubbleMaterial);d.renderOrder=3,this.treeGroup.add(d)}buildStardustBase(){const r=ne(883127),e=new Float32Array(O*3),s=new Float32Array(O),o=new Float32Array(O),i=new Float32Array(O),a=new Float32Array(O),n=new Float32Array(O),l=.6180339887498949,m=Math.floor(O*.56);for(let u=0;u<O;u++){s[u]=(u*l+r()*.01)%1;let h=0,v=0,f=0,w=.4;if(u<m){const p=u%2,T=r();h=1.32+Math.pow(T,.72)*2.45;const k=p*Math.PI+2.45*Math.log(h*.78+.52),M=Oe(r)*(.14+.14*T);v=k+M,f=Oe(r)*.045;const S=Math.sin(Math.min(1,Math.max(0,(h-1.3)/2.45))*Math.PI);w=Math.max(.2,Math.min(1,.55+S*.45-Math.abs(M)*.7))}else{h=.58+Math.pow(r(),.62)*3.55,v=r()*Math.PI*2;const p=.5+.5*Math.cos(2*(v-2.45*Math.log(h*.78+.52)));f=Oe(r)*(.065+h*.014),w=.18+p*.46}e[u*3]=Math.cos(v)*h,e[u*3+1]=D-.16+f,e[u*3+2]=Math.sin(v)*h,o[u]=2.6+Math.pow(r(),1.8)*6.8+w*2.2,i[u]=w,a[u]=r(),n[u]=h}const c=new ae;c.setAttribute("position",new b(e,3)),c.setAttribute("aOrder",new b(s,1)),c.setAttribute("aSize",new b(o,1)),c.setAttribute("aArmStrength",new b(i,1)),c.setAttribute("aPhase",new b(a,1)),c.setAttribute("aRadius",new b(n,1)),this.dustMaterial=new q({vertexShader:hr,fragmentShader:mr,transparent:!0,depthWrite:!1,blending:U,uniforms:{uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uFillProgress:{value:1},uArrival:{value:1},uColorCore:{value:this.currentColors.dustCore.clone()},uColorOuter:{value:this.currentColors.dustOuter.clone()}}});const d=new ie(c,this.dustMaterial);d.renderOrder=1,this.treeGroup.add(d)}buildCommentParticles(r){this.commentMaterial=new q({vertexShader:yr,fragmentShader:xr,transparent:!0,depthWrite:!1,blending:U,uniforms:{uTime:{value:0},uPixelRatio:{value:r},uArrival:{value:1},uCoreColor:{value:this.currentColors.topperCore.clone()},uHaloColor:{value:this.currentColors.topperHalo.clone()}}})}setComments(r){if(this.commentPoints&&(this.treeGroup.remove(this.commentPoints),this.commentPoints.geometry.dispose(),this.commentPoints=null),this.commentAnchors=[],!r.length){this.commentProjectionCb?.([]);return}const e=r.slice(0,48),s=ne(739103+e.length*131),o=Math.PI*(3-Math.sqrt(5)),i=e.map(f=>{const w=Math.min(40,Math.max(12,Math.floor(f.text.length*.7))),p=Math.min(18,Math.floor(Math.sqrt(Math.max(0,f.likes))));return 1+w+p}),a=i.reduce((f,w)=>f+w,0),n=new Float32Array(a*3),l=new Float32Array(a),m=new Float32Array(a),c=new Float32Array(a),d=new Float32Array(a),u=.6180339887498949;let h=0;for(let f=0;f<e.length;f++){const w=e[f],T=.14+(e.length===1?.52:(f*u+.13)%1)*.72,k=ge(T),M=f*o+.45,S=k*1.12+.24+f%3*.08,W=Math.cos(M)*S,H=D+T*K,xe=Math.sin(M)*S,Pe=s();this.commentAnchors.push({comment:w,localPos:new X(W,H,xe),phase:Pe,slotIndex:f}),n[h*3]=W,n[h*3+1]=H,n[h*3+2]=xe,l[h]=24+Math.min(14,Math.sqrt(Math.max(0,w.likes))*1.6),m[h]=Pe,c[h]=1,d[h]=.65+s()*.35,h++;const Ce=i[f]-1;for(let I=0;I<Ce;I++){const A=(I+1)/Ce,P=M-A*.42+(s()-.5)*.14,V=S+(s()-.5)*(.14+A*.16),j=H+(s()-.5)*(.14+A*.12)-A*.04;n[h*3]=Math.cos(P)*V,n[h*3+1]=j,n[h*3+2]=Math.sin(P)*V,l[h]=(3.4+s()*5.2)*(1.15-A*.48),m[h]=s(),c[h]=0,d[h]=s()*.85,h++}}const v=new ae;v.setAttribute("position",new b(n,3)),v.setAttribute("aSize",new b(l,1)),v.setAttribute("aPhase",new b(m,1)),v.setAttribute("aIsCore",new b(c,1)),v.setAttribute("aColorMix",new b(d,1)),this.commentPoints=new ie(v,this.commentMaterial),this.commentPoints.renderOrder=4,this.treeGroup.add(this.commentPoints)}setCommentProjectionCallback(r){this.commentProjectionCb=r}setCommentsVisible(r){this.commentsVisible=r,r||this.commentProjectionCb?.([])}buildApexTopper(){const r=new Kt(1,1);this.topperMaterial=new q({vertexShader:vr,fragmentShader:gr,transparent:!0,depthWrite:!1,blending:U,uniforms:{uTime:{value:0},uScale:{value:.72},uOpacity:{value:1},uCoreColor:{value:this.currentColors.topperCore.clone()},uHaloColor:{value:this.currentColors.topperHalo.clone()}}});const e=new $e(r,this.topperMaterial);e.position.set(0,Pr+.16,0),e.renderOrder=5,this.treeGroup.add(e)}buildSnowflakes(){const r=ne(552109),e=new Float32Array(ve*3);this.snowVelocities=new Float32Array(ve),this.snowPhases=new Float32Array(ve);for(let i=0;i<ve;i++){const a=1.6+r()*9.8,n=r()*Math.PI*2;e[i*3]=Math.cos(n)*a,e[i*3+1]=-4.8+r()*12.2,e[i*3+2]=Math.sin(n)*a,this.snowVelocities[i]=.24+r()*.42,this.snowPhases[i]=r()*Math.PI*2}this.snowGeometry=new ae,this.snowGeometry.setAttribute("position",new b(e,3));const s=Cr();this.snowMaterial=new nt({map:s,color:this.currentColors.snowTint.clone(),size:.25,sizeAttenuation:!0,transparent:!0,opacity:.76,depthWrite:!1,blending:U});const o=new ie(this.snowGeometry,this.snowMaterial);o.renderOrder=6,this.scene.add(o)}setTheme(r){this.targetColors=De(r)}setBreakdown(r,e=!1){this.targetProgress.stars=r.starsProgress,this.targetProgress.bubbles=r.bubblesProgress,this.targetProgress.stardust=r.stardustProgress,this.targetProgress.aurora=r.auroraProgress,this.targetProgress.overdrive=r.overdrive,e&&Object.assign(this.currentProgress,this.targetProgress)}setAutoRotate(r){this.autoRotateEnabled=r}resetCamera=()=>{this.cameraResetting=!0};playArrival(r){this.arrivalActive=!0,this.arrivalElapsed=0,this.arrivalValue=0,this.arrivalCb=r??null,this.arrivalCb?.(0,!1)}finishArrivalImmediately(){this.arrivalActive&&(this.arrivalActive=!1,this.arrivalValue=1,this.arrivalCb?.(1,!0),this.arrivalCb=null)}handleResize=()=>{if(this.disposed)return;const r=this.container.clientWidth||window.innerWidth,e=this.container.clientHeight||window.innerHeight,s=Math.min(window.devicePixelRatio||1,2);this.camera.aspect=r/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(r,e),this.renderer.setPixelRatio(s),this.composer.setSize(r,e),this.composer.setPixelRatio(s),this.bloomPass.resolution.set(r,e),this.starMaterial.uniforms.uPixelRatio.value=s,this.bubbleMaterial.uniforms.uPixelRatio.value=s,this.dustMaterial.uniforms.uPixelRatio.value=s,this.commentMaterial.uniforms.uPixelRatio.value=s};updateSnow(r,e){const s=this.snowGeometry.getAttribute("position"),o=s.array;for(let i=0;i<ve;i++){const a=i*3,n=this.snowPhases[i];o[a+1]-=this.snowVelocities[i]*r,o[a]+=Math.sin(e*.55+n)*.14*r,o[a+2]+=Math.cos(e*.45+n)*.1*r,o[a+1]<-4.8&&(o[a+1]=7.4)}s.needsUpdate=!0}lerpThemeColors(r){const e=1-Math.exp(-r*4.8),s=this.starMaterial.uniforms.uPalette.value;for(let o=0;o<6;o++)this.currentColors.starPalette[o].lerp(this.targetColors.starPalette[o],e),s[o].copy(this.currentColors.starPalette[o]);this.currentColors.bubbleLow.lerp(this.targetColors.bubbleLow,e),this.currentColors.bubbleHigh.lerp(this.targetColors.bubbleHigh,e),this.bubbleMaterial.uniforms.uColorLow.value.copy(this.currentColors.bubbleLow),this.bubbleMaterial.uniforms.uColorHigh.value.copy(this.currentColors.bubbleHigh),this.currentColors.dustCore.lerp(this.targetColors.dustCore,e),this.currentColors.dustOuter.lerp(this.targetColors.dustOuter,e),this.dustMaterial.uniforms.uColorCore.value.copy(this.currentColors.dustCore),this.dustMaterial.uniforms.uColorOuter.value.copy(this.currentColors.dustOuter),this.currentColors.auroraPrimary.lerp(this.targetColors.auroraPrimary,e),this.currentColors.auroraSecondary.lerp(this.targetColors.auroraSecondary,e);for(const o of this.auroraMaterials)o.uniforms.uColorA.value.copy(this.currentColors.auroraPrimary),o.uniforms.uColorB.value.copy(this.currentColors.auroraSecondary);this.currentColors.topperCore.lerp(this.targetColors.topperCore,e),this.currentColors.topperHalo.lerp(this.targetColors.topperHalo,e),this.topperMaterial.uniforms.uCoreColor.value.copy(this.currentColors.topperCore),this.topperMaterial.uniforms.uHaloColor.value.copy(this.currentColors.topperHalo),this.commentMaterial.uniforms.uCoreColor.value.copy(this.currentColors.topperCore),this.commentMaterial.uniforms.uHaloColor.value.copy(this.currentColors.topperHalo),this.currentColors.bgCenter.lerp(this.targetColors.bgCenter,e),this.currentColors.bgEdge.lerp(this.targetColors.bgEdge,e),this.skyMaterial.uniforms.uCenterColor.value.copy(this.currentColors.bgCenter),this.skyMaterial.uniforms.uEdgeColor.value.copy(this.currentColors.bgEdge),this.currentColors.snowTint.lerp(this.targetColors.snowTint,e),this.snowMaterial.color.copy(this.currentColors.snowTint),this.currentColors.bloomStrength+=(this.targetColors.bloomStrength-this.currentColors.bloomStrength)*e,this.bloomPass.strength=this.currentColors.bloomStrength+this.currentProgress.overdrive*.08}animate=()=>{if(this.disposed)return;this.rafId=requestAnimationFrame(this.animate);const r=Math.min(this.clock.getDelta(),.05),e=this.clock.elapsedTime,s=1-Math.exp(-r*5.2);if(this.currentProgress.stars+=(this.targetProgress.stars-this.currentProgress.stars)*s,this.currentProgress.bubbles+=(this.targetProgress.bubbles-this.currentProgress.bubbles)*s,this.currentProgress.stardust+=(this.targetProgress.stardust-this.currentProgress.stardust)*s,this.currentProgress.aurora+=(this.targetProgress.aurora-this.currentProgress.aurora)*s,this.currentProgress.overdrive+=(this.targetProgress.overdrive-this.currentProgress.overdrive)*s,this.arrivalActive){this.arrivalElapsed+=r;const n=Math.min(1,this.arrivalElapsed/this.arrivalDuration);this.arrivalValue=n;const l=n>=1;this.arrivalCb?.(n,l),l&&(this.arrivalActive=!1,this.arrivalCb=null)}if(this.cameraResetting){const n=1-Math.exp(-r*6.5);this.camera.position.lerp(this.defaultCamPos,n),this.controls.target.lerp(this.defaultTarget,n),this.camera.position.distanceTo(this.defaultCamPos)<.02&&(this.camera.position.copy(this.defaultCamPos),this.controls.target.copy(this.defaultTarget),this.cameraResetting=!1)}this.autoRotateEnabled&&!this.userDragging&&(this.treeGroup.rotation.y+=r*.24),this.starMaterial.uniforms.uTime.value=e,this.starMaterial.uniforms.uFillProgress.value=this.currentProgress.stars,this.starMaterial.uniforms.uArrival.value=this.arrivalValue,this.starMaterial.uniforms.uOverdrive.value=this.currentProgress.overdrive,this.bubbleMaterial.uniforms.uTime.value=e,this.bubbleMaterial.uniforms.uFillProgress.value=this.currentProgress.bubbles,this.bubbleMaterial.uniforms.uArrival.value=this.arrivalValue,this.dustMaterial.uniforms.uTime.value=e,this.dustMaterial.uniforms.uFillProgress.value=this.currentProgress.stardust,this.dustMaterial.uniforms.uArrival.value=this.arrivalValue,this.commentMaterial.uniforms.uTime.value=e,this.commentMaterial.uniforms.uArrival.value=this.arrivalValue;const o=Math.pow(this.currentProgress.aurora,.72)*pe.smoothstep(this.arrivalValue,.52,.98)*(1+this.currentProgress.overdrive*.24);for(const n of this.auroraMaterials)n.uniforms.uTime.value=e,n.uniforms.uIntensity.value=o;const i=pe.smoothstep(this.arrivalValue,.56,.96),a=pe.smoothstep(this.currentProgress.stars,0,.04);this.topperMaterial.uniforms.uTime.value=e,this.topperMaterial.uniforms.uOpacity.value=i*a,this.topperMaterial.uniforms.uScale.value=.56+.22*Math.sqrt(this.currentProgress.stars),this.lerpThemeColors(r),this.updateSnow(r,e),this.controls.update(),this.composer.render(),this.emitCommentProjections(e)};emitCommentProjections(r){if(!this.commentProjectionCb||!this.commentsVisible||this.commentAnchors.length===0)return;const e=pe.smoothstep(this.arrivalValue,.72,1);if(e<=.01){this.commentProjectionCb([]);return}const s=this.container.clientWidth||window.innerWidth,o=this.container.clientHeight||window.innerHeight,i=this.commentAnchors.length,a=s<640?7:12,n=i>a?Math.floor(r/9)*3:0;this.treeGroup.updateMatrixWorld();const l=[];for(let m=0;m<Math.min(i,a);m++){const c=(m+n)%i,d=this.commentAnchors[c];this.tmpWorldPos.copy(d.localPos),this.tmpWorldPos.y+=Math.sin(r*1.15+d.phase*6.2831)*.065,this.treeGroup.localToWorld(this.tmpWorldPos),this.tmpViewPos.copy(this.tmpWorldPos).applyMatrix4(this.camera.matrixWorldInverse),this.tmpCenterView.set(0,this.tmpWorldPos.y,0).applyMatrix4(this.camera.matrixWorldInverse);const u=this.tmpViewPos.z-this.tmpCenterView.z,h=pe.smoothstep(u,-.15,1.35);if(h<=.02||(this.tmpProjPos.copy(this.tmpWorldPos).project(this.camera),this.tmpProjPos.z<-1||this.tmpProjPos.z>1))continue;const v=(this.tmpProjPos.x*.5+.5)*s,f=(-this.tmpProjPos.y*.5+.5)*o;v<28||v>s-28||f<78||f>o-116||l.push({comment:d.comment,x:v,y:f,opacity:h*e*.92,scale:.84+h*.18,zIndex:Math.round(10+h*30)})}this.commentProjectionCb(l)}dispose(){this.disposed=!0,cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.handleResize),this.renderer.domElement.removeEventListener("dblclick",this.resetCamera),this.controls.dispose(),this.composer.dispose(),this.renderer.dispose(),this.renderer.domElement.remove()}}const he=[{id:"aurora-prism",name:"Aurora Prism",subtitle:"Iridescent 4-point stars · Emerald aurora",swatch:["#7ef5c5","#d08bff"],accent:"#7ef5c5",starPalette:["#ffc933","#ff6e4a","#ff5cc8","#7d6bff","#2ed8ff","#3eff92"],bubbleLow:"#4be8dc",bubbleHigh:"#b78cff",dustCore:"#ffe0a3",dustOuter:"#d9964a",auroraPrimary:"#1ef585",auroraSecondary:"#15b8cc",topperCore:"#ebffff",topperHalo:"#8ff6ff",bgCenter:"#0a0d14",bgEdge:"#040508",snowTint:"#edf6ff",bloomStrength:.36},{id:"frost-crystal",name:"Frost Crystal",subtitle:"Glacial snow & cyan · Polar night",swatch:["#9be7ff","#6b8cff"],accent:"#9be7ff",starPalette:["#e8f9ff","#84ecff","#38b6ff","#587cff","#9699ff","#47f0de"],bubbleLow:"#70e2ff",bubbleHigh:"#a8bdff",dustCore:"#d8f1ff",dustOuter:"#5d8fd1",auroraPrimary:"#36ddff",auroraSecondary:"#5866ff",topperCore:"#ffffff",topperHalo:"#a3ebff",bgCenter:"#070d18",bgEdge:"#03050a",snowTint:"#f2faff",bloomStrength:.38},{id:"gilded-noel",name:"Gilded Noel",subtitle:"Champagne gold · Warm holiday glow",swatch:["#ffd27d","#ff6e6e"],accent:"#ffd27d",starPalette:["#ffdc73","#ffa826","#ff4d42","#35cc74","#ffc947","#ff7c4d"],bubbleLow:"#ffc670",bubbleHigh:"#ff8da3",dustCore:"#ffe09c",dustOuter:"#c97b30",auroraPrimary:"#3ad47e",auroraSecondary:"#e8a238",topperCore:"#fff8db",topperHalo:"#ffd06b",bgCenter:"#110c09",bgEdge:"#050404",snowTint:"#fff7ea",bloomStrength:.37},{id:"sakura-dream",name:"Sakura Dream",subtitle:"Blush starlight · Rose nebula",swatch:["#ff9ed2","#d2a8ff"],accent:"#ffa6d5",starPalette:["#ffd6e8","#ff7cc2","#ff4fa1","#c073ff","#ff9c6e","#948cff"],bubbleLow:"#ff8cc8",bubbleHigh:"#c796ff",dustCore:"#ffd6e6",dustOuter:"#d4749c",auroraPrimary:"#f05ec0",auroraSecondary:"#8c66ff",topperCore:"#fff2f8",topperHalo:"#ff96d0",bgCenter:"#120a14",bgEdge:"#050308",snowTint:"#fff2f8",bloomStrength:.38},{id:"cyber-neon",name:"Cyber Neon",subtitle:"Electric cyan & violet · Midnight pulse",swatch:["#33f6ff","#ff47c2"],accent:"#42f5ff",starPalette:["#1ef5ff","#2eff8b","#ff2eb8","#8842ff","#2ea2ff","#ff4d8c"],bubbleLow:"#24ebff",bubbleHigh:"#ff52d4",dustCore:"#8cf7ff",dustOuter:"#8d42ff",auroraPrimary:"#ff2ec0",auroraSecondary:"#1aeaff",topperCore:"#e8ffff",topperHalo:"#4df4ff",bgCenter:"#090716",bgEdge:"#030309",snowTint:"#e6f7ff",bloomStrength:.42}];function Sr(t){return he.find(r=>r.id===t)??he[0]}function le(t){if(!t)return null;let r=t.trim();try{r=decodeURIComponent(r)}catch{}const e=r.match(/(?:(?:https?:\/{1,2})?(?:(?:www|mobile)\.)?(?:x|twitter|fxtwitter|vxtwitter|fixupx|fixvx)\.com\/)?([A-Za-z0-9_]{1,32})\/status(?:es)?\/(\d{1,22})/i);if(e){const o=e[1],i=e[2];return{tweetId:i,screenName:o.toLowerCase()==="i"?void 0:o,canonicalUrl:`https://x.com/${o}/status/${i}`}}const s=r.match(/status(?:es)?\/(\d{1,22})/i);if(s){const o=s[1];return{tweetId:o,canonicalUrl:`https://x.com/i/status/${o}`}}return/^\d{1,22}$/.test(r)?{tweetId:r,canonicalUrl:`https://x.com/i/status/${r}`}:null}function Ar(t=window.location){const r=new URLSearchParams(t.search);for(const e of["x","url","tweet","post"]){const s=r.get(e);if(s){const o=le(s);if(o)return o}}if(t.search&&t.search.length>1){const e=t.search.slice(1),s=le(e);if(s)return s}if(t.hash&&t.hash.length>1){const e=t.hash.slice(1).replace(/^x=/i,""),s=le(e);if(s)return s}if(t.pathname&&/status(?:es)?\/\d+/i.test(t.pathname)){const e=le(t.pathname);if(e)return e}return null}function ke(t){return t.replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#39;/g,"'")}function Er(t,r){let e=ke(t||"");if(e=e.replace(/^(?:@[A-Za-z0-9_]+\s+)+/,"").trim(),r){const s=new RegExp(`^@${r}\\b\\s*`,"i");e=e.replace(s,"").trim()}return e=e.replace(/https?:\/\/t\.co\/[A-Za-z0-9]+/g,"").trim(),e=e.replace(/\s+/g," ").trim(),e}function ct(t,r){if(!Array.isArray(t))return[];const e=new Set,s=[];for(const o of t){if(!o||typeof o!="object")continue;const i=String(o.id||"");if(i&&e.has(i))continue;i&&e.add(i);const a=Er(o.text||"",r);!a||a.length===0||s.push({id:i||`reply_${s.length}`,authorName:o.author?.name||o.author?.screen_name||"X User",handle:o.author?.screen_name||"user",avatarUrl:o.author?.avatar_url||"",text:a,likes:Number(o.likes)||0,createdTimestamp:Number(o.created_timestamp)||0})}return s}async function Tr(t){const r=le(t);if(!r)throw new Error("Please enter a valid X post URL (e.g. https://x.com/user/status/123456)");if(typeof window<"u"&&!/github\.io$/i.test(window.location.hostname))try{const o=new URLSearchParams({id:r.tweetId});r.screenName&&o.set("user",r.screenName);const i=await fetch(`/api/x?${o.toString()}`,{headers:{Accept:"application/json"}});if(i.ok){const a=await i.json();if(a?.ok&&a.post?.id)return a.post}}catch{}try{const o=await fetch(`https://api.fxtwitter.com/2/conversation/${encodeURIComponent(r.tweetId)}`,{headers:{Accept:"application/json"}});if(o.ok){const i=await o.json(),a=i.status;if(a&&a.id){const n=a.author?.screen_name||r.screenName;let l=ct(i.replies,n);const m=i.cursor?.bottom;if(m&&l.length<32)try{const c=await fetch(`https://api.fxtwitter.com/2/conversation/${encodeURIComponent(r.tweetId)}?cursor=${encodeURIComponent(m)}`,{headers:{Accept:"application/json"}});if(c.ok){const d=await c.json(),u=ct(d.replies,n),h=new Set(l.map(v=>v.id));for(const v of u)h.has(v.id)||(l.push(v),h.add(v.id))}}catch{}return l=l.sort((c,d)=>d.likes-c.likes||d.text.length-c.text.length).slice(0,48),{id:String(a.id),url:a.url||r.canonicalUrl,text:ke(a.text||"").replace(/\s+/g," ").trim(),authorName:a.author?.name||n||"X User",handle:n||"x",avatarUrl:a.author?.avatar_url||"",views:typeof a.views=="number"&&Number.isFinite(a.views)?a.views:null,likes:Number(a.likes)||0,reposts:Number(a.reposts??a.retweets)||0,replies:Number(a.replies)||l.length,bookmarks:Number(a.bookmarks)||0,comments:l}}}}catch{}const e=r.screenName||"i";try{const o=await fetch(`https://api.fxtwitter.com/${encodeURIComponent(e)}/status/${encodeURIComponent(r.tweetId)}`,{headers:{Accept:"application/json"}});if(o.ok){const a=(await o.json()).tweet;if(a&&a.id)return{id:String(a.id),url:a.url||r.canonicalUrl,text:ke(a.text||"").replace(/\s+/g," ").trim(),authorName:a.author?.name||a.author?.screen_name||"X User",handle:a.author?.screen_name||e,avatarUrl:a.author?.avatar_url||"",views:typeof a.views=="number"&&Number.isFinite(a.views)?a.views:null,likes:Number(a.likes)||0,reposts:Number(a.retweets??a.reposts)||0,replies:Number(a.replies)||0,bookmarks:Number(a.bookmarks)||0,comments:[]}}}catch{}const s=await fetch(`https://api.vxtwitter.com/${encodeURIComponent(e)}/status/${encodeURIComponent(r.tweetId)}`,{headers:{Accept:"application/json"}});if(s.ok){const o=await s.json();if(o&&o.tweetID)return{id:String(o.tweetID),url:o.tweetURL||r.canonicalUrl,text:ke(o.text||"").replace(/\s+/g," ").trim(),authorName:o.user_name||o.user_screen_name||"X User",handle:o.user_screen_name||e,avatarUrl:o.user_profile_image_url||"",views:null,likes:Number(o.likes)||0,reposts:Number(o.retweets)||0,replies:Number(o.replies)||0,bookmarks:0,comments:[]}}throw new Error("Could not load this X post (it may be private, deleted, or rate-limited).")}const wt=[{id:"demo-1",authorName:"Starlight",handle:"star_wanderer",avatarUrl:"",text:"Merry Christmas! May every quiet wish turn into starlight ✨",likes:128,createdTimestamp:0},{id:"demo-2",authorName:"Luna",handle:"luna_dev",avatarUrl:"",text:"Every like, repost & reply becomes glowing stardust on this tree",likes:94,createdTimestamp:0},{id:"demo-3",authorName:"Aurora",handle:"aurora_sky",avatarUrl:"",text:"Wishing calm winter nights to everyone spinning this tree ❄️",likes:76,createdTimestamp:0},{id:"demo-4",authorName:"Nova",handle:"nova_pixel",avatarUrl:"",text:"This 3D particle Christmas tree is pure holiday magic on X!",likes:62,createdTimestamp:0},{id:"demo-5",authorName:"Winter Note",handle:"winter_letter",avatarUrl:"",text:"Let our replies light up the northern aurora together ～",likes:51,createdTimestamp:0},{id:"demo-6",authorName:"Kira",handle:"kira_spark",avatarUrl:"",text:"Here is to shining even brighter in the new year ✦",likes:43,createdTimestamp:0}],yt="star_tree_theme_v1",Ke="star_tree_views_v1",kr="https://captsteven.github.io/star-christmas-tree/",ut="https://x.com/derbederdusler/status/1770888775830262034",He=new URLSearchParams(window.location.search),Re=He.get("views"),Rr=He.get("style"),xt=He.get("bvid"),Ir=He.get("instant")==="1",Ie=Ar(window.location),Br=(()=>{if(Re!==null&&!Number.isNaN(Number(Re)))return Math.max(0,Math.floor(Number(Re)));const t=localStorage.getItem(Ke);return t!==null&&!Number.isNaN(Number(t))?Math.max(0,Math.floor(Number(t))):48e3})();let Z=Sr(Rr??localStorage.getItem(yt)),B=xt?"video":"x",_=Br,F={views:48e3,likes:2600,reposts:420,replies:96},J=B==="x"?ft(F):pt(_),x=null,C=null,we=[...wt],G=!0,be=!0,Q=!1,Be=null,fe=!1,Ze=!1;const Pt=document.getElementById("stage"),Lr=document.getElementById("comment-layer"),N=document.getElementById("comment-detail"),_r=document.getElementById("detail-author"),Nr=document.getElementById("detail-likes"),Vr=document.getElementById("detail-text"),Fr=document.getElementById("btn-close-detail"),zr=document.getElementById("theme-tag"),Ee=document.getElementById("meta-text"),Ge=document.getElementById("theme-swatches"),Hr=document.getElementById("dock-views"),Ur=document.getElementById("dock-stage"),Ct=document.getElementById("btn-traffic"),Le=document.getElementById("btn-comments"),ye=document.getElementById("btn-live"),_e=document.getElementById("btn-rotate"),$r=document.getElementById("btn-replay"),Or=document.getElementById("btn-hide-ui"),Mt=document.getElementById("btn-restore-ui"),Dr=document.getElementById("btn-close-panel"),St=document.getElementById("traffic-panel"),Te=document.getElementById("bound-source-label"),We=document.getElementById("views-input"),je=document.getElementById("views-slider"),Ne=document.getElementById("preset-row"),Gr=document.getElementById("source-form"),ue=document.getElementById("source-input"),ze=document.getElementById("btn-source-sync"),y=document.getElementById("source-status"),Wr=document.getElementById("wish-form"),dt=document.getElementById("wish-input"),jr=document.getElementById("btn-copy-link"),Xr=document.getElementById("btn-share-x"),qr=document.getElementById("btn-demo-x"),Je=document.getElementById("gesture-hint"),Xe=document.getElementById("arrival-overlay"),Yr=document.getElementById("arrival-caption"),ht=Array.from(Xe.querySelectorAll(".arrival-cell")),Kr=[document.getElementById("arr-label-0"),document.getElementById("arr-label-1"),document.getElementById("arr-label-2"),document.getElementById("arr-label-3")],Zr=[document.getElementById("arr-stars"),document.getElementById("arr-bubbles"),document.getElementById("arr-dust"),document.getElementById("arr-aurora")],Jr=[document.getElementById("arr-bar-0"),document.getElementById("arr-bar-1"),document.getElementById("arr-bar-2"),document.getElementById("arr-bar-3")],Qr=Array.from(St.querySelectorAll(".tier-chip")),eo=[document.getElementById("tier-label-0"),document.getElementById("tier-label-1"),document.getElementById("tier-label-2"),document.getElementById("tier-label-3")],to=[document.getElementById("tier-val-0"),document.getElementById("tier-val-1"),document.getElementById("tier-val-2"),document.getElementById("tier-val-3")],ro=[document.getElementById("tier-prog-0"),document.getElementById("tier-prog-1"),document.getElementById("tier-prog-2"),document.getElementById("tier-prog-3")],oe=new Mr(Pt,Z,J),ce=new Map;function oo(t){_r.textContent=`${t.authorName} · @${t.handle}`,Nr.textContent=t.likes>0?`♥ ${z(t.likes)}`:"✧ Starlight Wish",Vr.textContent=t.text,N.hidden=!1,fe&&se(!1)}function so(t){if(!G||Ze||fe){for(const e of ce.values())e.style.opacity="0",e.style.pointerEvents="none";return}const r=new Set;for(const e of t){const s=e.comment.id;r.add(s);let o=ce.get(s);if(!o){o=document.createElement("button"),o.type="button",o.className="comment-whisper";const c=document.createElement("span");c.className="whisper-star",c.textContent="✧";const d=document.createElement("span");d.className="whisper-text",d.textContent=e.comment.text;const u=document.createElement("span");u.className="whisper-handle",u.textContent=`@${e.comment.handle}`,o.append(c,d,u);const h=e.comment;o.addEventListener("click",v=>{v.stopPropagation(),oo(h)}),Lr.appendChild(o),ce.set(s,o)}const i=window.innerWidth,a=Math.min(224,o.offsetWidth||210),l=e.x>i*.64?e.x-a-12:e.x+12,m=Math.max(14,Math.min(i-a-14,l));o.style.transform=`translate3d(${m.toFixed(1)}px, ${(e.y-14).toFixed(1)}px, 0) scale(${e.scale.toFixed(3)})`,o.style.opacity=e.opacity.toFixed(3),o.style.zIndex=String(e.zIndex),o.style.pointerEvents=e.opacity>.25?"auto":"none"}for(const[e,s]of ce.entries())r.has(e)||(s.style.opacity="0",s.style.pointerEvents="none")}function de(t){we=t;for(const r of ce.values())r.remove();ce.clear(),oe.setComments(we)}oe.setCommentProjectionCallback(so);function At(t){document.documentElement.style.setProperty("--accent",t.accent),zr.textContent=t.name}function ao(){Ge.innerHTML="";for(const t of he){const r=document.createElement("button");r.type="button",r.className="swatch-btn",r.dataset.themeId=t.id,r.dataset.name=t.name,r.setAttribute("role","radio"),r.setAttribute("aria-label",`${t.name} theme`),r.setAttribute("aria-checked",String(t.id===Z.id)),r.style.background=`linear-gradient(135deg, ${t.swatch[0]}, ${t.swatch[1]})`,r.style.setProperty("--swatch-glow",t.accent),t.id===Z.id&&r.classList.add("is-active"),r.addEventListener("click",()=>Et(t)),Ge.appendChild(r)}}function Et(t){Z=t,localStorage.setItem(yt,t.id),oe.setTheme(t),At(t);for(const r of Array.from(Ge.querySelectorAll(".swatch-btn"))){const e=r.dataset.themeId===t.id;r.classList.toggle("is-active",e),r.setAttribute("aria-checked",String(e))}}function Qe(){if(Ne.innerHTML="",B==="x")for(const t of er){const r=document.createElement("button");r.type="button",r.className="preset-chip",r.dataset.views=String(t.metrics.views),r.textContent=`${t.label} ${z(t.metrics.views)}`,r.addEventListener("click",()=>{re(),x=null,C=null,ee({...t.metrics}),we.length===0&&de([...wt]),L()}),Ne.appendChild(r)}else for(const t of Qt){const r=document.createElement("button");r.type="button",r.className="preset-chip",r.dataset.views=String(t.views),r.textContent=`${t.label} ${z(t.views)}`,r.addEventListener("click",()=>{re(),C=null,te(t.views),L()}),Ne.appendChild(r)}}function L(){if(x){const t=x.comments.length>0?` · ${x.comments.length} orbiting ${x.comments.length===1?"reply":"replies"}`:"";Ee.textContent=`X @${x.handle} · ${z(J.views)} views${t}`;const r=x.text?`"${x.text.slice(0,42)}${x.text.length>42?"…":""}"`:x.url;Te.textContent=`Synced @${x.handle}: ${r}`}else if(C){const t=Q?" · Live":"";Ee.textContent=`${C.title}${t}`,Te.textContent=`Linked: ${C.title}${C.author?` · ${C.author}`:""}`}else Q?(Ee.textContent=`Live engagement stream · ${me(J.views)} views`,Te.textContent="Simulating live engagement flowing into all 4 particle layers"):(Ee.textContent="Append any X post URL · Turn engagement & replies into starlight",Te.textContent="Append any X link to the URL, or paste a post below")}function et(t,r={}){J=t,oe.setBreakdown(t),Hr.textContent=me(t.views),Ur.textContent=t.stageLabel;const e=[t.starsProgress,t.bubblesProgress,t.stardustProgress,t.auroraProgress];for(let s=0;s<4;s++)eo[s].textContent=t.metricLabels[s],to[s].textContent=z(t.metricValues[s]),ro[s].style.width=`${Math.round(e[s]*100)}%`,Qr[s].classList.toggle("is-lit",t.metricValues[s]>0);r.syncInput!==!1&&(We.value=String(t.views)),r.syncSlider!==!1&&(je.value=String(tr(t.views)));for(const s of Array.from(Ne.querySelectorAll(".preset-chip"))){const o=Number(s.dataset.views);s.classList.toggle("is-active",Math.abs(o-t.views)<=20)}Q&&L()}function ee(t,r={}){const e=B!=="x";B="x",F={...t},_=t.views,localStorage.setItem(Ke,String(_)),e&&Qe(),et(ft(t),r)}function te(t,r={}){const e=B!=="video";B="video",_=Math.max(0,Math.floor(t)),localStorage.setItem(Ke,String(_)),e&&Qe(),et(pt(_),r)}function se(t){fe=t,St.hidden=!t,Ct.setAttribute("aria-expanded",String(t)),t&&(N.hidden=!0,Je.classList.add("is-faded"))}function tt(t){Ze=t,document.body.classList.toggle("is-pure",t),Mt.hidden=!t,t&&(se(!1),N.hidden=!0)}function re(){Q&&(Q=!1,Be!==null&&(window.clearInterval(Be),Be=null),document.body.classList.remove("is-live"),ye.classList.remove("is-active"),ye.setAttribute("aria-pressed","false"),L())}function io(){if(Q){re();return}B==="x"?F.views>=4e4&&ee({views:260,likes:14,reposts:3,replies:2}):_>=96e3&&te(1200),Q=!0,document.body.classList.add("is-live"),ye.classList.add("is-active"),ye.setAttribute("aria-pressed","true"),L(),Be=window.setInterval(()=>{if(B==="x"){const t=F.views+Math.floor(220+Math.random()*520),r=F.likes+Math.floor(12+Math.random()*34),e=F.reposts+Math.floor(2+Math.random()*7),s=F.replies+(Math.random()<.65?Math.floor(1+Math.random()*3):0);ee({views:t,likes:r,reposts:e,replies:s})}else{const t=_<1e4?Math.floor(140+Math.random()*260):_<7e4?Math.floor(450+Math.random()*820):Math.floor(160+Math.random()*360);te(_+t)}},160)}function rt(){se(!1),N.hidden=!0,document.body.classList.add("is-arriving"),Xe.classList.add("is-visible");const t=J,r=t.mode==="x"?["Views","Likes","Reposts","Replies"]:["Stars","Bubbles","Stardust","Aurora"];for(let e=0;e<4;e++)Kr[e].textContent=r[e];Yr.textContent=x?`@${x.handle} · Gathering X starlight`:C?`${C.title}`:"",oe.playArrival((e,s)=>{const o=1-Math.pow(1-e,2.2),i=[t.starsProgress,t.bubblesProgress,t.stardustProgress,t.auroraProgress];for(let a=0;a<4;a++){const n=Math.floor(t.metricValues[a]*o);Zr[a].textContent=me(n),Jr[a].style.width=`${Math.round(i[a]*o*100)}%`,ht[a].classList.toggle("is-lit",n>0||a===0),ht[a].classList.toggle("is-active",a===t.activeTier)}s&&window.setTimeout(()=>{Xe.classList.remove("is-visible"),document.body.classList.remove("is-arriving")},420)})}function Tt(){const t=window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1"?kr:`${window.location.origin}${window.location.pathname}`,r=t.endsWith("/")?t:`${t.replace(/index\.html$/,"")}`,e=new URLSearchParams;return x?e.set("x",x.url):C?e.set("bvid",C.bvid):e.set("views",String(J.views)),Z.id!==he[0].id&&e.set("style",Z.id),`${r}?${e.toString()}`}async function ot(t,r=!1){y.className="bili-status",y.textContent="Fetching X post metrics and replies…",ze.disabled=!0;try{const e=await Tr(t);re(),x=e,C=null;const s=e.views??0;ee({views:s,likes:e.likes,reposts:e.reposts,replies:e.replies,viewsEstimated:e.views===null}),e.comments.length>0?de(e.comments):e.text?de([{id:e.id,authorName:e.authorName,handle:e.handle,avatarUrl:e.avatarUrl,text:e.text,likes:e.likes,createdTimestamp:0}]):de([]),ue.value=e.url,L();try{const i=new URL(window.location.href);i.searchParams.set("x",e.url),i.searchParams.delete("bvid"),i.hash="",window.history.replaceState(null,"",i.toString())}catch{}const o=e.views!==null?`${z(e.views)} views`:"classic post";y.className="bili-status is-ok",y.textContent=`Synced @${e.handle} · ${o} · ${z(e.likes)} likes · ${z(e.reposts)} reposts · ${e.comments.length} replies orbiting`,r&&rt()}catch(e){y.className="bili-status is-error",y.textContent=e instanceof Error?e.message:"Failed to load this X post."}finally{ze.disabled=!1}}async function kt(t){y.className="bili-status",y.textContent="Fetching video stats…",ze.disabled=!0;try{const r=await nr(t);re(),C=r,x=null,te(r.views),L(),y.className="bili-status is-ok",y.textContent=`Synced ${r.bvid} · ${me(r.views)} views (${z(r.likes)} likes)`}catch(r){y.className="bili-status is-error",y.textContent=r instanceof Error?r.message:"Sync failed. Please try again."}finally{ze.disabled=!1}}async function no(t,r=!1){const e=t.trim();if(e){if(gt(e)){await kt(e);return}if(le(e)){await ot(e,r);return}y.className="bili-status is-error",y.textContent="Paste a valid X post URL (e.g. https://x.com/user/status/123456)."}}Ct.addEventListener("click",()=>se(!fe));Dr.addEventListener("click",()=>se(!1));Fr.addEventListener("click",()=>{N.hidden=!0});Le.addEventListener("click",()=>{G=!G,oe.setCommentsVisible(G),Le.classList.toggle("is-active",G),Le.setAttribute("aria-pressed",String(G)),G||(N.hidden=!0)});_e.addEventListener("click",()=>{be=!be,oe.setAutoRotate(be),_e.classList.toggle("is-active",be),_e.setAttribute("aria-pressed",String(be))});ye.addEventListener("click",io);$r.addEventListener("click",()=>rt());Or.addEventListener("click",()=>tt(!0));Mt.addEventListener("click",()=>tt(!1));je.addEventListener("input",()=>{re(),x=null,C=null;const t=rr(Number(je.value));B==="x"?ee({views:t,likes:Math.round(t*.055),reposts:Math.round(t*.009),replies:Math.round(t*.0022)},{syncSlider:!1}):te(t,{syncSlider:!1}),L()});We.addEventListener("input",()=>{const t=Number(We.value);!Number.isNaN(t)&&t>=0&&(re(),x=null,C=null,B==="x"?ee({views:t,likes:Math.round(t*.055),reposts:Math.round(t*.009),replies:Math.round(t*.0022)},{syncInput:!1}):te(t,{syncInput:!1}),L())});Gr.addEventListener("submit",t=>{t.preventDefault(),no(ue.value,!1)});Wr.addEventListener("submit",t=>{t.preventDefault();const r=dt.value.trim();if(!r)return;const e={id:`wish_${Date.now()}`,authorName:"Your Wish",handle:"you",avatarUrl:"",text:r,likes:1,createdTimestamp:Math.floor(Date.now()/1e3)};de([e,...we].slice(0,48)),B==="x"&&ee({...F,replies:F.replies+1}),G||Le.click(),dt.value="",y.className="bili-status is-ok",y.textContent=`"${r.slice(0,26)}" is now orbiting the tree as starlight ✧`});jr.addEventListener("click",async()=>{const t=Tt();try{await navigator.clipboard.writeText(t),y.className="bili-status is-ok",y.textContent=`Link copied: ${t}`}catch{y.className="bili-status is-ok",y.textContent=t}});Xr.addEventListener("click",()=>{const t=Tt(),r=x?`Turned @${x.handle}'s X post (views, likes, reposts & replies) into a 3D glowing particle Christmas tree ✦🎄`:"Built a 3D particle Christmas tree powered by X engagement — append any X post URL to turn views, likes, reposts & replies into starlight ✦🎄",e=`https://x.com/intent/tweet?text=${encodeURIComponent(r)}&url=${encodeURIComponent(t)}`;window.open(e,"_blank","noopener,noreferrer")});qr.addEventListener("click",()=>{ue.value=ut,ot(ut,!1)});Pt.addEventListener("pointerdown",()=>{Je.classList.add("is-faded"),fe&&se(!1),N.hidden||(N.hidden=!0)});window.addEventListener("keydown",t=>{const r=t.target?.tagName;r==="INPUT"||r==="TEXTAREA"||(t.key==="h"||t.key==="H"?tt(!Ze):t.key===" "?(t.preventDefault(),_e.click()):t.key==="Escape"?(fe&&se(!1),N.hidden||(N.hidden=!0)):t.key>="1"&&t.key<=String(he.length)&&Et(he[Number(t.key)-1]))});window.setTimeout(()=>{Je.classList.add("is-faded")},10500);At(Z);ao();Qe();et(J);de(we);L();const Ve=qe(),mt=t=>{const r=Math.max(0,Number(t?.safeArea?.bottom)||0),e=Math.max(0,Number(t?.safeArea?.top)||0);document.documentElement.style.setProperty("--safe-bottom",`${r}px`),document.documentElement.style.setProperty("--safe-top",`${e}px`)};if(Ve){try{Ve.getContainerState?.().then(mt).catch(()=>{})}catch{}try{Ve.onContainerChange?.(mt)}catch{}}async function lo(){if(Ie){ue.value=Ie.canonicalUrl,await ot(Ie.canonicalUrl,!1);return}const t=xt||or;if(t){ue.value=t,await kt(t);return}if(Ve&&Re===null){const r=await ar();r&&r.views>0&&(C=r,ue.value=r.bvid,te(r.views),L(),y.className="bili-status is-ok",y.textContent=`Auto-synced video · ${me(r.views)} views`)}}const co=Ie?2200:900,uo=Promise.race([lo(),new Promise(t=>window.setTimeout(t,co))]);uo.finally(()=>{Ir||rt()});
