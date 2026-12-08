import { TreeScene } from './scene/TreeScene';
import { getThemeById, TREE_THEMES, TreeTheme } from './themes';
import {
  computeLayerBreakdown,
  DEFAULT_BOUND_BVID,
  fetchAuthorVideoFromToySdk,
  fetchBilibiliVideoStats,
  formatCompactViews,
  formatNumber,
  getToySdk,
  sliderToViews,
  TRAFFIC_PRESETS,
  VideoStatsResult,
  viewsToSlider,
} from './traffic';

const STORAGE_KEY_THEME = 'star_tree_theme_v1';
const STORAGE_KEY_VIEWS = 'star_tree_views_v1';

// Read optional URL params (?views=97002&style=frost-crystal&bvid=BV...)
const params = new URLSearchParams(window.location.search);
const paramViews = params.get('views');
const paramStyle = params.get('style');
const paramBvid = params.get('bvid');
const skipArrival = params.get('instant') === '1';

const initialViews = (() => {
  if (paramViews !== null && !Number.isNaN(Number(paramViews))) {
    return Math.max(0, Math.floor(Number(paramViews)));
  }
  const saved = localStorage.getItem(STORAGE_KEY_VIEWS);
  if (saved !== null && !Number.isNaN(Number(saved))) {
    return Math.max(0, Math.floor(Number(saved)));
  }
  return 97_002;
})();

let currentTheme: TreeTheme = getThemeById(paramStyle ?? localStorage.getItem(STORAGE_KEY_THEME));
let currentViews = initialViews;
let boundVideo: VideoStatsResult | null = null;
let autoRotate = true;
let liveStreamActive = false;
let liveIntervalId: number | null = null;
let panelOpen = false;
let pureMode = false;

// DOM refs
const stageEl = document.getElementById('stage')!;
const themeTagEl = document.getElementById('theme-tag')!;
const metaTextEl = document.getElementById('meta-text')!;
const swatchesEl = document.getElementById('theme-swatches')!;
const dockViewsEl = document.getElementById('dock-views')!;
const dockStageEl = document.getElementById('dock-stage')!;
const btnTraffic = document.getElementById('btn-traffic') as HTMLButtonElement;
const btnLive = document.getElementById('btn-live') as HTMLButtonElement;
const btnRotate = document.getElementById('btn-rotate') as HTMLButtonElement;
const btnReplay = document.getElementById('btn-replay') as HTMLButtonElement;
const btnHideUi = document.getElementById('btn-hide-ui') as HTMLButtonElement;
const btnRestoreUi = document.getElementById('btn-restore-ui') as HTMLButtonElement;
const btnClosePanel = document.getElementById('btn-close-panel') as HTMLButtonElement;
const trafficPanel = document.getElementById('traffic-panel')!;
const boundVideoLabel = document.getElementById('bound-video-label')!;
const viewsInput = document.getElementById('views-input') as HTMLInputElement;
const viewsSlider = document.getElementById('views-slider') as HTMLInputElement;
const presetRow = document.getElementById('preset-row')!;
const biliForm = document.getElementById('bili-form') as HTMLFormElement;
const biliInput = document.getElementById('bili-input') as HTMLInputElement;
const btnBiliSync = document.getElementById('btn-bili-sync') as HTMLButtonElement;
const biliStatus = document.getElementById('bili-status')!;
const gestureHint = document.getElementById('gesture-hint')!;

// Arrival overlay elements
const arrivalOverlay = document.getElementById('arrival-overlay')!;
const arrivalCells = Array.from(arrivalOverlay.querySelectorAll<HTMLElement>('.arrival-cell'));
const arrNums = [
  document.getElementById('arr-stars')!,
  document.getElementById('arr-bubbles')!,
  document.getElementById('arr-dust')!,
  document.getElementById('arr-aurora')!,
];
const arrBars = [
  document.getElementById('arr-bar-0')!,
  document.getElementById('arr-bar-1')!,
  document.getElementById('arr-bar-2')!,
  document.getElementById('arr-bar-3')!,
];

// Panel tier elements
const tierChips = Array.from(trafficPanel.querySelectorAll<HTMLElement>('.tier-chip'));
const tierVals = [
  document.getElementById('tier-val-0')!,
  document.getElementById('tier-val-1')!,
  document.getElementById('tier-val-2')!,
  document.getElementById('tier-val-3')!,
];
const tierProgs = [
  document.getElementById('tier-prog-0')!,
  document.getElementById('tier-prog-1')!,
  document.getElementById('tier-prog-2')!,
  document.getElementById('tier-prog-3')!,
];

