export type TrafficMode = 'x' | 'video';

export interface XMetricsInput {
  views: number;
  likes: number;
  reposts: number;
  replies: number;
  /** True when the tweet had no native views field (e.g. historic 2006 tweets) */
  viewsEstimated?: boolean;
}

export interface LayerBreakdown {
  mode: TrafficMode;
  /** Headline total metric shown in dock */
  views: number;
  /** Raw source counts displayed in the 4 cards & arrival counter */
  metricValues: [number, number, number, number];
  metricLabels: [string, string, string, string];
  /** Actual particle counts generated for each visual layer */
  stars: number;
  starsMax: number;
  bubbles: number;
  bubblesMax: number;
  stardust: number;
  stardustMax: number;
  aurora: number;
  auroraMax: number;
  starsProgress: number;
  bubblesProgress: number;
  stardustProgress: number;
  auroraProgress: number;
  /** Extra shimmer boost when engagement surpasses full-bloom thresholds */
  overdrive: number;
  /** Active tier index 0..3 */
  activeTier: number;
  stageLabel: string;
}

export const TIER_CAPS = {
  stars: 10_000,
  bubbles: 20_000,
  stardust: 40_000,
  aurora: 30_000,
} as const;

export const MAX_TOTAL_TIER_VIEWS =
  TIER_CAPS.stars + TIER_CAPS.bubbles + TIER_CAPS.stardust + TIER_CAPS.aurora; // 100,000

/** Reference targets for X 4-metric full bloom (small posts still bloom visibly via power curve!) */
export const X_FULL_TARGETS = {
  views: 25_000,
  likes: 1_500,
  reposts: 300,
  replies: 80,
} as const;

export const TRAFFIC_PRESETS = [
  { label: 'Spark', views: 500 },
  { label: 'Stars', views: 9_800 },
  { label: 'Halo', views: 28_000 },
  { label: 'Galaxy', views: 66_000 },
  { label: 'Aurora', views: 97_002 },
] as const;

export const X_DEMO_PRESETS: Array<{ label: string; metrics: XMetricsInput }> = [
  { label: 'New', metrics: { views: 320, likes: 18, reposts: 5, replies: 4 } },
  { label: 'Rising', metrics: { views: 6_800, likes: 420, reposts: 76, replies: 24 } },
  { label: 'Viral', metrics: { views: 48_000, likes: 2_600, reposts: 420, replies: 96 } },
  { label: 'Mega', metrics: { views: 320_000, likes: 12_800, reposts: 2_400, replies: 580 } },
];

/**
 * Smooth concave scaling: guarantees even small posts (e.g. 20 likes, 4 reposts, 3 replies)
 * visibly bloom into particles while scaling richly up to viral posts.
 */
function smoothMetricProgress(value: number, target: number): number {
  if (value <= 0) return 0;
  const ratio = Math.min(1, value / target);
  return Math.min(1, Math.max(0.035, Math.pow(ratio, 0.56)));
}

export function computeXLayerBreakdown(input: XMetricsInput): LayerBreakdown {
  const rawViews = Math.max(0, Math.floor(Number.isFinite(input.views) ? input.views : 0));
  const likes = Math.max(0, Math.floor(Number.isFinite(input.likes) ? input.likes : 0));
  const reposts = Math.max(0, Math.floor(Number.isFinite(input.reposts) ? input.reposts : 0));
  const replies = Math.max(0, Math.floor(Number.isFinite(input.replies) ? input.replies : 0));

  // If historic tweet lacks native views, derive star volume gently from engagement
  const effectiveViews =
    rawViews > 0 ? rawViews : Math.max(likes * 18 + reposts * 40 + replies * 30, 0);

  const starsProgress = smoothMetricProgress(effectiveViews, X_FULL_TARGETS.views);
  const bubblesProgress = smoothMetricProgress(likes, X_FULL_TARGETS.likes);
  const stardustProgress = smoothMetricProgress(reposts, X_FULL_TARGETS.reposts);
  const auroraProgress = smoothMetricProgress(replies, X_FULL_TARGETS.replies);

  const stars = Math.round(starsProgress * TIER_CAPS.stars);
  const bubbles = Math.round(bubblesProgress * TIER_CAPS.bubbles);
  const stardust = Math.round(stardustProgress * TIER_CAPS.stardust);
  const aurora = Math.round(auroraProgress * TIER_CAPS.aurora);

  const combinedHeat =
    effectiveViews / X_FULL_TARGETS.views +
    likes / X_FULL_TARGETS.likes +
    reposts / X_FULL_TARGETS.reposts +
    replies / X_FULL_TARGETS.replies;
  const overdrive = Math.min(1, Math.max(0, (combinedHeat - 4) / 8));

  let activeTier = 0;
  let stageLabel = 'First Spark';
  if (replies > 0 && auroraProgress >= 0.72) {
    activeTier = 3;
    stageLabel = overdrive > 0.2 ? 'Full Radiance' : 'Aurora Bloom';
  } else if (reposts > 0 && stardustProgress >= 0.45) {
    activeTier = 2;
    stageLabel = 'Stardust Galaxy';
  } else if (likes > 0 && bubblesProgress >= 0.3) {
    activeTier = 1;
    stageLabel = 'Bubble Halo';
  } else if (effectiveViews >= 1_500) {
    activeTier = 0;
    stageLabel = 'Starlit Tree';
  }

  return {
    mode: 'x',
    views: effectiveViews,
    metricValues: [effectiveViews, likes, reposts, replies],
    metricLabels: ['Views · Stars', 'Likes · Halo', 'Reposts · Dust', 'Replies · Sky'],
    stars,
    starsMax: TIER_CAPS.stars,
    bubbles,
    bubblesMax: TIER_CAPS.bubbles,
    stardust,
    stardustMax: TIER_CAPS.stardust,
    aurora,
    auroraMax: TIER_CAPS.aurora,
    starsProgress,
    bubblesProgress,
    stardustProgress,
    auroraProgress,
    overdrive,
    activeTier,
    stageLabel,
  };
}

