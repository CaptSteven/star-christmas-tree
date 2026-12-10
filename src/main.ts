import { ProjectedComment, TreeScene } from './scene/TreeScene';
import { getThemeById, TREE_THEMES, TreeTheme } from './themes';
import {
  computeLayerBreakdown,
  computeXLayerBreakdown,
  DEFAULT_BOUND_BVID,
  extractBvid,
  fetchAuthorVideoFromToySdk,
  fetchBilibiliVideoStats,
  formatCompactViews,
  formatNumber,
  getToySdk,
  LayerBreakdown,
  sliderToViews,
  TRAFFIC_PRESETS,
  TrafficMode,
  VideoStatsResult,
  viewsToSlider,
  X_DEMO_PRESETS,
  XMetricsInput,
} from './traffic';
import {
  DEMO_X_COMMENTS,
  extractXTargetFromLocation,
  fetchXPostData,
  parseXTarget,
  XCommentItem,
  XPostData,
} from './xApi';

const STORAGE_KEY_THEME = 'star_tree_theme_v1';
const STORAGE_KEY_VIEWS = 'star_tree_views_v1';
const PUBLIC_BASE_URL = 'https://captsteven.github.io/star-christmas-tree/';
// Real public X post with views + likes + reposts + rich replies for one-click preview
const SAMPLE_REAL_X_POST = 'https://x.com/derbederdusler/status/1770888775830262034';

// Read URL parameters & path-appended X URLs
const params = new URLSearchParams(window.location.search);
const paramViews = params.get('views');
const paramStyle = params.get('style');
const paramBvid = params.get('bvid');
const skipArrival = params.get('instant') === '1';
const initialXTarget = extractXTargetFromLocation(window.location);

const initialViews = (() => {
  if (paramViews !== null && !Number.isNaN(Number(paramViews))) {
    return Math.max(0, Math.floor(Number(paramViews)));
  }
  const saved = localStorage.getItem(STORAGE_KEY_VIEWS);
  if (saved !== null && !Number.isNaN(Number(saved))) {
    return Math.max(0, Math.floor(Number(saved)));
  }
  return 48_000;
})();

let currentTheme: TreeTheme = getThemeById(paramStyle ?? localStorage.getItem(STORAGE_KEY_THEME));
let currentMode: TrafficMode = paramBvid ? 'video' : 'x';
let currentViews = initialViews;
let currentXMetrics: XMetricsInput = {
  views: 48_000,
  likes: 2_600,
  reposts: 420,
  replies: 96,
};
let currentBreakdown: LayerBreakdown =
  currentMode === 'x'
    ? computeXLayerBreakdown(currentXMetrics)
    : computeLayerBreakdown(currentViews);

let boundXPost: XPostData | null = null;
let boundVideo: VideoStatsResult | null = null;
let activeComments: XCommentItem[] = [...DEMO_X_COMMENTS];
let showCommentWhispers = true;
let autoRotate = true;
let liveStreamActive = false;
let liveIntervalId: number | null = null;
let panelOpen = false;
let pureMode = false;

// DOM refs
const stageEl = document.getElementById('stage')!;
const commentLayerEl = document.getElementById('comment-layer')!;
const commentDetailEl = document.getElementById('comment-detail')!;
const detailAuthorEl = document.getElementById('detail-author')!;
const detailLikesEl = document.getElementById('detail-likes')!;
const detailTextEl = document.getElementById('detail-text')!;
const btnCloseDetail = document.getElementById('btn-close-detail') as HTMLButtonElement;