// Create 3D scene
const initialBreakdown = computeLayerBreakdown(currentViews);
const treeScene = new TreeScene(stageEl, currentTheme, initialBreakdown);

function applyThemeAccent(theme: TreeTheme): void {
  document.documentElement.style.setProperty('--accent', theme.accent);
  themeTagEl.textContent = theme.name;
}

function renderSwatches(): void {
  swatchesEl.innerHTML = '';
  for (const theme of TREE_THEMES) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'swatch-btn';
    btn.dataset.themeId = theme.id;
    btn.dataset.name = theme.name;
    btn.setAttribute('role', 'radio');
    btn.setAttribute('aria-label', `${theme.name}风格`);
    btn.setAttribute('aria-checked', String(theme.id === currentTheme.id));
    btn.style.background = `linear-gradient(135deg, ${theme.swatch[0]}, ${theme.swatch[1]})`;
    btn.style.setProperty('--swatch-glow', theme.accent);
    if (theme.id === currentTheme.id) {
      btn.classList.add('is-active');
    }
    btn.addEventListener('click', () => selectTheme(theme));
    swatchesEl.appendChild(btn);
  }
}

function selectTheme(theme: TreeTheme): void {
  currentTheme = theme;
  localStorage.setItem(STORAGE_KEY_THEME, theme.id);
  treeScene.setTheme(theme);
  applyThemeAccent(theme);

  for (const el of Array.from(swatchesEl.querySelectorAll<HTMLButtonElement>('.swatch-btn'))) {
    const active = el.dataset.themeId === theme.id;
    el.classList.toggle('is-active', active);
    el.setAttribute('aria-checked', String(active));
  }
}

function renderPresets(): void {
  presetRow.innerHTML = '';
  for (const preset of TRAFFIC_PRESETS) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'preset-chip';
    btn.dataset.views = String(preset.views);
    btn.textContent = `${preset.label} ${formatCompactViews(preset.views)}`;
    btn.addEventListener('click', () => {
      stopLiveStream();
      boundVideo = null;
      updateMetaSubtitle();
      setViews(preset.views);
    });
    presetRow.appendChild(btn);
  }
}

function updateMetaSubtitle(): void {
  if (boundVideo) {
    const suffix = liveStreamActive ? ' · 实时增长中' : '';
    metaTextEl.textContent = `${boundVideo.title}${suffix}`;
    boundVideoLabel.textContent = `已绑定：${boundVideo.title}${boundVideo.author ? ` · UP ${boundVideo.author}` : ''}`;
  } else if (liveStreamActive) {
    metaTextEl.textContent = `实时流量涌入中 · ${formatNumber(currentViews)} 播放`;
    boundVideoLabel.textContent = '正在模拟视频播放量实时增长，星叶持续绽放';
  } else {
    metaTextEl.textContent = `视频每播放一次 · 点亮一片星叶`;
    boundVideoLabel.textContent = '拖动滑块体验不同播放量，或绑定 B 站 BV 号';
  }
}

function setViews(views: number, options: { syncInput?: boolean; syncSlider?: boolean } = {}): void {
  currentViews = Math.max(0, Math.floor(views));
  localStorage.setItem(STORAGE_KEY_VIEWS, String(currentViews));

  const bd = computeLayerBreakdown(currentViews);
  treeScene.setBreakdown(bd);

  // Update dock display
  dockViewsEl.textContent = formatNumber(currentViews);
  dockStageEl.textContent = bd.stageLabel;

  // Update 4-tier breakdown chips
  const counts = [bd.stars, bd.bubbles, bd.stardust, bd.aurora];
  const progs = [bd.starsProgress, bd.bubblesProgress, bd.stardustProgress, bd.auroraProgress];
  for (let i = 0; i < 4; i++) {
    tierVals[i].textContent = formatNumber(counts[i]);
    tierProgs[i].style.width = `${Math.round(progs[i] * 100)}%`;
    tierChips[i].classList.toggle('is-lit', counts[i] > 0);
  }

  if (options.syncInput !== false) {
    viewsInput.value = String(currentViews);
  }
  if (options.syncSlider !== false) {
    viewsSlider.value = String(viewsToSlider(currentViews));
  }

  // Highlight closest preset if matched
  for (const el of Array.from(presetRow.querySelectorAll<HTMLButtonElement>('.preset-chip'))) {
    const pViews = Number(el.dataset.views);
    el.classList.toggle('is-active', Math.abs(pViews - currentViews) <= 20);
  }

  if (liveStreamActive) {
    updateMetaSubtitle();
  }
}

