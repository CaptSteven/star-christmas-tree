export interface XCommentItem {
  id: string;
  authorName: string;
  handle: string;
  avatarUrl: string;
  text: string;
  likes: number;
  createdTimestamp: number;
}

export interface XPostData {
  id: string;
  url: string;
  text: string;
  authorName: string;
  handle: string;
  avatarUrl: string;
  views: number | null;
  likes: number;
  reposts: number;
  replies: number;
  bookmarks: number;
  comments: XCommentItem[];
}

export interface ParsedXTarget {
  tweetId: string;
  screenName?: string;
  canonicalUrl: string;
}

/**
 * Extracts a tweet ID and optional screen name from any X / Twitter URL format,
 * including path-appended forms where browsers/servers collapse `https://` to `https:/`.
 */
export function parseXTarget(rawInput: string): ParsedXTarget | null {
  if (!rawInput) return null;
  let cleaned = rawInput.trim();
  try {
    cleaned = decodeURIComponent(cleaned);
  } catch {
    // keep raw if malformed percent-encoding
  }

  // Match full or partial x.com / twitter.com / fxtwitter.com / vxtwitter.com status URLs
  const urlMatch = cleaned.match(
    /(?:(?:https?:\/{1,2})?(?:(?:www|mobile)\.)?(?:x|twitter|fxtwitter|vxtwitter|fixupx|fixvx)\.com\/)?([A-Za-z0-9_]{1,32})\/status(?:es)?\/(\d{1,22})/i
  );
  if (urlMatch) {
    const screenName = urlMatch[1];
    const tweetId = urlMatch[2];
    return {
      tweetId,
      screenName: screenName.toLowerCase() === 'i' ? undefined : screenName,
      canonicalUrl: `https://x.com/${screenName}/status/${tweetId}`,
    };
  }

  // Match bare /status/<id> or pure tweet ID when explicitly passed in ?x=
  const statusOnly = cleaned.match(/status(?:es)?\/(\d{1,22})/i);
  if (statusOnly) {
    const tweetId = statusOnly[1];
    return {
      tweetId,
      canonicalUrl: `https://x.com/i/status/${tweetId}`,
    };
  }

  if (/^\d{1,22}$/.test(cleaned)) {
    return {
      tweetId: cleaned,
      canonicalUrl: `https://x.com/i/status/${cleaned}`,
    };
  }

  return null;
}

/**
 * Detects an X URL appended anywhere after our page URL:
 * - `?x=https://x.com/user/status/123` (or `?url=`, `?tweet=`, `?post=`)
 * - `?https://x.com/user/status/123` (bare query string)
 * - `#https://x.com/user/status/123` (hash fragment)
 * - `/star-christmas-tree/https://x.com/user/status/123` (direct path append)
 */
export function extractXTargetFromLocation(loc: Location = window.location): ParsedXTarget | null {
  const params = new URLSearchParams(loc.search);
  for (const key of ['x', 'url', 'tweet', 'post']) {
    const val = params.get(key);
    if (val) {
      const parsed = parseXTarget(val);
      if (parsed) return parsed;
    }
  }

  // Bare query string like ?https://x.com/jack/status/20
  if (loc.search && loc.search.length > 1) {
    const rawQuery = loc.search.slice(1);
    const parsed = parseXTarget(rawQuery);
    if (parsed) return parsed;
  }

  // Hash fragment like #https://x.com/jack/status/20 or #x=...
  if (loc.hash && loc.hash.length > 1) {
    const rawHash = loc.hash.slice(1).replace(/^x=/i, '');
    const parsed = parseXTarget(rawHash);
    if (parsed) return parsed;
  }

  // Direct path append like /star-christmas-tree/https://x.com/user/status/123
  if (loc.pathname && /status(?:es)?\/\d+/i.test(loc.pathname)) {
    const parsed = parseXTarget(loc.pathname);
    if (parsed) return parsed;
  }

  return null;
}