export function computeLayerBreakdown(rawViews: number): LayerBreakdown {
  const views = Math.max(0, Math.floor(Number.isFinite(rawViews) ? rawViews : 0));

  const stars = Math.min(views, TIER_CAPS.stars);
  const afterStars = Math.max(0, views - TIER_CAPS.stars);

  const bubbles = Math.min(afterStars, TIER_CAPS.bubbles);
  const afterBubbles = Math.max(0, afterStars - TIER_CAPS.bubbles);

  const stardust = Math.min(afterBubbles, TIER_CAPS.stardust);
  const afterStardust = Math.max(0, afterBubbles - TIER_CAPS.stardust);

  const aurora = Math.min(afterStardust, TIER_CAPS.aurora);
  const overdrive = Math.min(1, Math.max(0, views - MAX_TOTAL_TIER_VIEWS) / 100_000);

  let activeTier = 0;
  let stageLabel = 'First Spark';
  if (views >= 70_000) {
    activeTier = 3;
    stageLabel = views >= 100_000 ? 'Full Aurora' : 'Aurora Rise';
  } else if (views >= 30_000) {
    activeTier = 2;
    stageLabel = 'Stardust Galaxy';
  } else if (views >= 10_000) {
    activeTier = 1;
    stageLabel = 'Bubble Halo';
  } else if (views >= 3_000) {
    activeTier = 0;
    stageLabel = 'Starlit Tree';
  }

  return {
    mode: 'video',
    views,
    metricValues: [stars, bubbles, stardust, aurora],
    metricLabels: ['Stars', 'Bubbles', 'Stardust', 'Aurora'],
    stars,
    starsMax: TIER_CAPS.stars,
    bubbles,
    bubblesMax: TIER_CAPS.bubbles,
    stardust,
    stardustMax: TIER_CAPS.stardust,
    aurora,
    auroraMax: TIER_CAPS.aurora,
    starsProgress: stars / TIER_CAPS.stars,
    bubblesProgress: bubbles / TIER_CAPS.bubbles,
    stardustProgress: stardust / TIER_CAPS.stardust,
    auroraProgress: aurora / TIER_CAPS.aurora,
    overdrive,
    activeTier,
    stageLabel,
  };
}

/** Logarithmic slider mapping: 0..1000 <-> 10..150,000 views */
const MIN_LOG_VIEWS = Math.log10(10);
const MAX_LOG_VIEWS = Math.log10(150_000);

export function viewsToSlider(views: number): number {
  const clamped = Math.max(10, Math.min(150_000, views));
  const t = (Math.log10(clamped) - MIN_LOG_VIEWS) / (MAX_LOG_VIEWS - MIN_LOG_VIEWS);
  return Math.round(t * 1000);
}

export function sliderToViews(sliderVal: number): number {
  const t = Math.max(0, Math.min(1, sliderVal / 1000));
  const val = Math.pow(10, MIN_LOG_VIEWS + t * (MAX_LOG_VIEWS - MIN_LOG_VIEWS));
  if (val < 100) return Math.round(val);
  if (val < 1000) return Math.round(val / 10) * 10;
  if (val < 10000) return Math.round(val / 50) * 50;
  return Math.round(val / 100) * 100;
}