const themeTagEl = document.getElementById('theme-tag')!;
const metaTextEl = document.getElementById('meta-text')!;
const swatchesEl = document.getElementById('theme-swatches')!;
const dockViewsEl = document.getElementById('dock-views')!;
const dockStageEl = document.getElementById('dock-stage')!;
const btnTraffic = document.getElementById('btn-traffic') as HTMLButtonElement;
const btnComments = document.getElementById('btn-comments') as HTMLButtonElement;
const btnLive = document.getElementById('btn-live') as HTMLButtonElement;
const btnRotate = document.getElementById('btn-rotate') as HTMLButtonElement;
const btnReplay = document.getElementById('btn-replay') as HTMLButtonElement;
const btnHideUi = document.getElementById('btn-hide-ui') as HTMLButtonElement;
const btnRestoreUi = document.getElementById('btn-restore-ui') as HTMLButtonElement;
const btnClosePanel = document.getElementById('btn-close-panel') as HTMLButtonElement;
const trafficPanel = document.getElementById('traffic-panel')!;
const boundSourceLabel = document.getElementById('bound-source-label')!;
const viewsInput = document.getElementById('views-input') as HTMLInputElement;
const viewsSlider = document.getElementById('views-slider') as HTMLInputElement;
const presetRow = document.getElementById('preset-row')!;
const sourceForm = document.getElementById('source-form') as HTMLFormElement;
const sourceInput = document.getElementById('source-input') as HTMLInputElement;
const btnSourceSync = document.getElementById('btn-source-sync') as HTMLButtonElement;
const sourceStatus = document.getElementById('source-status')!;
const wishForm = document.getElementById('wish-form') as HTMLFormElement;
const wishInput = document.getElementById('wish-input') as HTMLInputElement;
const btnCopyLink = document.getElementById('btn-copy-link') as HTMLButtonElement;
const btnShareX = document.getElementById('btn-share-x') as HTMLButtonElement;
const btnDemoX = document.getElementById('btn-demo-x') as HTMLButtonElement;
const gestureHint = document.getElementById('gesture-hint')!;

// Arrival overlay elements
const arrivalOverlay = document.getElementById('arrival-overlay')!;
const arrivalCaptionEl = document.getElementById('arrival-caption')!;
const arrivalCells = Array.from(arrivalOverlay.querySelectorAll<HTMLElement>('.arrival-cell'));
const arrLabels = [
  document.getElementById('arr-label-0')!,
  document.getElementById('arr-label-1')!,
  document.getElementById('arr-label-2')!,
  document.getElementById('arr-label-3')!,
];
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
const tierLabels = [
  document.getElementById('tier-label-0')!,
  document.getElementById('tier-label-1')!,
  document.getElementById('tier-label-2')!,
  document.getElementById('tier-label-3')!,
];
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
const treeScene = new TreeScene(stageEl, currentTheme, currentBreakdown);

// Pool of lightweight DOM whisper buttons synced to 3D projected coordinates
const whisperNodes = new Map<string, HTMLButtonElement>();

function showCommentDetail(c: XCommentItem): void {
  detailAuthorEl.textContent = `${c.authorName} · @${c.handle}`;
  detailLikesEl.textContent = c.likes > 0 ? `♥ ${formatCompactViews(c.likes)}` : '✧ Starlight Wish';
  detailTextEl.textContent = c.text;
  commentDetailEl.hidden = false;
  if (panelOpen) {
    setPanelOpen(false);
  }
}

function renderProjectedComments(items: ProjectedComment[]): void {
  if (!showCommentWhispers || pureMode || panelOpen) {
    for (const node of whisperNodes.values()) {
      node.style.opacity = '0';
      node.style.pointerEvents = 'none';
    }
    return;
  }

  const activeIds = new Set<string>();
  for (const item of items) {
    const id = item.comment.id;
    activeIds.add(id);

    let btn = whisperNodes.get(id);
    if (!btn) {
      btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'comment-whisper';

      const star = document.createElement('span');
      star.className = 'whisper-star';
      star.textContent = '✧';

      const text = document.createElement('span');
      text.className = 'whisper-text';
      text.textContent = item.comment.text;

      const handle = document.createElement('span');
      handle.className = 'whisper-handle';
      handle.textContent = `@${item.comment.handle}`;

      btn.append(star, text, handle);
      const captured = item.comment;
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        showCommentDetail(captured);
      });
      commentLayerEl.appendChild(btn);
      whisperNodes.set(id, btn);
    }

    const vw = window.innerWidth;
    const estWidth = Math.min(224, btn.offsetWidth || 210);
    const placeLeft = item.x > vw * 0.64;
    const rawX = placeLeft ? item.x - estWidth - 12 : item.x + 12;
    const clampedX = Math.max(14, Math.min(vw - estWidth - 14, rawX));
    btn.style.transform = `translate3d(${clampedX.toFixed(1)}px, ${(item.y - 14).toFixed(1)}px, 0) scale(${item.scale.toFixed(3)})`;
    btn.style.opacity = item.opacity.toFixed(3);
    btn.style.zIndex = String(item.zIndex);
    btn.style.pointerEvents = item.opacity > 0.25 ? 'auto' : 'none';
  }

  for (const [id, node] of whisperNodes.entries()) {
    if (!activeIds.has(id)) {
      node.style.opacity = '0';
      node.style.pointerEvents = 'none';
    }
  }
}