function decodeHtmlEntities(str: string): string {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function cleanReplyText(raw: string, rootHandle?: string): string {
  let text = decodeHtmlEntities(raw || '');
  // Remove leading @mentions (auto-prepended reply targets)
  text = text.replace(/^(?:@[A-Za-z0-9_]+\s+)+/, '').trim();
  if (rootHandle) {
    const re = new RegExp(`^@${rootHandle}\\b\\s*`, 'i');
    text = text.replace(re, '').trim();
  }
  // Remove bare t.co short media links at end
  text = text.replace(/https?:\/\/t\.co\/[A-Za-z0-9]+/g, '').trim();
  // Collapse whitespace / line breaks into clean single line
  text = text.replace(/\s+/g, ' ').trim();
  return text;
}

interface FxStatusObj {
  id?: string;
  url?: string;
  text?: string;
  views?: number | null;
  likes?: number;
  reposts?: number;
  retweets?: number;
  replies?: number;
  bookmarks?: number;
  created_timestamp?: number;
  author?: {
    name?: string;
    screen_name?: string;
    avatar_url?: string;
  };
}

interface FxConversationResp {
  code?: number;
  status?: FxStatusObj | null;
  tweet?: FxStatusObj | null;
  replies?: FxStatusObj[] | null;
  cursor?: { bottom?: string | null } | null;
}

function parseReplies(rawReplies: FxStatusObj[] | null | undefined, rootHandle?: string): XCommentItem[] {
  if (!Array.isArray(rawReplies)) return [];
  const seen = new Set<string>();
  const items: XCommentItem[] = [];

  for (const r of rawReplies) {
    if (!r || typeof r !== 'object') continue;
    const id = String(r.id || '');
    if (id && seen.has(id)) continue;
    if (id) seen.add(id);

    const text = cleanReplyText(r.text || '', rootHandle);
    if (!text || text.length === 0) continue;

    items.push({
      id: id || `reply_${items.length}`,
      authorName: r.author?.name || r.author?.screen_name || 'X User',
      handle: r.author?.screen_name || 'user',
      avatarUrl: r.author?.avatar_url || '',
      text,
      likes: Number(r.likes) || 0,
      createdTimestamp: Number(r.created_timestamp) || 0,
    });
  }

  return items;
}

/**
 * Fetches live X post metrics (views, likes, reposts, replies) AND actual reply comments
 * directly in the browser via FxTwitter v2 conversation API (CORS enabled).
 */
export async function fetchXPostData(rawInput: string): Promise<XPostData> {
  const target = parseXTarget(rawInput);
  if (!target) {
    throw new Error('Please enter a valid X post URL (e.g. https://x.com/user/status/123456)');
  }

  // 0. Preferred on Cloudflare Pages / custom domain: same-origin edge-cached proxy (/api/x)
  if (typeof window !== 'undefined' && !/github\.io$/i.test(window.location.hostname)) {
    try {
      const qs = new URLSearchParams({ id: target.tweetId });
      if (target.screenName) qs.set('user', target.screenName);
      const edgeRes = await fetch(`/api/x?${qs.toString()}`, {
        headers: { Accept: 'application/json' },
      });
      if (edgeRes.ok) {
        const payload = (await edgeRes.json()) as { ok?: boolean; post?: XPostData };
        if (payload?.ok && payload.post?.id) {
          return payload.post;
        }
      }
    } catch {
      // Fall back to direct public API (e.g. local Vite dev)
    }
  }

  // Primary: FxTwitter v2 conversation endpoint (includes metrics + real reply comments!)
  try {
    const convRes = await fetch(
      `https://api.fxtwitter.com/2/conversation/${encodeURIComponent(target.tweetId)}`,
      { headers: { Accept: 'application/json' } }
    );
    if (convRes.ok) {
      const data = (await convRes.json()) as FxConversationResp;
      const st = data.status;
      if (st && st.id) {
        const rootHandle = st.author?.screen_name || target.screenName;
        let comments = parseReplies(data.replies, rootHandle);

        // Fetch 1 extra page of replies if cursor exists and we have fewer than 32 text replies
        const nextCursor = data.cursor?.bottom;
        if (nextCursor && comments.length < 32) {
          try {
            const page2Res = await fetch(
              `https://api.fxtwitter.com/2/conversation/${encodeURIComponent(target.tweetId)}?cursor=${encodeURIComponent(nextCursor)}`,
              { headers: { Accept: 'application/json' } }
            );
            if (page2Res.ok) {
              const page2 = (await page2Res.json()) as FxConversationResp;
              const more = parseReplies(page2.replies, rootHandle);
              const existingIds = new Set(comments.map((c) => c.id));
              for (const item of more) {
                if (!existingIds.has(item.id)) {
                  comments.push(item);
                  existingIds.add(item.id);
                }
              }
            }
          } catch {
            // Optional second page failure is non-fatal
          }
        }

        // Prioritize richer & higher-liked comments, cap cleanly at 48 orbiting ornaments
        comments = comments
          .sort((a, b) => b.likes - a.likes || b.text.length - a.text.length)
          .slice(0, 48);

        return {
          id: String(st.id),
          url: st.url || target.canonicalUrl,
          text: decodeHtmlEntities(st.text || '').replace(/\s+/g, ' ').trim(),
          authorName: st.author?.name || rootHandle || 'X User',
          handle: rootHandle || 'x',
          avatarUrl: st.author?.avatar_url || '',
          views: typeof st.views === 'number' && Number.isFinite(st.views) ? st.views : null,
          likes: Number(st.likes) || 0,
          reposts: Number(st.reposts ?? st.retweets) || 0,
          replies: Number(st.replies) || comments.length,
          bookmarks: Number(st.bookmarks) || 0,
          comments,
        };
      }
    }
  } catch {
    // Fall through to status-only endpoints
  }

  // Fallback 1: FxTwitter v1 status endpoint
  const userSeg = target.screenName || 'i';
  try {
    const res = await fetch(
      `https://api.fxtwitter.com/${encodeURIComponent(userSeg)}/status/${encodeURIComponent(target.tweetId)}`,
      { headers: { Accept: 'application/json' } }
    );
    if (res.ok) {
      const json = (await res.json()) as FxConversationResp;
      const tw = json.tweet;
      if (tw && tw.id) {
        return {
          id: String(tw.id),
          url: tw.url || target.canonicalUrl,
          text: decodeHtmlEntities(tw.text || '').replace(/\s+/g, ' ').trim(),
          authorName: tw.author?.name || tw.author?.screen_name || 'X User',
          handle: tw.author?.screen_name || userSeg,
          avatarUrl: tw.author?.avatar_url || '',
          views: typeof tw.views === 'number' && Number.isFinite(tw.views) ? tw.views : null,
          likes: Number(tw.likes) || 0,
          reposts: Number(tw.retweets ?? tw.reposts) || 0,
          replies: Number(tw.replies) || 0,
          bookmarks: Number(tw.bookmarks) || 0,
          comments: [],
        };
      }
    }
  } catch {
    // Fall through to VxTwitter
  }

  // Fallback 2: VxTwitter API
  const vxRes = await fetch(
    `https://api.vxtwitter.com/${encodeURIComponent(userSeg)}/status/${encodeURIComponent(target.tweetId)}`,
    { headers: { Accept: 'application/json' } }
  );
  if (vxRes.ok) {
    const vx = (await vxRes.json()) as {
      tweetID?: string;
      tweetURL?: string;
      text?: string;
      user_name?: string;
      user_screen_name?: string;
      user_profile_image_url?: string;
      likes?: number;
      retweets?: number;
      replies?: number;
    };
    if (vx && vx.tweetID) {
      return {
        id: String(vx.tweetID),
        url: vx.tweetURL || target.canonicalUrl,
        text: decodeHtmlEntities(vx.text || '').replace(/\s+/g, ' ').trim(),
        authorName: vx.user_name || vx.user_screen_name || 'X User',
        handle: vx.user_screen_name || userSeg,
        avatarUrl: vx.user_profile_image_url || '',
        views: null,
        likes: Number(vx.likes) || 0,
        reposts: Number(vx.retweets) || 0,
        replies: Number(vx.replies) || 0,
        bookmarks: 0,
        comments: [],
      };
    }
  }

  throw new Error('Could not load this X post (it may be private, deleted, or rate-limited).');
}

export const DEMO_X_COMMENTS: XCommentItem[] = [
  {
    id: 'demo-1',
    authorName: 'Starlight',
    handle: 'star_wanderer',
    avatarUrl: '',
    text: 'Merry Christmas! May every quiet wish turn into starlight ✨',
    likes: 128,
    createdTimestamp: 0,
  },
  {
    id: 'demo-2',
    authorName: 'Luna',
    handle: 'luna_dev',
    avatarUrl: '',
    text: 'Every like, repost & reply becomes glowing stardust on this tree',
    likes: 94,
    createdTimestamp: 0,
  },
  {
    id: 'demo-3',
    authorName: 'Aurora',
    handle: 'aurora_sky',
    avatarUrl: '',
    text: 'Wishing calm winter nights to everyone spinning this tree ❄️',
    likes: 76,
    createdTimestamp: 0,
  },
  {
    id: 'demo-4',
    authorName: 'Nova',
    handle: 'nova_pixel',
    avatarUrl: '',
    text: 'This 3D particle Christmas tree is pure holiday magic on X!',
    likes: 62,
    createdTimestamp: 0,
  },
  {
    id: 'demo-5',
    authorName: 'Winter Note',
    handle: 'winter_letter',
    avatarUrl: '',
    text: 'Let our replies light up the northern aurora together ～',
    likes: 51,
    createdTimestamp: 0,
  },
  {
    id: 'demo-6',
    authorName: 'Kira',
    handle: 'kira_spark',
    avatarUrl: '',
    text: 'Here is to shining even brighter in the new year ✦',
    likes: 43,
    createdTimestamp: 0,
  },
];