export function formatNumber(n: number): string {
  return Math.floor(n).toLocaleString('en-US');
}

export function formatCompactViews(n: number): string {
  if (n >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(1)}B`;
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 10_000) return `${(n / 1_000).toFixed(n >= 100_000 ? 0 : 1)}K`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return formatNumber(n);
}

export interface VideoStatsResult {
  bvid: string;
  title: string;
  author: string;
  views: number;
  likes: number;
  coins: number;
  source: 'toy-sdk' | 'bili-proxy';
}

/** Optional locked BV ID once the creator publishes and binds a specific video */
export const DEFAULT_BOUND_BVID = '';

interface ToyAuthorVideoItem {
  aid?: number;
  bvid?: string;
  title?: string;
  pubdate?: number;
  created?: number;
  view?: number;
  play?: number;
  like?: number;
  coin?: number;
  stat?: {
    view?: number;
    play?: number;
    like?: number;
    coin?: number;
  };
}

interface ToyContainerState {
  safeArea?: {
    top?: number;
    right?: number;
    bottom?: number;
    left?: number;
  };
}

interface BilibiliToySdk {
  getAuthorVideos?: (params: { videos: Array<{ bvid?: string; aid?: number }> }) => Promise<unknown>;
  getAuthorVideoRange?: (params?: { start?: number; end?: number }) => Promise<unknown>;
  getAuthorProfile?: () => Promise<{ name?: string; uname?: string } | null>;
  getContainerState?: () => Promise<ToyContainerState | null>;
  onContainerChange?: (cb: (state: ToyContainerState) => void) => void;
}

declare global {
  interface Window {
    toy?: BilibiliToySdk;
  }
}

export function isInsideBilibiliToy(): boolean {
  if (typeof window === 'undefined') return false;
  return /(^|\.)(bilibili\.com|bilibilitoy\.com)$/i.test(window.location.hostname);
}

export function getToySdk(): BilibiliToySdk | null {
  if (typeof window === 'undefined' || !isInsideBilibiliToy()) return null;
  const sdk = window.toy;
  if (!sdk || typeof sdk !== 'object') return null;
  return sdk;
}

/** Extract a Bilibili BV ID from a raw BV code or URL */
export function extractBvid(input: string): string | null {
  const match = input.trim().match(/BV[0-9A-Za-z]{10}/);
  return match ? match[0] : null;
}

function extractVideoList(payload: unknown): ToyAuthorVideoItem[] {
  if (!payload) return [];
  if (Array.isArray(payload)) return payload as ToyAuthorVideoItem[];
  if (typeof payload === 'object') {
    const obj = payload as Record<string, unknown>;
    for (const key of ['videos', 'list', 'items', 'archives', 'data']) {
      const candidate = obj[key];
      if (Array.isArray(candidate)) return candidate as ToyAuthorVideoItem[];
      if (candidate && typeof candidate === 'object') {
        const nested = extractVideoList(candidate);
        if (nested.length > 0) return nested;
      }
    }
  }
  return [];
}

function parseToyVideoItem(item: ToyAuthorVideoItem, authorName = ''): VideoStatsResult | null {
  const bvid = item.bvid || (item.aid ? `av${item.aid}` : '');
  const views = Number(item.stat?.view ?? item.stat?.play ?? item.view ?? item.play ?? 0);
  if (!bvid && !Number.isFinite(views)) return null;
  return {
    bvid: bvid || 'author-video',
    title: item.title || bvid || 'Linked Video',
    author: authorName,
    views: Math.max(0, Math.floor(Number.isFinite(views) ? views : 0)),
    likes: Number(item.stat?.like ?? item.like ?? 0) || 0,
    coins: Number(item.stat?.coin ?? item.coin ?? 0) || 0,
    source: 'toy-sdk',
  };
}

export async function fetchAuthorVideoFromToySdk(preferredBvid?: string): Promise<VideoStatsResult | null> {
  const sdk = getToySdk();
  if (!sdk) return null;

  let authorName = '';
  try {
    const profile = await sdk.getAuthorProfile?.();
    authorName = profile?.name || profile?.uname || '';
  } catch {
    // Non-fatal
  }

  const targetBvid = preferredBvid ? extractBvid(preferredBvid) : null;
  if (targetBvid && sdk.getAuthorVideos) {
    try {
      const resp = await sdk.getAuthorVideos({ videos: [{ bvid: targetBvid }] });
      const list = extractVideoList(resp);
      if (list.length > 0) {
        const parsed = parseToyVideoItem(list[0], authorName);
        if (parsed) return parsed;
      }
    } catch {
      // Fall through
    }
  }

  if (sdk.getAuthorVideoRange) {
    try {
      const nowSec = Math.floor(Date.now() / 1000);
      const startSec = nowSec - 360 * 24 * 60 * 60;
      const resp = await sdk.getAuthorVideoRange({ start: startSec, end: nowSec });
      const list = extractVideoList(resp);
      if (list.length > 0) {
        const sorted = [...list].sort(
          (a, b) => Number(b.pubdate ?? b.created ?? 0) - Number(a.pubdate ?? a.created ?? 0)
        );
        const themed = sorted.find((v) => /christmas|starlight|tree|圣诞|星愿/i.test(v.title || ''));
        const chosen = themed ?? sorted[0];
        const parsed = parseToyVideoItem(chosen, authorName);
        if (parsed) return parsed;
      }
    } catch {
      return null;
    }
  }

  return null;
}

function fetchBilibiliViaJsonp(bvid: string, timeoutMs = 6000): Promise<VideoStatsResult> {
  return new Promise((resolve, reject) => {
    const cbName = `__biliTreeCb_${Date.now()}_${Math.floor(Math.random() * 100000)}`;
    const script = document.createElement('script');
    const win = window as unknown as Record<string, unknown>;
    let settled = false;

    const cleanup = () => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      delete win[cbName];
      script.remove();
    };

    const timer = window.setTimeout(() => {
      cleanup();
      reject(new Error('Request timed out. Use the slider to preview engagement levels.'));
    }, timeoutMs);

    win[cbName] = (json: {
      code?: number;
      message?: string;
      data?: {
        bvid?: string;
        title?: string;
        owner?: { name?: string };
        stat?: { view?: number; like?: number; coin?: number };
      };
    }) => {
      cleanup();
      const data = json?.data;
      const stat = data?.stat;
      if (json?.code !== 0 || !data || !stat) {
        reject(new Error(json?.message || 'Video not found. Please check the link.'));
        return;
      }
      resolve({
        bvid: data.bvid || bvid,
        title: data.title || bvid,
        author: data.owner?.name || '',
        views: Number(stat.view) || 0,
        likes: Number(stat.like) || 0,
        coins: Number(stat.coin) || 0,
        source: 'bili-proxy',
      });
    };

    script.onerror = () => {
      cleanup();
      reject(new Error('Cross-origin video lookup blocked. Paste an X post URL or drag the slider instead.'));
    };

    script.src = `https://api.bilibili.com/x/web-interface/view?bvid=${encodeURIComponent(bvid)}&jsonp=jsonp&callback=${cbName}`;
    document.head.appendChild(script);
  });
}