function setPanelOpen(open: boolean): void {
  panelOpen = open;
  trafficPanel.hidden = !open;
  btnTraffic.setAttribute('aria-expanded', String(open));
  if (open) {
    gestureHint.classList.add('is-faded');
  }
}

function setPureMode(enabled: boolean): void {
  pureMode = enabled;
  document.body.classList.toggle('is-pure', enabled);
  btnRestoreUi.hidden = !enabled;
  if (enabled) {
    setPanelOpen(false);
  }
}

function stopLiveStream(): void {
  if (!liveStreamActive) return;
  liveStreamActive = false;
  if (liveIntervalId !== null) {
    window.clearInterval(liveIntervalId);
    liveIntervalId = null;
  }
  document.body.classList.remove('is-live');
  btnLive.classList.remove('is-active');
  btnLive.setAttribute('aria-pressed', 'false');
  updateMetaSubtitle();
}

function toggleLiveStream(): void {
  if (liveStreamActive) {
    stopLiveStream();
    return;
  }
  // If already maxed near 100k+, start fresh from a lively early growth point so user immediately sees the tree bloom!
  if (currentViews >= 96_000) {
    setViews(1_200);
  }

  liveStreamActive = true;
  document.body.classList.add('is-live');
  btnLive.classList.add('is-active');
  btnLive.setAttribute('aria-pressed', 'true');
  updateMetaSubtitle();

  liveIntervalId = window.setInterval(() => {
    // Organic viral curve: faster surge in mid-tier, gentle steady trickle near peak
    let step = 0;
    if (currentViews < 10_000) {
      step = Math.floor(140 + Math.random() * 260);
    } else if (currentViews < 30_000) {
      step = Math.floor(320 + Math.random() * 520);
    } else if (currentViews < 70_000) {
      step = Math.floor(550 + Math.random() * 900);
    } else if (currentViews < 105_000) {
      step = Math.floor(420 + Math.random() * 680);
    } else {
      step = Math.floor(40 + Math.random() * 90);
    }
    setViews(currentViews + step);
  }, 160);
}

function runArrivalSequence(): void {
  setPanelOpen(false);
  document.body.classList.add('is-arriving');
  arrivalOverlay.classList.add('is-visible');

  const finalBd = computeLayerBreakdown(currentViews);

  treeScene.playArrival((rawProgress, done) => {
    // Ease the rolling arrival count so numbers cascade briskly and settle gracefully
    const eased = 1 - Math.pow(1 - rawProgress, 2.2);
    const rollingViews = Math.floor(finalBd.views * eased);
    const curBd = computeLayerBreakdown(rollingViews);

    const counts = [curBd.stars, curBd.bubbles, curBd.stardust, curBd.aurora];
    const progs = [
      curBd.starsProgress,
      curBd.bubblesProgress,
      curBd.stardustProgress,
      curBd.auroraProgress,
    ];

    for (let i = 0; i < 4; i++) {
      arrNums[i].textContent = formatNumber(counts[i]);
      arrBars[i].style.width = `${Math.round(progs[i] * 100)}%`;
      arrivalCells[i].classList.toggle('is-lit', counts[i] > 0 || i === 0);
      arrivalCells[i].classList.toggle('is-active', i === curBd.activeTier);
    }

    if (done) {
      window.setTimeout(() => {
        arrivalOverlay.classList.remove('is-visible');
        document.body.classList.remove('is-arriving');
      }, 420);
    }
  });
}

async function syncBilibiliVideo(rawInput: string): Promise<void> {
  biliStatus.className = 'bili-status';
  biliStatus.textContent = '正在读取视频播放量…';
  btnBiliSync.disabled = true;

  try {
    const stats = await fetchBilibiliVideoStats(rawInput);
    stopLiveStream();
    boundVideo = stats;
    updateMetaSubtitle();
    setViews(stats.views);
    biliStatus.className = 'bili-status is-ok';
    biliStatus.textContent = `已同步 ${stats.bvid} · ${formatNumber(stats.views)} 播放（赞 ${formatCompactViews(stats.likes)}）`;
  } catch (err) {
    biliStatus.className = 'bili-status is-error';
    biliStatus.textContent = err instanceof Error ? err.message : '同步失败，请稍后重试';
  } finally {
    btnBiliSync.disabled = false;
  }
}

// Wire UI events
btnTraffic.addEventListener('click', () => setPanelOpen(!panelOpen));
btnClosePanel.addEventListener('click', () => setPanelOpen(false));