function setActiveComments(comments: XCommentItem[]): void {
  activeComments = comments;
  // Clear old DOM whisper pool so new comment texts render cleanly
  for (const node of whisperNodes.values()) {
    node.remove();
  }
  whisperNodes.clear();
  treeScene.setComments(activeComments);
}

treeScene.setCommentProjectionCallback(renderProjectedComments);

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
    btn.setAttribute('aria-label', `${theme.name} theme`);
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
  if (currentMode === 'x') {
    for (const preset of X_DEMO_PRESETS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'preset-chip';
      btn.dataset.views = String(preset.metrics.views);
      btn.textContent = `${preset.label} ${formatCompactViews(preset.metrics.views)}`;
      btn.addEventListener('click', () => {
        stopLiveStream();
        boundXPost = null;
        boundVideo = null;
        applyXMetrics({ ...preset.metrics });
        if (activeComments.length === 0) {
          setActiveComments([...DEMO_X_COMMENTS]);
        }
        updateMetaSubtitle();
      });
      presetRow.appendChild(btn);
    }
  } else {
    for (const preset of TRAFFIC_PRESETS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'preset-chip';
      btn.dataset.views = String(preset.views);
      btn.textContent = `${preset.label} ${formatCompactViews(preset.views)}`;
      btn.addEventListener('click', () => {
        stopLiveStream();
        boundVideo = null;
        applyVideoViews(preset.views);
        updateMetaSubtitle();
      });
      presetRow.appendChild(btn);
    }
  }
}

function updateMetaSubtitle(): void {
  if (boundXPost) {
    const commentNote =
      boundXPost.comments.length > 0
        ? ` · ${boundXPost.comments.length} orbiting ${boundXPost.comments.length === 1 ? 'reply' : 'replies'}`
        : '';
    metaTextEl.textContent = `X @${boundXPost.handle} · ${formatCompactViews(currentBreakdown.views)} views${commentNote}`;
    const previewText = boundXPost.text
      ? `"${boundXPost.text.slice(0, 42)}${boundXPost.text.length > 42 ? '…' : ''}"`
      : boundXPost.url;
    boundSourceLabel.textContent = `Synced @${boundXPost.handle}: ${previewText}`;
  } else if (boundVideo) {
    const suffix = liveStreamActive ? ' · Live' : '';
    metaTextEl.textContent = `${boundVideo.title}${suffix}`;
    boundSourceLabel.textContent = `Linked: ${boundVideo.title}${boundVideo.author ? ` · ${boundVideo.author}` : ''}`;
  } else if (liveStreamActive) {
    metaTextEl.textContent = `Live engagement stream · ${formatNumber(currentBreakdown.views)} views`;
    boundSourceLabel.textContent = 'Simulating live engagement flowing into all 4 particle layers';
  } else {
    metaTextEl.textContent = 'Append any X post URL · Turn engagement & replies into starlight';
    boundSourceLabel.textContent = 'Append any X link to the URL, or paste a post below';
  }
}