export async function fetchBilibiliVideoStats(rawInput: string): Promise<VideoStatsResult> {
  const bvid = extractBvid(rawInput);
  if (!bvid) {
    throw new Error('Please enter a valid X post URL or video ID.');
  }

  const sdk = getToySdk();
  if (sdk?.getAuthorVideos) {
    try {
      const resp = await sdk.getAuthorVideos({ videos: [{ bvid }] });
      const list = extractVideoList(resp);
      if (list.length > 0) {
        let authorName = '';
        try {
          const profile = await sdk.getAuthorProfile?.();
          authorName = profile?.name || profile?.uname || '';
        } catch {
          // ignore
        }
        const parsed = parseToyVideoItem(list[0], authorName);
        if (parsed) return parsed;
      }
    } catch {
      // Fall through
    }
  }

  const isLocal =
    typeof window !== 'undefined' &&
    /^(localhost|127\.0\.0\.1|\[::1\])$/.test(window.location.hostname);

  if (isLocal) {
    try {
      const endpoint = `/api/bili/x/web-interface/view?bvid=${encodeURIComponent(bvid)}`;
      const res = await fetch(endpoint, { headers: { Accept: 'application/json' } });
      if (res.ok) {
        const json = await res.json();
        if (json?.code === 0 && json?.data?.stat) {
          const data = json.data;
          return {
            bvid: data.bvid || bvid,
            title: data.title || bvid,
            author: data.owner?.name || '',
            views: Number(data.stat.view) || 0,
            likes: Number(data.stat.like) || 0,
            coins: Number(data.stat.coin) || 0,
            source: 'bili-proxy',
          };
        }
      }
    } catch {
      // Fall through to JSONP
    }
  }

  return fetchBilibiliViaJsonp(bvid);
}