btnRotate.addEventListener('click', () => {
  autoRotate = !autoRotate;
  treeScene.setAutoRotate(autoRotate);
  btnRotate.classList.toggle('is-active', autoRotate);
  btnRotate.setAttribute('aria-pressed', String(autoRotate));
});

btnLive.addEventListener('click', toggleLiveStream);

btnReplay.addEventListener('click', () => {
  runArrivalSequence();
});

btnHideUi.addEventListener('click', () => setPureMode(true));
btnRestoreUi.addEventListener('click', () => setPureMode(false));

viewsSlider.addEventListener('input', () => {
  stopLiveStream();
  boundVideo = null;
  updateMetaSubtitle();
  setViews(sliderToViews(Number(viewsSlider.value)), { syncSlider: false });
});

viewsInput.addEventListener('input', () => {
  const num = Number(viewsInput.value);
  if (!Number.isNaN(num) && num >= 0) {
    stopLiveStream();
    boundVideo = null;
    updateMetaSubtitle();
    setViews(num, { syncInput: false });
  }
});

biliForm.addEventListener('submit', (e) => {
  e.preventDefault();
  void syncBilibiliVideo(biliInput.value);
});

// Close traffic panel when clicking outside on canvas
stageEl.addEventListener('pointerdown', () => {
  gestureHint.classList.add('is-faded');
  if (panelOpen) {
    setPanelOpen(false);
  }
});

// Keyboard shortcuts: H toggles Pure View, Space toggles auto-rotate, 1-5 switch styles
window.addEventListener('keydown', (e) => {
  const tag = (e.target as HTMLElement | null)?.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA') return;

  if (e.key === 'h' || e.key === 'H') {
    setPureMode(!pureMode);
  } else if (e.key === ' ') {
    e.preventDefault();
    btnRotate.click();
  } else if (e.key === 'Escape' && panelOpen) {
    setPanelOpen(false);
  } else if (e.key >= '1' && e.key <= String(TREE_THEMES.length)) {
    selectTheme(TREE_THEMES[Number(e.key) - 1]);
  }
});

// Auto-fade gesture hint after a few seconds
window.setTimeout(() => {
  gestureHint.classList.add('is-faded');
}, 10500);

// Initialize UI state
applyThemeAccent(currentTheme);
renderSwatches();
renderPresets();
setViews(currentViews);
updateMetaSubtitle();

// Adapt bottom safe-area inside Bilibili App / mobile container when Toy SDK is present
const toySdk = getToySdk();
const applySafeArea = (state: { safeArea?: { bottom?: number; top?: number } } | null | undefined) => {
  const bottom = Math.max(0, Number(state?.safeArea?.bottom) || 0);
  const top = Math.max(0, Number(state?.safeArea?.top) || 0);
  document.documentElement.style.setProperty('--safe-bottom', `${bottom}px`);
  document.documentElement.style.setProperty('--safe-top', `${top}px`);
};

if (toySdk) {
  try {
    toySdk.getContainerState?.().then(applySafeArea).catch(() => undefined);
  } catch {
    // Non-fatal on web preview
  }
  try {
    toySdk.onContainerChange?.(applySafeArea);
  } catch {
    // onContainerChange is only supported inside Bilibili App container
  }
}

async function initTrafficBinding(): Promise<void> {
  const explicitBvid = paramBvid || DEFAULT_BOUND_BVID;
  if (explicitBvid) {
    biliInput.value = explicitBvid;
    await syncBilibiliVideo(explicitBvid);
    return;
  }

  // Inside Bilibili Toy runtime (and when ?views= wasn't manually forced), auto-bind author's real video stats
  if (toySdk && paramViews === null) {
    const autoStats = await fetchAuthorVideoFromToySdk();
    if (autoStats && autoStats.views > 0) {
      boundVideo = autoStats;
      biliInput.value = autoStats.bvid;
      updateMetaSubtitle();
      setViews(autoStats.views);
      biliStatus.className = 'bili-status is-ok';
      biliStatus.textContent = `已自动联动 UP 主视频 · ${formatNumber(autoStats.views)} 播放`;
    }
  }
}

// Race SDK auto-lookup with a crisp 900ms budget so initial star-rain arrival never stalls
const arrivalGuard = Promise.race([
  initTrafficBinding(),
  new Promise<void>((resolve) => window.setTimeout(resolve, 900)),
]);

void arrivalGuard.finally(() => {
  if (!skipArrival) {
    runArrivalSequence();
  }
});