function renderBreakdown(bd: LayerBreakdown, options: { syncInput?: boolean; syncSlider?: boolean } = {}): void {
  currentBreakdown = bd;
  treeScene.setBreakdown(bd);

  dockViewsEl.textContent = formatNumber(bd.views);
  dockStageEl.textContent = bd.stageLabel;

  const progs = [bd.starsProgress, bd.bubblesProgress, bd.stardustProgress, bd.auroraProgress];
  for (let i = 0; i < 4; i++) {
    tierLabels[i].textContent = bd.metricLabels[i];
    tierVals[i].textContent = formatCompactViews(bd.metricValues[i]);
    tierProgs[i].style.width = `${Math.round(progs[i] * 100)}%`;
    tierChips[i].classList.toggle('is-lit', bd.metricValues[i] > 0);
  }

  if (options.syncInput !== false) {
    viewsInput.value = String(bd.views);
  }
  if (options.syncSlider !== false) {
    viewsSlider.value = String(viewsToSlider(bd.views));
  }

  for (const el of Array.from(presetRow.querySelectorAll<HTMLButtonElement>('.preset-chip'))) {
    const pViews = Number(el.dataset.views);
    el.classList.toggle('is-active', Math.abs(pViews - bd.views) <= 20);
  }

  if (liveStreamActive) {
    updateMetaSubtitle();
  }
}

function applyXMetrics(metrics: XMetricsInput, options: { syncInput?: boolean; syncSlider?: boolean } = {}): void {
  const modeChanged = currentMode !== 'x';
  currentMode = 'x';
  currentXMetrics = { ...metrics };
  currentViews = metrics.views;
  localStorage.setItem(STORAGE_KEY_VIEWS, String(currentViews));
  if (modeChanged) renderPresets();
  renderBreakdown(computeXLayerBreakdown(metrics), options);
}

function applyVideoViews(views: number, options: { syncInput?: boolean; syncSlider?: boolean } = {}): void {
  const modeChanged = currentMode !== 'video';
  currentMode = 'video';
  currentViews = Math.max(0, Math.floor(views));
  localStorage.setItem(STORAGE_KEY_VIEWS, String(currentViews));
  if (modeChanged) renderPresets();
  renderBreakdown(computeLayerBreakdown(currentViews), options);
}

function setPanelOpen(open: boolean): void {
  panelOpen = open;
  trafficPanel.hidden = !open;
  btnTraffic.setAttribute('aria-expanded', String(open));
  if (open) {
    commentDetailEl.hidden = true;
    gestureHint.classList.add('is-faded');
  }
}

