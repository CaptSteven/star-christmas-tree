export interface LayerBreakdown {
  views: number;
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
  /** Extra shimmer boost when views surpass 100,000 */
  overdrive: number;
  /** Active tier index 0..3 (which layer is currently filling or complete) */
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

export const TRAFFIC_PRESETS = [
  { label: '初芽', views: 500 },
  { label: '星树', views: 9_800 },
  { label: '泡泡', views: 28_000 },
  { label: '星河', views: 66_000 },
  { label: '极光', views: 97_002 },
] as const;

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
  let stageLabel = '树星萌芽';
  if (views >= 70_000) {
    activeTier = 3;
    stageLabel = views >= 100_000 ? '极光圆满' : '极光初现';
  } else if (views >= 30_000) {
    activeTier = 2;
    stageLabel = '星河涌动';
  } else if (views >= 10_000) {
    activeTier = 1;
    stageLabel = '泡泡环绕';
  } else if (views >= 3_000) {
    activeTier = 0;
    stageLabel = '繁星成形';
  }

  return {
    views,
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
  if (n >= 100_000_000) return `${(n / 100_000_000).toFixed(1)}亿`;
  if (n >= 10_000) return `${(n / 10_000).toFixed(n >= 100_000 ? 1 : 2)}万`;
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
    title: item.title || bvid || '作者关联视频',
    author: authorName,
    views: Math.max(0, Math.floor(Number.isFinite(views) ? views : 0)),
    likes: Number(item.stat?.like ?? item.like ?? 0) || 0,
    coins: Number(item.stat?.coin ?? item.coin ?? 0) || 0,
    source: 'toy-sdk',
  };
}

/**
 * Automatically reads the Toy author's real video play count inside Bilibili Toy runtime.
 * - If a specific BV ID is given, queries `window.toy.getAuthorVideos`.
 * - Otherwise queries `window.toy.getAuthorVideoRange` (past 360 days) and picks the
 *   matching Christmas-tree video (or latest published video).
 */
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
      // Fall through to range query or proxy
    }
  }

  if (sdk.getAuthorVideoRange) {
    try {
      const nowSec = Math.floor(Date.now() / 1000);
      const startSec = nowSec - 360 * 24 * 60 * 60;
      const resp = await sdk.getAuthorVideoRange({ start: startSec, end: nowSec });
      const list = extractVideoList(resp);
      if (list.length > 0) {
        // Prefer a video whose title mentions Christmas tree / star tree, otherwise newest video
        const sorted = [...list].sort(
          (a, b) => Number(b.pubdate ?? b.created ?? 0) - Number(a.pubdate ?? a.created ?? 0)
        );
        const themed = sorted.find((v) => /圣诞|星愿|粒子树|christmas/i.test(v.title || ''));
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
      reject(new Error('拉取超时，可直接拖动滑块体验各流量阶段'));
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
        reject(new Error(json?.message || '未找到该视频，请检查 BV 号'));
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
      reject(new Error('浏览器拦截了跨域接口，发布到 B 站 Toy 后将通过官方 SDK 自动读取播放量'));
    };

    script.src = `https://api.bilibili.com/x/web-interface/view?bvid=${encodeURIComponent(bvid)}&jsonp=jsonp&callback=${cbName}`;
    document.head.appendChild(script);
  });
}

/**
 * Fetches video traffic for a specific Bilibili BV number:
 * 1) Inside Bilibili Toy runtime, uses official `window.toy.getAuthorVideos` (author's own videos).
 * 2) In local dev server, uses the `/api/bili` Vite proxy.
 * 3) On public static hosting (e.g. GitHub Pages), falls back to Bilibili public JSONP endpoint.
 */
export async function fetchBilibiliVideoStats(rawInput: string): Promise<VideoStatsResult> {
  const bvid = extractBvid(rawInput);
  if (!bvid) {
    throw new Error('请输入有效的 B 站 BV 号或视频链接（如 BV1xx411c7mD）');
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
      // Fall through to proxy or JSONP outside Bilibili Toy
    }
  }

  // Try local dev proxy first when running on localhost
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