function setPureMode(enabled: boolean): void {
  pureMode = enabled;
  document.body.classList.toggle('is-pure', enabled);
  btnRestoreUi.hidden = !enabled;
  if (enabled) {
    setPanelOpen(false);
    commentDetailEl.hidden = true;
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

  if (currentMode === 'x') {
    if (currentXMetrics.views >= 40_000) {
      applyXMetrics({ views: 260, likes: 14, reposts: 3, replies: 2 });
    }
  } else if (currentViews >= 96_000) {
    applyVideoViews(1_200);
  }

  liveStreamActive = true;
  document.body.classList.add('is-live');
  btnLive.classList.add('is-active');
  btnLive.setAttribute('aria-pressed', 'true');
  updateMetaSubtitle();

  liveIntervalId = window.setInterval(() => {
    if (currentMode === 'x') {
      const nextViews = currentXMetrics.views + Math.floor(220 + Math.random() * 520);
      const nextLikes = currentXMetrics.likes + Math.floor(12 + Math.random() * 34);
      const nextReposts = currentXMetrics.reposts + Math.floor(2 + Math.random() * 7);
      const nextReplies = currentXMetrics.replies + (Math.random() < 0.65 ? Math.floor(1 + Math.random() * 3) : 0);
      applyXMetrics({
        views: nextViews,
        likes: nextLikes,
        reposts: nextReposts,
        replies: nextReplies,
      });
    } else {
      const step =
        currentViews < 10_000
          ? Math.floor(140 + Math.random() * 260)
          : currentViews < 70_000
            ? Math.floor(450 + Math.random() * 820)
            : Math.floor(160 + Math.random() * 360);
      applyVideoViews(currentViews + step);
    }
  }, 160);
}

function runArrivalSequence(): void {
  setPanelOpen(false);
  commentDetailEl.hidden = true;
  document.body.classList.add('is-arriving');
  arrivalOverlay.classList.add('is-visible');

  const targetBd = currentBreakdown;
  const shortLabels =
    targetBd.mode === 'x' ? ['Views', 'Likes', 'Reposts', 'Replies'] : ['Stars', 'Bubbles', 'Stardust', 'Aurora'];
  for (let i = 0; i < 4; i++) {
    arrLabels[i].textContent = shortLabels[i];
  }
  arrivalCaptionEl.textContent = boundXPost
    ? `@${boundXPost.handle} · Gathering X starlight`
    : boundVideo
      ? `${boundVideo.title}`
      : '';

  treeScene.playArrival((rawProgress, done) => {
    const eased = 1 - Math.pow(1 - rawProgress, 2.2);
    const progs = [
      targetBd.starsProgress,
      targetBd.bubblesProgress,
      targetBd.stardustProgress,
      targetBd.auroraProgress,
    ];

    for (let i = 0; i < 4; i++) {
      const val = Math.floor(targetBd.metricValues[i] * eased);
      arrNums[i].textContent = formatNumber(val);
      arrBars[i].style.width = `${Math.round(progs[i] * eased * 100)}%`;
      arrivalCells[i].classList.toggle('is-lit', val > 0 || i === 0);
      arrivalCells[i].classList.toggle('is-active', i === targetBd.activeTier);
    }

    if (done) {
      window.setTimeout(() => {
        arrivalOverlay.classList.remove('is-visible');
        document.body.classList.remove('is-arriving');
      }, 420);
    }
  });
}

function getShareableUrl(): string {
  const originBase =
    window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
      ? PUBLIC_BASE_URL
      : `${window.location.origin}${window.location.pathname}`;
  const cleanBase = originBase.endsWith('/') ? originBase : `${originBase.replace(/index\.html$/, '')}`;

  const q = new URLSearchParams();
  if (boundXPost) {
    q.set('x', boundXPost.url);
  } else if (boundVideo) {
    q.set('bvid', boundVideo.bvid);
  } else {
    q.set('views', String(currentBreakdown.views));
  }
  if (currentTheme.id !== TREE_THEMES[0].id) {
    q.set('style', currentTheme.id);
  }
  return `${cleanBase}?${q.toString()}`;
}

async function syncXPost(rawInput: string, replayAfter = false): Promise<void> {
  sourceStatus.className = 'bili-status';
  sourceStatus.textContent = 'Fetching X post metrics and replies…';
  btnSourceSync.disabled = true;

  try {
    const post = await fetchXPostData(rawInput);
    stopLiveStream();
    boundXPost = post;
    boundVideo = null;

    const viewsVal = post.views ?? 0;
    applyXMetrics({
      views: viewsVal,
      likes: post.likes,
      reposts: post.reposts,
      replies: post.replies,
      viewsEstimated: post.views === null,
    });

    if (post.comments.length > 0) {
      setActiveComments(post.comments);
    } else if (post.text) {
      // If tweet has no fetched replies yet, float the root post itself as a glowing wish star!
      setActiveComments([
        {
          id: post.id,
          authorName: post.authorName,
          handle: post.handle,
          avatarUrl: post.avatarUrl,
          text: post.text,
          likes: post.likes,
          createdTimestamp: 0,
        },
      ]);
    } else {
      setActiveComments([]);
    }

    sourceInput.value = post.url;
    updateMetaSubtitle();

    // Update browser address bar cleanly so user can copy directly too
    try {
      const nextUrl = new URL(window.location.href);
      nextUrl.searchParams.set('x', post.url);
      nextUrl.searchParams.delete('bvid');
      nextUrl.hash = '';
      window.history.replaceState(null, '', nextUrl.toString());
    } catch {
      // ignore in sandboxed iframes
    }

    const viewText = post.views !== null ? `${formatCompactViews(post.views)} views` : 'classic post';
    sourceStatus.className = 'bili-status is-ok';
    sourceStatus.textContent = `Synced @${post.handle} · ${viewText} · ${formatCompactViews(post.likes)} likes · ${formatCompactViews(post.reposts)} reposts · ${post.comments.length} replies orbiting`;

    if (replayAfter) {
      runArrivalSequence();
    }
  } catch (err) {
    sourceStatus.className = 'bili-status is-error';
    sourceStatus.textContent = err instanceof Error ? err.message : 'Failed to load this X post.';
  } finally {
    btnSourceSync.disabled = false;
  }
}

async function syncBilibiliVideo(rawInput: string): Promise<void> {
  sourceStatus.className = 'bili-status';
  sourceStatus.textContent = 'Fetching video stats…';
  btnSourceSync.disabled = true;

  try {
    const stats = await fetchBilibiliVideoStats(rawInput);
    stopLiveStream();
    boundVideo = stats;
    boundXPost = null;
    applyVideoViews(stats.views);
    updateMetaSubtitle();
    sourceStatus.className = 'bili-status is-ok';
    sourceStatus.textContent = `Synced ${stats.bvid} · ${formatNumber(stats.views)} views (${formatCompactViews(stats.likes)} likes)`;
  } catch (err) {
    sourceStatus.className = 'bili-status is-error';
    sourceStatus.textContent = err instanceof Error ? err.message : 'Sync failed. Please try again.';
  } finally {
    btnSourceSync.disabled = false;
  }
}

async function syncAnySource(rawInput: string, replayAfter = false): Promise<void> {
  const trimmed = rawInput.trim();
  if (!trimmed) return;

  if (extractBvid(trimmed)) {
    await syncBilibiliVideo(trimmed);
    return;
  }
  if (parseXTarget(trimmed)) {
    await syncXPost(trimmed, replayAfter);
    return;
  }

  sourceStatus.className = 'bili-status is-error';
  sourceStatus.textContent = 'Paste a valid X post URL (e.g. https://x.com/user/status/123456).';
}

// Wire UI events
btnTraffic.addEventListener('click', () => setPanelOpen(!panelOpen));
btnClosePanel.addEventListener('click', () => setPanelOpen(false));
btnCloseDetail.addEventListener('click', () => {
  commentDetailEl.hidden = true;
});

btnComments.addEventListener('click', () => {
  showCommentWhispers = !showCommentWhispers;
  treeScene.setCommentsVisible(showCommentWhispers);
  btnComments.classList.toggle('is-active', showCommentWhispers);
  btnComments.setAttribute('aria-pressed', String(showCommentWhispers));
  if (!showCommentWhispers) {
    commentDetailEl.hidden = true;
  }
});

btnRotate.addEventListener('click', () => {
  autoRotate = !autoRotate;
  treeScene.setAutoRotate(autoRotate);
  btnRotate.classList.toggle('is-active', autoRotate);
  btnRotate.setAttribute('aria-pressed', String(autoRotate));
});

btnLive.addEventListener('click', toggleLiveStream);
btnReplay.addEventListener('click', () => runArrivalSequence());
btnHideUi.addEventListener('click', () => setPureMode(true));
btnRestoreUi.addEventListener('click', () => setPureMode(false));

viewsSlider.addEventListener('input', () => {
  stopLiveStream();
  boundXPost = null;
  boundVideo = null;
  const v = sliderToViews(Number(viewsSlider.value));
  if (currentMode === 'x') {
    applyXMetrics(
      {
        views: v,
        likes: Math.round(v * 0.055),
        reposts: Math.round(v * 0.009),
        replies: Math.round(v * 0.0022),
      },
      { syncSlider: false }
    );
  } else {
    applyVideoViews(v, { syncSlider: false });
  }
  updateMetaSubtitle();
});

viewsInput.addEventListener('input', () => {
  const num = Number(viewsInput.value);
  if (!Number.isNaN(num) && num >= 0) {
    stopLiveStream();
    boundXPost = null;
    boundVideo = null;
    if (currentMode === 'x') {
      applyXMetrics(
        {
          views: num,
          likes: Math.round(num * 0.055),
          reposts: Math.round(num * 0.009),
          replies: Math.round(num * 0.0022),
        },
        { syncInput: false }
      );
    } else {
      applyVideoViews(num, { syncInput: false });
    }
    updateMetaSubtitle();
  }
});

sourceForm.addEventListener('submit', (e) => {
  e.preventDefault();
  void syncAnySource(sourceInput.value, false);
});

wishForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = wishInput.value.trim();
  if (!text) return;

  const newWish: XCommentItem = {
    id: `wish_${Date.now()}`,
    authorName: 'Your Wish',
    handle: 'you',
    avatarUrl: '',
    text,
    likes: 1,
    createdTimestamp: Math.floor(Date.now() / 1000),
  };

  setActiveComments([newWish, ...activeComments].slice(0, 48));
  if (currentMode === 'x') {
    applyXMetrics({
      ...currentXMetrics,
      replies: currentXMetrics.replies + 1,
    });
  }
  if (!showCommentWhispers) {
    btnComments.click();
  }
  wishInput.value = '';
  sourceStatus.className = 'bili-status is-ok';
  sourceStatus.textContent = `"${text.slice(0, 26)}" is now orbiting the tree as starlight ✧`;
});

btnCopyLink.addEventListener('click', async () => {
  const shareUrl = getShareableUrl();
  try {
    await navigator.clipboard.writeText(shareUrl);
    sourceStatus.className = 'bili-status is-ok';
    sourceStatus.textContent = `Link copied: ${shareUrl}`;
  } catch {
    sourceStatus.className = 'bili-status is-ok';
    sourceStatus.textContent = shareUrl;
  }
});

btnShareX.addEventListener('click', () => {
  const shareUrl = getShareableUrl();
  const text = boundXPost
    ? `Turned @${boundXPost.handle}'s X post (views, likes, reposts & replies) into a 3D glowing particle Christmas tree ✦🎄`
    : `Built a 3D particle Christmas tree powered by X engagement — append any X post URL to turn views, likes, reposts & replies into starlight ✦🎄`;
  const intent = `https://x.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(shareUrl)}`;
  window.open(intent, '_blank', 'noopener,noreferrer');
});

btnDemoX.addEventListener('click', () => {
  sourceInput.value = SAMPLE_REAL_X_POST;
  void syncXPost(SAMPLE_REAL_X_POST, false);
});

stageEl.addEventListener('pointerdown', () => {
  gestureHint.classList.add('is-faded');
  if (panelOpen) {
    setPanelOpen(false);
  }
  if (!commentDetailEl.hidden) {
    commentDetailEl.hidden = true;
  }
});

window.addEventListener('keydown', (e) => {
  const tag = (e.target as HTMLElement | null)?.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA') return;

  if (e.key === 'h' || e.key === 'H') {
    setPureMode(!pureMode);
  } else if (e.key === ' ') {
    e.preventDefault();
    btnRotate.click();
  } else if (e.key === 'Escape') {
    if (panelOpen) setPanelOpen(false);
    if (!commentDetailEl.hidden) commentDetailEl.hidden = true;
  } else if (e.key >= '1' && e.key <= String(TREE_THEMES.length)) {
    selectTheme(TREE_THEMES[Number(e.key) - 1]);
  }
});

window.setTimeout(() => {
  gestureHint.classList.add('is-faded');
}, 10500);

// Initialize UI state
applyThemeAccent(currentTheme);
renderSwatches();
renderPresets();
renderBreakdown(currentBreakdown);
setActiveComments(activeComments);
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
    // Non-fatal
  }
  try {
    toySdk.onContainerChange?.(applySafeArea);
  } catch {
    // Only supported inside Bilibili App
  }
}

async function initSourceBinding(): Promise<void> {
  if (initialXTarget) {
    sourceInput.value = initialXTarget.canonicalUrl;
    await syncXPost(initialXTarget.canonicalUrl, false);
    return;
  }

  const explicitBvid = paramBvid || DEFAULT_BOUND_BVID;
  if (explicitBvid) {
    sourceInput.value = explicitBvid;
    await syncBilibiliVideo(explicitBvid);
    return;
  }

  if (toySdk && paramViews === null) {
    const autoStats = await fetchAuthorVideoFromToySdk();
    if (autoStats && autoStats.views > 0) {
      boundVideo = autoStats;
      sourceInput.value = autoStats.bvid;
      applyVideoViews(autoStats.views);
      updateMetaSubtitle();
      sourceStatus.className = 'bili-status is-ok';
      sourceStatus.textContent = `Auto-synced video · ${formatNumber(autoStats.views)} views`;
    }
  }
}

const arrivalBudgetMs = initialXTarget ? 2200 : 900;
const arrivalGuard = Promise.race([
  initSourceBinding(),
  new Promise<void>((resolve) => window.setTimeout(resolve, arrivalBudgetMs)),
]);

void arrivalGuard.finally(() => {
  if (!skipArrival) {
    runArrivalSequence();
  }
});
