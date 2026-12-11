import{C as na,G as ca,V as re,W as ua,A as da,S as ma,a as ha,b as $,P as fa,O as pa,E as ba,R as va,U as ga,c as wa,d as ya,e as xa,f as oe,B as Ca,M as Je,g as fe,h as x,i as At,j as H,k as pe,l as Pa,D as Sa,m as Ma,n as O,o as Aa}from"./vendor-CD_Kdt_i.js";(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const s of o.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function t(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(r){if(r.ep)return;r.ep=!0;const o=t(r);fetch(r.href,o)}})();const Ze=[{code:"zh",short:"中文",native:"简体中文"},{code:"en",short:"EN",native:"English"},{code:"ja",short:"日本語",native:"日本語"},{code:"ko",short:"한국어",native:"한국어"},{code:"es",short:"ES",native:"Español"}],It="starlight_lang_v1";function kt(e){return e==="zh"||e==="en"||e==="ja"||e==="ko"||e==="es"}function ka(){if(typeof window<"u"){const a=new URLSearchParams(window.location.search).get("lang")?.toLowerCase().slice(0,2);if(kt(a))return a;const t=localStorage.getItem(It);if(kt(t))return t;const i=(navigator.language||"en").toLowerCase();if(i.startsWith("zh"))return"zh";if(i.startsWith("ja"))return"ja";if(i.startsWith("ko"))return"ko";if(i.startsWith("es"))return"es"}return"en"}function Ba(e){try{localStorage.setItem(It,e)}catch{}}function K(e,a){const t={zh:"zh-CN",en:"en-US",ja:"ja-JP",ko:"ko-KR",es:"es-ES"};return Math.floor(Math.max(0,e)).toLocaleString(t[a])}function S(e,a){const t=Math.max(0,Number.isFinite(e)?e:0);return a==="zh"?t>=1e8?`${(t/1e8).toFixed(t>=1e9?1:2)}亿`:t>=1e4?`${(t/1e4).toFixed(t>=1e6?0:1)}万`:K(t,a):a==="ja"?t>=1e8?`${(t/1e8).toFixed(t>=1e9?1:2)}億`:t>=1e4?`${(t/1e4).toFixed(t>=1e6?0:1)}万`:K(t,a):a==="ko"?t>=1e8?`${(t/1e8).toFixed(t>=1e9?1:2)}억`:t>=1e4?`${(t/1e4).toFixed(t>=1e6?0:1)}만`:K(t,a):t>=1e9?`${(t/1e9).toFixed(1)}B`:t>=1e6?`${(t/1e6).toFixed(1)}M`:t>=1e4?`${(t/1e3).toFixed(t>=1e5?0:1)}K`:t>=1e3?`${(t/1e3).toFixed(1)}K`:K(t,a)}const Ta={zh:{htmlLang:"zh-CN",pageTitle:"星光圣诞树 · 将 X 推文或 B站视频化作 3D 粒子圣诞树",brandTitle:"星光圣诞树",defaultMeta:"支持拼接 X 推文或 B站视频链接 · 互动与评论化作漫天星光",defaultSubtitle:"在网址后拼接 X / B站链接，或在下方直接粘贴同步",gestureHint:"拖拽 360° 旋转 · 滚轮缩放 · 双击复位",restoreUi:"✦ 显示控制栏",panelTitle:"X / B站 星光数据同步",inputPlaceholder:"粘贴 X 推文或 B站视频链接 (x.com / bilibili.com / BV / b23.tv)…",syncBtn:"同步",previewLabel:"预览互动能量",viewsUnit:"次浏览",wishPlaceholder:"写一句冬日星愿，让它环绕在圣诞树上…",hangWishBtn:"挂上星愿",copyLink:"复制分享链接",shareOnX:"分享到 X",tryLiveX:"试试 X 推文",tryBili:"试试 B站视频",closePanel:"关闭面板",closeDetail:"关闭评论详情",switchLanguage:"切换语言",switchThemeAria:"切换圣诞树风格",themeSuffix:"主题",dockTrafficTitle:"关联 X 推文 / B站视频或调节星光",dockCommentsTitle:"显示 / 隐藏环绕评论星语",dockLiveTitle:"模拟实时流量增长",dockRotateTitle:"自动旋转 (空格)",dockReplayTitle:"重播星雨汇聚动画",dockPureTitle:"纯净赏树 (H)",starlightWishTag:"✧ 冬日星愿",danmakuLabel:"弹幕",yourWishAuthor:"你的星愿",yourWishHandle:"you",themes:{"aurora-prism":"极光棱镜","frost-crystal":"冰晶雪夜","gilded-noel":"鎏金圣诞","sakura-dream":"樱雪梦境","cyber-neon":"赛博霓虹"},stages:{firstSpark:"初心星苗",starlitTree:"星叶初绽",bubbleHalo:"光泡流影",stardustGalaxy:"星尘银河",auroraBloom:"极光盛景",fullRadiance:"满星辉耀",auroraRise:"极光渐起",fullAurora:"极光满天"},xMetricLabels:["浏览 · 星叶","点赞 · 光泡","转发 · 星尘","评论 · 极光"],biliMetricLabels:["播放 · 星叶","点赞 · 光泡","分享 · 星尘","评论 · 极光"],videoMetricLabels:["星叶","光泡","星尘","极光"],xArrivalLabels:["浏览","点赞","转发","评论"],biliArrivalLabels:["播放","点赞","分享","评论"],videoArrivalLabels:["星叶","光泡","星尘","极光"],xPresets:["初星","上升","热议","破圈"],videoPresets:["微光","星叶","光泡","星尘","极光"],fetchingX:"正在获取 X 推文数据与真实评论…",fetchingBili:"正在获取 B站视频数据与评论…",loadingXStage:"正在同步 X 推文星光…",loadingBiliStage:"正在同步 B站视频星光…",invalidUrl:"请输入有效的 X 推文链接或 B站视频链接（支持 BV 号 / av 号 / b23.tv）。",xLoadFailed:"无法读取该 X 推文（可能已设为私密、删除或暂时限流）。",biliLoadFailed:"无法读取该 B站视频（请检查链接或 BV 号是否有效）。",classicPost:"经典推文",liveStreamMeta:e=>`实时星光增长中 · ${e} 次浏览`,liveStreamSub:"正在模拟实时流量涌入四层星光粒子",xMeta:(e,a,t)=>`X @${e} · ${a} 浏览${t>0?` · ${t} 条评论环绕`:""}`,biliMeta:(e,a,t,i,r,o)=>o==="video-meta"?`B站 ${e} (${a}) · ${t} 播放 · ${i} 评论`:`B站 ${e} (${a}) · ${t} 播放${r>0?` · ${r} 条${o==="danmaku"?"弹幕":"评论"}环绕`:""}`,syncedLabel:(e,a)=>`已同步 ${e}：${a}`,arrivalXCaption:e=>`@${e} · 正在汇聚 X 推文星光`,arrivalBiliCaption:(e,a)=>`B站 ${e} · ${a} · 正在汇聚视频星光`,xSyncedStatus:(e,a,t,i,r)=>`已同步 @${e} · ${a} · ${t} 赞 · ${i} 转发 · ${r} 条评论环绕中`,biliSyncedStatus:(e,a,t,i,r,o,s)=>s==="video-meta"?`已同步 B站 ${e} · ${a} 播放 · ${t} 赞 · ${i} 分享 · ${r} 评论（B站评论正文受跨站限制，可在下方挂星愿）`:`已同步 B站 ${e} · ${a} 播放 · ${t} 赞 · ${i} 分享 · ${o} 条${s==="danmaku"?"弹幕":"评论"}环绕中`,wishAddedStatus:e=>`「${e}」已化作星光环绕在圣诞树上 ✧`,linkCopiedStatus:e=>`分享链接已复制：${e}`,shareXBound:e=>`把 @${e} 的 X 推文（浏览、点赞、转发与真实评论）化作了一棵 3D 粒子星光圣诞树 ✦🎄`,shareBiliBound:e=>`把 B站视频《${e}》的播放、点赞、分享与评论化作了一棵 3D 粒子星光圣诞树 ✦🎄`,shareDefault:"用 X 推文或 B站视频的互动数据点亮一棵 3D 粒子星光圣诞树 ✦🎄",autoSyncedVideo:e=>`已自动关联视频 · ${e} 次播放`,demoComments:[{id:"demo-zh-1",authorName:"星光旅人",handle:"star_wanderer",avatarUrl:"",text:"圣诞快乐！愿每一份轻声心愿都化作满树星光 ✨",likes:128,createdTimestamp:0},{id:"demo-zh-2",authorName:"Luna",handle:"luna_dev",avatarUrl:"",text:"每一次点赞、转发与评论，都会变成树上闪烁的粒子",likes:94,createdTimestamp:0},{id:"demo-zh-3",authorName:"极光夜语",handle:"aurora_sky",avatarUrl:"",text:"雪落无声，愿正在旋转这棵树的你岁岁平安 ❄️",likes:76,createdTimestamp:0},{id:"demo-zh-4",authorName:"Nova",handle:"nova_pixel",avatarUrl:"",text:"粘贴任意 X 推文或 B站视频链接，立即生成专属圣诞树！",likes:62,createdTimestamp:0},{id:"demo-zh-5",authorName:"冬日来信",handle:"winter_letter",avatarUrl:"",text:"让我们的评论一起点亮今夜的北极光天幕 ～",likes:51,createdTimestamp:0},{id:"demo-zh-6",authorName:"Kira",handle:"kira_spark",avatarUrl:"",text:"新的一年，愿我们都能闪闪发光 ✦",likes:43,createdTimestamp:0}]},en:{htmlLang:"en",pageTitle:"Starlight Tree · Turn Any X Post or Bilibili Video Into a 3D Christmas Tree",brandTitle:"Starlight Tree",defaultMeta:"Append any X or Bilibili link · Turn engagement & replies into starlight",defaultSubtitle:"Append an X or Bilibili link to the URL, or paste one below",gestureHint:"Drag to orbit 360° · Scroll to zoom · Double-click to reset",restoreUi:"✦ Show Controls",panelTitle:"X & Bilibili Starlight Sync",inputPlaceholder:"Paste an X or Bilibili URL (x.com / bilibili.com / BV / b23.tv)…",syncBtn:"Sync",previewLabel:"Preview Engagement",viewsUnit:"views",wishPlaceholder:"Write a wish to orbit as starlight on the tree…",hangWishBtn:"Hang Wish",copyLink:"Copy Link",shareOnX:"Share on X",tryLiveX:"Try Live X",tryBili:"Try Bilibili",closePanel:"Close panel",closeDetail:"Close reply detail",switchLanguage:"Switch language",switchThemeAria:"Switch tree style",themeSuffix:"theme",dockTrafficTitle:"Sync an X post / Bilibili video or adjust engagement",dockCommentsTitle:"Toggle orbiting reply whispers",dockLiveTitle:"Simulate live growth",dockRotateTitle:"Auto-rotate (Space)",dockReplayTitle:"Replay starfall",dockPureTitle:"Pure View (H)",starlightWishTag:"✧ Starlight Wish",danmakuLabel:"Danmaku",yourWishAuthor:"Your Wish",yourWishHandle:"you",themes:{"aurora-prism":"Aurora Prism","frost-crystal":"Frost Crystal","gilded-noel":"Gilded Noel","sakura-dream":"Sakura Dream","cyber-neon":"Cyber Neon"},stages:{firstSpark:"First Spark",starlitTree:"Starlit Tree",bubbleHalo:"Bubble Halo",stardustGalaxy:"Stardust Galaxy",auroraBloom:"Aurora Bloom",fullRadiance:"Full Radiance",auroraRise:"Aurora Rise",fullAurora:"Full Aurora"},xMetricLabels:["Views · Stars","Likes · Halo","Reposts · Dust","Replies · Sky"],biliMetricLabels:["Views · Stars","Likes · Halo","Shares · Dust","Replies · Sky"],videoMetricLabels:["Stars","Bubbles","Stardust","Aurora"],xArrivalLabels:["Views","Likes","Reposts","Replies"],biliArrivalLabels:["Views","Likes","Shares","Replies"],videoArrivalLabels:["Stars","Bubbles","Stardust","Aurora"],xPresets:["New","Rising","Viral","Mega"],videoPresets:["Spark","Stars","Halo","Galaxy","Aurora"],fetchingX:"Fetching X post metrics and replies…",fetchingBili:"Fetching Bilibili video stats…",loadingXStage:"Gathering X post starlight…",loadingBiliStage:"Gathering Bilibili video starlight…",invalidUrl:"Paste a valid X post URL or Bilibili link (bilibili.com, BV ID, av ID, or b23.tv).",xLoadFailed:"Could not load this X post (private, deleted, or temporarily rate-limited).",biliLoadFailed:"Could not load this Bilibili video (please check the link or BV ID).",classicPost:"classic post",liveStreamMeta:e=>`Live engagement stream · ${e} views`,liveStreamSub:"Simulating live engagement flowing into all 4 particle layers",xMeta:(e,a,t)=>`X @${e} · ${a} views${t>0?` · ${t} orbiting ${t===1?"reply":"replies"}`:""}`,biliMeta:(e,a,t,i,r,o)=>o==="video-meta"?`Bilibili ${e} (${a}) · ${t} views · ${i} replies`:`Bilibili ${e} (${a}) · ${t} views${r>0?` · ${r} ${o==="danmaku"?"danmaku":"comments"}`:""}`,syncedLabel:(e,a)=>`Synced ${e}: ${a}`,arrivalXCaption:e=>`@${e} · Gathering X starlight`,arrivalBiliCaption:(e,a)=>`Bilibili ${e} · ${a} · Gathering starlight`,xSyncedStatus:(e,a,t,i,r)=>`Synced @${e} · ${a} · ${t} likes · ${i} reposts · ${r} replies orbiting`,biliSyncedStatus:(e,a,t,i,r,o,s)=>s==="video-meta"?`Synced Bilibili ${e} · ${a} views · ${t} likes · ${i} shares · ${r} replies (comment texts restricted by Bilibili; hang a wish below)`:`Synced Bilibili ${e} · ${a} views · ${t} likes · ${i} shares · ${o} ${s==="danmaku"?"danmaku":"comments"} orbiting`,wishAddedStatus:e=>`"${e}" is now orbiting the tree as starlight ✧`,linkCopiedStatus:e=>`Link copied: ${e}`,shareXBound:e=>`Turned @${e}'s X post (views, likes, reposts & replies) into a 3D glowing particle Christmas tree ✦🎄`,shareBiliBound:e=>`Turned Bilibili video "${e}" into a 3D glowing particle Christmas tree ✦🎄`,shareDefault:"Built a 3D particle Christmas tree powered by X & Bilibili engagement — paste any link to turn views, likes, shares & replies into starlight ✦🎄",autoSyncedVideo:e=>`Auto-synced video · ${e} views`,demoComments:[{id:"demo-en-1",authorName:"Starlight",handle:"star_wanderer",avatarUrl:"",text:"Merry Christmas! May every quiet wish turn into starlight ✨",likes:128,createdTimestamp:0},{id:"demo-en-2",authorName:"Luna",handle:"luna_dev",avatarUrl:"",text:"Every like, share & reply becomes glowing stardust on this tree",likes:94,createdTimestamp:0},{id:"demo-en-3",authorName:"Aurora",handle:"aurora_sky",avatarUrl:"",text:"Wishing calm winter nights to everyone spinning this tree ❄️",likes:76,createdTimestamp:0},{id:"demo-en-4",authorName:"Nova",handle:"nova_pixel",avatarUrl:"",text:"Paste any X post or Bilibili video URL to light up the sky!",likes:62,createdTimestamp:0},{id:"demo-en-5",authorName:"Winter Note",handle:"winter_letter",avatarUrl:"",text:"Let our replies light up the northern aurora together ～",likes:51,createdTimestamp:0},{id:"demo-en-6",authorName:"Kira",handle:"kira_spark",avatarUrl:"",text:"Here is to shining even brighter in the new year ✦",likes:43,createdTimestamp:0}]},ja:{htmlLang:"ja",pageTitle:"星光のクリスマスツリー · X投稿やBilibili動画を3D粒子ツリーに",brandTitle:"星光のクリスマスツリー",defaultMeta:"X投稿・Bilibiliリンク対応 · 反応とコメントが星光に変わる",defaultSubtitle:"URLにX/Bilibiliリンクを追加、または下に貼り付けて同期",gestureHint:"ドラッグで360°回転 · スクロールで拡大縮小 · ダブルクリックでリセット",restoreUi:"✦ コントロールを表示",panelTitle:"X / Bilibili 星光シンク",inputPlaceholder:"X投稿やBilibili動画のURLを貼り付け (x.com / bilibili.com / BV)…",syncBtn:"同期",previewLabel:"エンゲージメント試算",viewsUnit:"回表示",wishPlaceholder:"願いごとを書いてツリーに星として飾る…",hangWishBtn:"星を飾る",copyLink:"リンクをコピー",shareOnX:"Xでシェア",tryLiveX:"X投稿を試す",tryBili:"Bilibiliを試す",closePanel:"パネルを閉じる",closeDetail:"コメント詳細を閉じる",switchLanguage:"言語を切替",switchThemeAria:"ツリースタイルを切替",themeSuffix:"テーマ",dockTrafficTitle:"X投稿・Bilibili動画を連携／粒子を調整",dockCommentsTitle:"コメント星光の表示切替",dockLiveTitle:"リアルタイム増加を再現",dockRotateTitle:"自動回転 (Space)",dockReplayTitle:"星雨の集束アニメーションを再生",dockPureTitle:"ピュア鑑賞モード (H)",starlightWishTag:"✧ 星光の願い",danmakuLabel:"弾幕",yourWishAuthor:"あなたの願い",yourWishHandle:"you",themes:{"aurora-prism":"オーロラプリズム","frost-crystal":"氷晶の雪夜","gilded-noel":"黄金ノエル","sakura-dream":"桜雪の夢","cyber-neon":"サイバーネオン"},stages:{firstSpark:"初星の芽生え",starlitTree:"星葉の輝き",bubbleHalo:"光泡のベール",stardustGalaxy:"星屑の銀河",auroraBloom:"オーロラの開花",fullRadiance:"満天の星輝",auroraRise:"極光の目覚め",fullAurora:"満天のオーロラ"},xMetricLabels:["表示 · 星葉","いいね · 光泡","リポスト · 星屑","返信 · オーロラ"],biliMetricLabels:["再生 · 星葉","いいね · 光泡","シェア · 星屑","コメント · 極光"],videoMetricLabels:["星葉","光泡","星屑","オーロラ"],xArrivalLabels:["表示","いいね","リポスト","返信"],biliArrivalLabels:["再生","いいね","シェア","コメント"],videoArrivalLabels:["星葉","光泡","星屑","オーロラ"],xPresets:["新芽","上昇","話題","大反響"],videoPresets:["微光","星葉","光泡","星屑","極光"],fetchingX:"X投稿のデータと返信を取得中…",fetchingBili:"Bilibili動画のデータを取得中…",loadingXStage:"X投稿の星光を集めています…",loadingBiliStage:"Bilibili動画の星光を集めています…",invalidUrl:"有効なX投稿またはBilibili動画のURL（BV / av / b23.tv）を入力してください。",xLoadFailed:"このX投稿を読み込めませんでした（非公開・削除または一時的な制限）。",biliLoadFailed:"このBilibili動画を読み込めませんでした。URLやBV番号をご確認ください。",classicPost:"クラシック投稿",liveStreamMeta:e=>`ライブ増加シミュレーション · ${e} 回表示`,liveStreamSub:"4層の星光粒子へリアルタイムに光が集まっています",xMeta:(e,a,t)=>`X @${e} · ${a} 表示${t>0?` · ${t} 件の返信が周回中`:""}`,biliMeta:(e,a,t,i,r,o)=>o==="video-meta"?`Bilibili ${e} (${a}) · ${t} 再生 · ${i} コメント`:`Bilibili ${e} (${a}) · ${t} 再生${r>0?` · ${r} 件の${o==="danmaku"?"弾幕":"コメント"}`:""}`,syncedLabel:(e,a)=>`同期済み ${e}：${a}`,arrivalXCaption:e=>`@${e} · Xの星光を集めています`,arrivalBiliCaption:(e,a)=>`Bilibili ${e} · ${a} · 動画の星光を集めています`,xSyncedStatus:(e,a,t,i,r)=>`@${e} を同期 · ${a} · いいね ${t} · リポスト ${i} · ${r} 件の返信が周回中`,biliSyncedStatus:(e,a,t,i,r,o,s)=>s==="video-meta"?`Bilibili ${e} を同期 · ${a} 再生 · いいね ${t} · シェア ${i} · コメント ${r}（Bilibiliの制限により本文取得不可・願いを追加できます）`:`Bilibili ${e} を同期 · ${a} 再生 · いいね ${t} · シェア ${i} · ${o} 件の${s==="danmaku"?"弾幕":"コメント"}が周回中`,wishAddedStatus:e=>`「${e}」が星光になってツリーを巡り始めました ✧`,linkCopiedStatus:e=>`リンクをコピーしました：${e}`,shareXBound:e=>`@${e} のX投稿（表示・いいね・リポスト・返信）を3D粒子クリスマスツリーにしました ✦🎄`,shareBiliBound:e=>`Bilibili動画「${e}」の再生数とコメントを3D粒子クリスマスツリーにしました ✦🎄`,shareDefault:"X投稿やBilibili動画のリアクションで輝く3D粒子クリスマスツリー ✦🎄 リンクを貼って試してみて！",autoSyncedVideo:e=>`動画を自動同期 · ${e} 回再生`,demoComments:[{id:"demo-ja-1",authorName:"星旅人",handle:"star_wanderer",avatarUrl:"",text:"メリークリスマス！静かな願いが星光になりますように ✨",likes:128,createdTimestamp:0},{id:"demo-ja-2",authorName:"Luna",handle:"luna_dev",avatarUrl:"",text:"いいねもリポストも返信も、すべてツリーの星屑に変わります",likes:94,createdTimestamp:0},{id:"demo-ja-3",authorName:"オーロラ",handle:"aurora_sky",avatarUrl:"",text:"ツリーを回すあなたに穏やかな冬の夜が訪れますように ❄️",likes:76,createdTimestamp:0},{id:"demo-ja-4",authorName:"Nova",handle:"nova_pixel",avatarUrl:"",text:"X投稿やBilibiliリンクを貼るだけで夜空が輝きます！",likes:62,createdTimestamp:0},{id:"demo-ja-5",authorName:"冬の手紙",handle:"winter_letter",avatarUrl:"",text:"みんなのコメントで北のオーロラを灯そう ～",likes:51,createdTimestamp:0},{id:"demo-ja-6",authorName:"Kira",handle:"kira_spark",avatarUrl:"",text:"新しい一年もさらにきらめきますように ✦",likes:43,createdTimestamp:0}]},ko:{htmlLang:"ko",pageTitle:"별빛 크리스마스 트리 · X 게시물과 Bilibili 영상을 3D 입자 트리로",brandTitle:"별빛 크리스마스 트리",defaultMeta:"X 게시물 · Bilibili 링크 지원 · 반응과 댓글이 별빛이 됩니다",defaultSubtitle:"URL 뒤에 X / Bilibili 링크를 붙이거나 아래에 붙여넣으세요",gestureHint:"드래그로 360° 회전 · 스크롤 확대/축소 · 더블클릭 초기화",restoreUi:"✦ 컨트롤 표시",panelTitle:"X · Bilibili 별빛 동기화",inputPlaceholder:"X 또는 Bilibili 링크 붙여넣기 (x.com / bilibili.com / BV)…",syncBtn:"동기화",previewLabel:"반응 에너지 미리보기",viewsUnit:"조회",wishPlaceholder:"트리에 띄울 겨울 소원을 적어보세요…",hangWishBtn:"소원 달기",copyLink:"링크 복사",shareOnX:"X에 공유",tryLiveX:"X 게시물 체험",tryBili:"Bilibili 체험",closePanel:"패널 닫기",closeDetail:"댓글 상세 닫기",switchLanguage:"언어 변경",switchThemeAria:"트리 스타일 변경",themeSuffix:"테마",dockTrafficTitle:"X / Bilibili 링크 연결 및 별빛 조절",dockCommentsTitle:"떠다니는 댓글 별빛 토글",dockLiveTitle:"실시간 성장 시뮬레이션",dockRotateTitle:"자동 회전 (Space)",dockReplayTitle:"별비 응집 애니메이션 다시 보기",dockPureTitle:"순수 감상 모드 (H)",starlightWishTag:"✧ 별빛 소원",danmakuLabel:"탄막",yourWishAuthor:"나의 소원",yourWishHandle:"you",themes:{"aurora-prism":"오로라 프리즘","frost-crystal":"빙정 설야","gilded-noel":"길디드 노엘","sakura-dream":"벚꽃 꿈결","cyber-neon":"사이버 네온"},stages:{firstSpark:"첫 별빛",starlitTree:"별잎 개화",bubbleHalo:"빛방울 후광",stardustGalaxy:"성운 은하",auroraBloom:"오로라 절정",fullRadiance:"만성 찬란",auroraRise:"오로라 여명",fullAurora:"가득한 오로라"},xMetricLabels:["조회 · 별잎","좋아요 · 빛방울","재게시 · 성운","답글 · 오로라"],biliMetricLabels:["재생 · 별잎","좋아요 · 빛방울","공유 · 성운","댓글 · 오로라"],videoMetricLabels:["별잎","빛방울","성운","오로라"],xArrivalLabels:["조회","좋아요","재게시","답글"],biliArrivalLabels:["재생","좋아요","공유","댓글"],videoArrivalLabels:["별잎","빛방울","성운","오로라"],xPresets:["새싹","상승","화제","초대형"],videoPresets:["미광","별잎","빛방울","은하","오로라"],fetchingX:"X 게시물 데이터와 답글을 불러오는 중…",fetchingBili:"Bilibili 영상 통계를 불러오는 중…",loadingXStage:"X 게시물 별빛을 모으는 중…",loadingBiliStage:"Bilibili 영상 별빛을 모으는 중…",invalidUrl:"유효한 X 게시물 또는 Bilibili 링크(BV / av / b23.tv)를 입력해 주세요.",xLoadFailed:"이 X 게시물을 불러올 수 없습니다(비공개, 삭제 또는 일시적 제한).",biliLoadFailed:"이 Bilibili 영상을 불러올 수 없습니다. 링크나 BV 번호를 확인해 주세요.",classicPost:"클래식 게시물",liveStreamMeta:e=>`실시간 별빛 성장 중 · ${e} 조회`,liveStreamSub:"실시간 반응이 4개 별빛 입자 층으로 흘러들고 있습니다",xMeta:(e,a,t)=>`X @${e} · ${a} 조회${t>0?` · 댓글 ${t}개 공전 중`:""}`,biliMeta:(e,a,t,i,r,o)=>o==="video-meta"?`Bilibili ${e} (${a}) · ${t} 재생 · 댓글 ${i}`:`Bilibili ${e} (${a}) · ${t} 재생${r>0?` · ${o==="danmaku"?"탄막":"댓글"} ${r}개`:""}`,syncedLabel:(e,a)=>`${e} 동기화됨: ${a}`,arrivalXCaption:e=>`@${e} · X 별빛을 모으는 중`,arrivalBiliCaption:(e,a)=>`Bilibili ${e} · ${a} · 영상 별빛을 모으는 중`,xSyncedStatus:(e,a,t,i,r)=>`@${e} 동기화 완료 · ${a} · 좋아요 ${t} · 재게시 ${i} · 답글 ${r}개`,biliSyncedStatus:(e,a,t,i,r,o,s)=>s==="video-meta"?`Bilibili ${e} 동기화 완료 · ${a} 재생 · 좋아요 ${t} · 공유 ${i} · 댓글 ${r} (Bilibili 제한으로 댓글 본문 미표시 · 아래에 소원을 달아보세요)`:`Bilibili ${e} 동기화 완료 · ${a} 재생 · 좋아요 ${t} · 공유 ${i} · ${s==="danmaku"?"탄막":"댓글"} ${o}개`,wishAddedStatus:e=>`"${e}" 소원이 별빛이 되어 트리를 돕니다 ✧`,linkCopiedStatus:e=>`링크가 복사되었습니다: ${e}`,shareXBound:e=>`@${e}님의 X 게시물(조회수·좋아요·재게시·답글)을 3D 입자 크리스마스 트리로 만들었어요 ✦🎄`,shareBiliBound:e=>`Bilibili 영상 "${e}"을 3D 별빛 입자 크리스마스 트리로 만들었어요 ✦🎄`,shareDefault:"X 게시물과 Bilibili 영상 반응으로 빛나는 3D 입자 크리스마스 트리 ✦🎄 링크를 붙여넣어 보세요!",autoSyncedVideo:e=>`영상 자동 동기화 · ${e} 재생`,demoComments:[{id:"demo-ko-1",authorName:"별빛 여행자",handle:"star_wanderer",avatarUrl:"",text:"메리 크리스마스! 모든 조용한 소원이 별빛이 되길 ✨",likes:128,createdTimestamp:0},{id:"demo-ko-2",authorName:"Luna",handle:"luna_dev",avatarUrl:"",text:"좋아요와 공유, 댓글 하나하나가 트리 위 반짝이는 성운이 돼요",likes:94,createdTimestamp:0},{id:"demo-ko-3",authorName:"오로라",handle:"aurora_sky",avatarUrl:"",text:"이 트리를 돌리는 모든 분께 포근한 겨울밤이 함께하길 ❄️",likes:76,createdTimestamp:0},{id:"demo-ko-4",authorName:"Nova",handle:"nova_pixel",avatarUrl:"",text:"X 게시물이나 Bilibili 링크만 붙여넣으면 별빛 하늘이 열립니다!",likes:62,createdTimestamp:0},{id:"demo-ko-5",authorName:"겨울 편지",handle:"winter_letter",avatarUrl:"",text:"우리의 댓글로 북극 오로라를 함께 밝혀요 ～",likes:51,createdTimestamp:0},{id:"demo-ko-6",authorName:"Kira",handle:"kira_spark",avatarUrl:"",text:"새해에도 더 눈부시게 빛나기를 ✦",likes:43,createdTimestamp:0}]},es:{htmlLang:"es",pageTitle:"Árbol de Luz Estelar · Convierte Posts de X o Videos de Bilibili en un Árbol 3D",brandTitle:"Árbol Estelar",defaultMeta:"Añade un enlace de X o Bilibili · Convierte reacciones y respuestas en estrellas",defaultSubtitle:"Añade un enlace de X o Bilibili a la URL, o pégalo abajo",gestureHint:"Arrastra para girar 360° · Rueda para zoom · Doble clic para centrar",restoreUi:"✦ Mostrar controles",panelTitle:"Sincronizar X y Bilibili",inputPlaceholder:"Pega un enlace de X o Bilibili (x.com / bilibili.com / BV)…",syncBtn:"Sincronizar",previewLabel:"Vista previa de energía",viewsUnit:"vistas",wishPlaceholder:"Escribe un deseo para que orbite en el árbol…",hangWishBtn:"Colgar deseo",copyLink:"Copiar enlace",shareOnX:"Compartir en X",tryLiveX:"Probar post de X",tryBili:"Probar Bilibili",closePanel:"Cerrar panel",closeDetail:"Cerrar detalle",switchLanguage:"Cambiar idioma",switchThemeAria:"Cambiar estilo del árbol",themeSuffix:"tema",dockTrafficTitle:"Vincular X / Bilibili o ajustar intensidad",dockCommentsTitle:"Mostrar u ocultar comentarios en órbita",dockLiveTitle:"Simular crecimiento en vivo",dockRotateTitle:"Rotación automática (Espacio)",dockReplayTitle:"Repetir lluvia de estrellas",dockPureTitle:"Vista pura (H)",starlightWishTag:"✧ Deseo estelar",danmakuLabel:"Danmaku",yourWishAuthor:"Tu deseo",yourWishHandle:"tú",themes:{"aurora-prism":"Prisma Aurora","frost-crystal":"Cristal Helado","gilded-noel":"Navidad Dorada","sakura-dream":"Sueño Sakura","cyber-neon":"Neón Ciber"},stages:{firstSpark:"Primera Chispa",starlitTree:"Árbol Estrellado",bubbleHalo:"Halo de Burbujas",stardustGalaxy:"Galaxia Estelar",auroraBloom:"Aurora en Flor",fullRadiance:"Resplandor Total",auroraRise:"Alba Boreal",fullAurora:"Aurora Plena"},xMetricLabels:["Vistas · Estrellas","Me gusta · Halo","Reposts · Polvo","Respuestas · Cielo"],biliMetricLabels:["Vistas · Estrellas","Me gusta · Halo","Compartidos · Polvo","Comentarios · Cielo"],videoMetricLabels:["Estrellas","Burbujas","Polvo","Aurora"],xArrivalLabels:["Vistas","Me gusta","Reposts","Respuestas"],biliArrivalLabels:["Vistas","Me gusta","Compartidos","Comentarios"],videoArrivalLabels:["Estrellas","Burbujas","Polvo","Aurora"],xPresets:["Inicio","Subida","Viral","Mega"],videoPresets:["Chispa","Estrellas","Halo","Galaxia","Aurora"],fetchingX:"Obteniendo métricas y respuestas de X…",fetchingBili:"Obteniendo datos de Bilibili…",loadingXStage:"Reuniendo luz estelar de X…",loadingBiliStage:"Reuniendo luz estelar de Bilibili…",invalidUrl:"Ingresa un enlace válido de X o Bilibili (bilibili.com, BV, av o b23.tv).",xLoadFailed:"No se pudo cargar este post de X (privado, eliminado o con límite temporal).",biliLoadFailed:"No se pudo cargar este video de Bilibili. Verifica el enlace o código BV.",classicPost:"post clásico",liveStreamMeta:e=>`Crecimiento en vivo · ${e} vistas`,liveStreamSub:"Simulando tráfico en vivo fluyendo hacia las 4 capas de partículas",xMeta:(e,a,t)=>`X @${e} · ${a} vistas${t>0?` · ${t} en órbita`:""}`,biliMeta:(e,a,t,i,r,o)=>o==="video-meta"?`Bilibili ${e} (${a}) · ${t} vistas · ${i} comentarios`:`Bilibili ${e} (${a}) · ${t} vistas${r>0?` · ${r} ${o==="danmaku"?"danmaku":"comentarios"}`:""}`,syncedLabel:(e,a)=>`Sincronizado ${e}: ${a}`,arrivalXCaption:e=>`@${e} · Reuniendo luz estelar de X`,arrivalBiliCaption:(e,a)=>`Bilibili ${e} · ${a} · Reuniendo luz estelar`,xSyncedStatus:(e,a,t,i,r)=>`@${e} · ${a} · ${t} me gusta · ${i} reposts · ${r} respuestas en órbita`,biliSyncedStatus:(e,a,t,i,r,o,s)=>s==="video-meta"?`Bilibili ${e} · ${a} vistas · ${t} me gusta · ${i} compartidos · ${r} comentarios (textos restringidos por Bilibili; cuelga un deseo abajo)`:`Bilibili ${e} · ${a} vistas · ${t} me gusta · ${i} compartidos · ${o} ${s==="danmaku"?"danmaku":"comentarios"}`,wishAddedStatus:e=>`"${e}" ahora orbita en el árbol como luz estelar ✧`,linkCopiedStatus:e=>`Enlace copiado: ${e}`,shareXBound:e=>`Convertí el post de @${e} en un árbol de Navidad 3D de partículas brillantes ✦🎄`,shareBiliBound:e=>`Convertí el video de Bilibili "${e}" en un árbol de Navidad 3D de partículas estelares ✦🎄`,shareDefault:"Convierte cualquier enlace de X o Bilibili en un árbol de Navidad 3D de luz estelar ✦🎄",autoSyncedVideo:e=>`Video sincronizado · ${e} vistas`,demoComments:[{id:"demo-es-1",authorName:"Luz Estelar",handle:"star_wanderer",avatarUrl:"",text:"¡Feliz Navidad! Que cada deseo silencioso se vuelva luz de estrellas ✨",likes:128,createdTimestamp:0},{id:"demo-es-2",authorName:"Luna",handle:"luna_dev",avatarUrl:"",text:"Cada me gusta, compartido y respuesta brilla en este árbol",likes:94,createdTimestamp:0},{id:"demo-es-3",authorName:"Aurora",handle:"aurora_sky",avatarUrl:"",text:"Noches tranquilas de invierno para quienes hacen girar este árbol ❄️",likes:76,createdTimestamp:0},{id:"demo-es-4",authorName:"Nova",handle:"nova_pixel",avatarUrl:"",text:"¡Pega cualquier enlace de X o Bilibili para encender la aurora!",likes:62,createdTimestamp:0},{id:"demo-es-5",authorName:"Nota de Invierno",handle:"winter_letter",avatarUrl:"",text:"Iluminemos juntos la aurora boreal con nuestros deseos ～",likes:51,createdTimestamp:0},{id:"demo-es-6",authorName:"Kira",handle:"kira_spark",avatarUrl:"",text:"Por brillar aún más fuerte en el año nuevo ✦",likes:43,createdTimestamp:0}]}},y={stars:1e4,bubbles:2e4,stardust:4e4,aurora:3e4},Ea=y.stars+y.bubbles+y.stardust+y.aurora,W={views:25e3,likes:1500,reposts:300,replies:80},La=[{label:"Spark",views:500},{label:"Stars",views:9800},{label:"Halo",views:28e3},{label:"Galaxy",views:66e3},{label:"Aurora",views:97002}],$a=[{label:"New",metrics:{views:320,likes:18,reposts:5,replies:4}},{label:"Rising",metrics:{views:6800,likes:420,reposts:76,replies:24}},{label:"Viral",metrics:{views:48e3,likes:2600,reposts:420,replies:96}},{label:"Mega",metrics:{views:32e4,likes:12800,reposts:2400,replies:580}}];function Fe(e,a){if(e<=0)return 0;const t=Math.min(1,e/a);return Math.min(1,Math.max(.035,Math.pow(t,.56)))}function Nt(e){const a=Math.max(0,Math.floor(Number.isFinite(e.views)?e.views:0)),t=Math.max(0,Math.floor(Number.isFinite(e.likes)?e.likes:0)),i=Math.max(0,Math.floor(Number.isFinite(e.reposts)?e.reposts:0)),r=Math.max(0,Math.floor(Number.isFinite(e.replies)?e.replies:0)),o=a>0?a:Math.max(t*18+i*40+r*30,0),s=Fe(o,W.views),l=Fe(t,W.likes),u=Fe(i,W.reposts),m=Fe(r,W.replies),n=Math.round(s*y.stars),h=Math.round(l*y.bubbles),c=Math.round(u*y.stardust),d=Math.round(m*y.aurora),f=o/W.views+t/W.likes+i/W.reposts+r/W.replies,b=Math.min(1,Math.max(0,(f-4)/8));let g=0,v="firstSpark",A="First Spark";r>0&&m>=.72?(g=3,v=b>.2?"fullRadiance":"auroraBloom",A=b>.2?"Full Radiance":"Aurora Bloom"):i>0&&u>=.45?(g=2,v="stardustGalaxy",A="Stardust Galaxy"):t>0&&l>=.3?(g=1,v="bubbleHalo",A="Bubble Halo"):o>=1500&&(g=0,v="starlitTree",A="Starlit Tree");const k=e.platform==="bilibili"?"bilibili":"x";return{mode:k,views:o,metricValues:[o,t,i,r],metricLabels:k==="bilibili"?["Views · Stars","Likes · Halo","Shares · Dust","Replies · Sky"]:["Views · Stars","Likes · Halo","Reposts · Dust","Replies · Sky"],stars:n,starsMax:y.stars,bubbles:h,bubblesMax:y.bubbles,stardust:c,stardustMax:y.stardust,aurora:d,auroraMax:y.aurora,starsProgress:s,bubblesProgress:l,stardustProgress:u,auroraProgress:m,overdrive:b,activeTier:g,stageKey:v,stageLabel:A}}function Ra(e){const a=Math.max(0,Math.floor(Number.isFinite(e)?e:0)),t=Math.min(a,y.stars),i=Math.max(0,a-y.stars),r=Math.min(i,y.bubbles),o=Math.max(0,i-y.bubbles),s=Math.min(o,y.stardust),l=Math.max(0,o-y.stardust),u=Math.min(l,y.aurora),m=Math.min(1,Math.max(0,a-Ea)/1e5);let n=0,h="firstSpark",c="First Spark";return a>=7e4?(n=3,h=a>=1e5?"fullAurora":"auroraRise",c=a>=1e5?"Full Aurora":"Aurora Rise"):a>=3e4?(n=2,h="stardustGalaxy",c="Stardust Galaxy"):a>=1e4?(n=1,h="bubbleHalo",c="Bubble Halo"):a>=3e3&&(n=0,h="starlitTree",c="Starlit Tree"),{mode:"video",views:a,metricValues:[t,r,s,u],metricLabels:["Stars","Bubbles","Stardust","Aurora"],stars:t,starsMax:y.stars,bubbles:r,bubblesMax:y.bubbles,stardust:s,stardustMax:y.stardust,aurora:u,auroraMax:y.aurora,starsProgress:t/y.stars,bubblesProgress:r/y.bubbles,stardustProgress:s/y.stardust,auroraProgress:u/y.aurora,overdrive:m,activeTier:n,stageKey:h,stageLabel:c}}const je=Math.log10(10),_t=Math.log10(15e4);function Ia(e){const a=Math.max(10,Math.min(15e4,e)),t=(Math.log10(a)-je)/(_t-je);return Math.round(t*1e3)}function Na(e){const a=Math.max(0,Math.min(1,e/1e3)),t=Math.pow(10,je+a*(_t-je));return t<100?Math.round(t):t<1e3?Math.round(t/10)*10:t<1e4?Math.round(t/50)*50:Math.round(t/100)*100}const _a="";function Va(){return typeof window>"u"?!1:/(^|\.)(bilibili\.com|bilibilitoy\.com)$/i.test(window.location.hostname)}function Vt(){if(typeof window>"u"||!Va())return null;const e=window.toy;return!e||typeof e!="object"?null:e}function Ut(e){if(!e)return[];if(Array.isArray(e))return e;if(typeof e=="object"){const a=e;for(const t of["videos","list","items","archives","data"]){const i=a[t];if(Array.isArray(i))return i;if(i&&typeof i=="object"){const r=Ut(i);if(r.length>0)return r}}}return[]}function Ua(e,a=""){const t=e.bvid||(e.aid?`av${e.aid}`:""),i=Number(e.stat?.view??e.stat?.play??e.view??e.play??0);return!t&&!Number.isFinite(i)?null:{bvid:t||"author-video",title:e.title||t||"Linked Video",author:a,views:Math.max(0,Math.floor(Number.isFinite(i)?i:0)),likes:Number(e.stat?.like??e.like??0)||0,coins:Number(e.stat?.coin??e.coin??0)||0,source:"toy-sdk"}}async function Fa(e){const a=Vt();if(!a)return null;let t="";try{const i=await a.getAuthorProfile?.();t=i?.name||i?.uname||""}catch{}if(a.getAuthorVideoRange)try{const i=Math.floor(Date.now()/1e3),r=i-360*24*60*60,o=await a.getAuthorVideoRange({start:r,end:i}),s=Ut(o);if(s.length>0){const l=[...s].sort((h,c)=>Number(c.pubdate??c.created??0)-Number(h.pubdate??h.created??0)),m=l.find(h=>/christmas|starlight|tree|圣诞|星愿/i.test(h.title||""))??l[0],n=Ua(m,t);if(n)return n}}catch{return null}return null}const Xa=`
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
`,Da=`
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
`,za=`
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
`,Ha=`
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
`,Oa=`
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
`,Wa=`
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
`,ja=`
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
`,Ga=`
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
`,qa=`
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
`,Ka=`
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
`,Ya=`
  varying vec3 vWorldDir;
  void main() {
    vWorldDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Ja=`
  uniform vec3 uCenterColor;
  uniform vec3 uEdgeColor;
  varying vec3 vWorldDir;

  void main() {
    float horizon = 1.0 - clamp(abs(vWorldDir.y), 0.0, 1.0);
    float radial = smoothstep(0.0, 1.0, pow(max(horizon, 0.0001), 1.6));
    vec3 col = mix(uEdgeColor, uCenterColor, radial * 0.75);
    gl_FragColor = vec4(col, 1.0);
  }
`,Za=`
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
`,Qa=`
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
`,R=y.stars,se=y.bubbles,j=y.stardust,Ae=220,Bt=360,G=-2.02,le=4.52,ei=G+le;function be(e){let a=e>>>0;return()=>{a|=0,a=a+1831565813|0;let t=Math.imul(a^a>>>15,1|a);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Qe(e){const a=Math.max(1e-6,e()),t=e();return Math.sqrt(-2*Math.log(a))*Math.cos(2*Math.PI*t)}function ti(){const a=document.createElement("canvas");a.width=128,a.height=128;const t=a.getContext("2d"),i=128/2;t.clearRect(0,0,128,128),t.translate(i,i);const r=t.createRadialGradient(0,0,2,0,0,i*.85);r.addColorStop(0,"rgba(255,255,255,0.45)"),r.addColorStop(.45,"rgba(225,242,255,0.14)"),r.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=r,t.beginPath(),t.arc(0,0,i*.85,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(255,255,255,0.95)",t.lineCap="round";const o=i*.72;for(let l=0;l<6;l++){t.save(),t.rotate(l*Math.PI/3),t.lineWidth=3.2,t.beginPath(),t.moveTo(0,0),t.lineTo(0,-o),t.stroke(),t.lineWidth=2.4;const u=o*.25;t.beginPath(),t.moveTo(-u*.72,-20.275199999999998-u*.65),t.lineTo(0,-20.275199999999998),t.lineTo(u*.72,-20.275199999999998-u*.65),t.stroke(),t.lineWidth=2;const m=o*.19;t.beginPath(),t.moveTo(-m*.72,-33.1776-m*.65),t.lineTo(0,-33.1776),t.lineTo(m*.72,-33.1776-m*.65),t.stroke(),t.restore()}t.fillStyle="#ffffff",t.beginPath(),t.arc(0,0,4.2,0,Math.PI*2),t.fill();const s=new Aa(a);return s.needsUpdate=!0,s}function ke(e){const a=Math.max(0,Math.min(1,e)),t=2.02*Math.pow(1-a,.88)+.04,i=Math.exp(-a*9.5)*.18,r=1+.045*Math.sin(a*Math.PI*6.5);return(t+i)*r}function et(e){return{starPalette:e.starPalette.map(a=>new $(a)),bubbleLow:new $(e.bubbleLow),bubbleHigh:new $(e.bubbleHigh),dustCore:new $(e.dustCore),dustOuter:new $(e.dustOuter),auroraPrimary:new $(e.auroraPrimary),auroraSecondary:new $(e.auroraSecondary),topperCore:new $(e.topperCore),topperHalo:new $(e.topperHalo),bgCenter:new $(e.bgCenter),bgEdge:new $(e.bgEdge),snowTint:new $(e.snowTint),bloomStrength:e.bloomStrength}}class ai{container;renderer;scene;camera;controls;composer;bloomPass;clock=new na;treeGroup=new ca;starMaterial;bubbleMaterial;dustMaterial;auroraMaterials=[];topperMaterial;skyMaterial;snowMaterial;snowGeometry;snowVelocities;snowPhases;commentPoints=null;commentMaterial;commentAnchors=[];commentProjectionCb=null;commentsVisible=!0;tmpWorldPos=new re;tmpViewPos=new re;tmpCenterView=new re;tmpProjPos=new re;currentColors;targetColors;currentProgress={stars:0,bubbles:0,stardust:0,aurora:0,overdrive:0};targetProgress={stars:1,bubbles:1,stardust:1,aurora:1,overdrive:0};arrivalActive=!1;arrivalElapsed=0;arrivalDuration=4.6;arrivalValue=1;arrivalCb=null;defaultCamPos=new re(0,1.02,11.45);defaultTarget=new re(0,.05,0);cameraResetting=!1;autoRotateEnabled=!0;userDragging=!1;rafId=0;disposed=!1;constructor(a,t,i,r=!1){this.container=a,this.currentColors=et(t),this.targetColors=et(t),this.arrivalValue=r?0:1;const o=a.clientWidth||window.innerWidth,s=a.clientHeight||window.innerHeight,l=Math.min(window.devicePixelRatio||1,2);this.renderer=new ua({antialias:!0,powerPreference:"high-performance",alpha:!1}),this.renderer.setSize(o,s),this.renderer.setPixelRatio(l),this.renderer.toneMapping=da,this.renderer.toneMappingExposure=1.05,this.renderer.outputColorSpace=ma,a.appendChild(this.renderer.domElement),this.scene=new ha,this.scene.background=new $("#040508"),this.camera=new fa(42,o/s,.1,120),this.camera.position.copy(this.defaultCamPos),this.controls=new pa(this.camera,this.renderer.domElement),this.controls.target.copy(this.defaultTarget),this.controls.enableDamping=!0,this.controls.dampingFactor=.055,this.controls.enablePan=!1,this.controls.rotateSpeed=.72,this.controls.zoomSpeed=.75,this.controls.minDistance=5.2,this.controls.maxDistance=15.5,this.controls.minPolarAngle=.56,this.controls.maxPolarAngle=1.72,this.controls.autoRotate=!1,this.controls.addEventListener("start",()=>{this.userDragging=!0,this.cameraResetting=!1}),this.controls.addEventListener("end",()=>{this.userDragging=!1}),this.composer=new ba(this.renderer),this.composer.setPixelRatio(l),this.composer.setSize(o,s),this.composer.addPass(new va(this.scene,this.camera)),this.bloomPass=new ga(new wa(o,s),t.bloomStrength,.52,.66),this.composer.addPass(this.bloomPass),this.composer.addPass(new ya),this.buildSkyBackdrop(),this.buildBackgroundStars(),this.buildAuroraCurtains(),this.scene.add(this.treeGroup),this.treeGroup.position.y=.28,this.buildStardustBase(),this.buildStarTree(l),this.buildBubbleHalo(l),this.buildCommentParticles(l),this.buildApexTopper(),this.buildSnowflakes(),this.setBreakdown(i,!0),this.syncUniformsImmediate(),window.addEventListener("resize",this.handleResize),this.renderer.domElement.addEventListener("dblclick",this.resetCamera),this.animate()}buildSkyBackdrop(){const a=new xa(48,32,24);this.skyMaterial=new oe({vertexShader:Ya,fragmentShader:Ja,side:Ca,depthWrite:!1,uniforms:{uCenterColor:{value:this.currentColors.bgCenter.clone()},uEdgeColor:{value:this.currentColors.bgEdge.clone()}}});const t=new Je(a,this.skyMaterial);t.renderOrder=-10,this.scene.add(t)}buildBackgroundStars(){const a=be(99107),t=new Float32Array(Bt*3);for(let s=0;s<Bt;s++){const l=a()*Math.PI*2,u=Math.acos(2*a()-1),m=24+a()*14;t[s*3]=m*Math.sin(u)*Math.cos(l),t[s*3+1]=m*Math.cos(u),t[s*3+2]=m*Math.sin(u)*Math.sin(l)}const i=new fe;i.setAttribute("position",new x(t,3));const r=new At({color:14412542,size:.085,transparent:!0,opacity:.34,depthWrite:!1,blending:H}),o=new pe(i,r);o.renderOrder=-8,this.scene.add(o)}buildAuroraCurtains(){const a=[{radius:15.5,yBottom:2.95,height:6.4,seed:1.2,arcStart:-Math.PI*1.15,arcLen:Math.PI*1.85},{radius:18.2,yBottom:3.3,height:7.2,seed:4.7,arcStart:-Math.PI*.45,arcLen:Math.PI*1.95},{radius:21,yBottom:2.7,height:7.8,seed:8.3,arcStart:Math.PI*.15,arcLen:Math.PI*1.85}];for(const t of a){const i=new Pa(t.radius*.94,t.radius,t.height,128,12,!0,t.arcStart,t.arcLen);i.translate(0,t.yBottom+t.height*.5,0);const r=new oe({vertexShader:ja,fragmentShader:Ga,transparent:!0,depthWrite:!1,side:Sa,blending:H,uniforms:{uTime:{value:0},uIntensity:{value:0},uSeed:{value:t.seed},uColorA:{value:this.currentColors.auroraPrimary.clone()},uColorB:{value:this.currentColors.auroraSecondary.clone()}}}),o=new Je(i,r);o.renderOrder=-5,this.auroraMaterials.push(r),this.scene.add(o)}}buildStarTree(a){const t=be(20261225),i=new Float32Array(R*3),r=new Float32Array(R*3),o=new Float32Array(R),s=new Float32Array(R),l=new Float32Array(R),u=new Float32Array(R),m=new Float32Array(R),n=new Float32Array(R),h=new Float32Array(R),c=.6180339887498949,d=Math.floor(R*.77),f=Math.floor(R*.89);for(let v=0;v<R;v++){o[v]=(v*c+t()*.015)%1;let A=0,k=0,T=0,E=0,ae=14,z=0;if(v<d){const N=v%2,L=t(),M=1-Math.pow(1-L,.72),X=ke(M),Ve=M*Math.PI*2*5.25+N*Math.PI,Ue=.27*(1-.52*M)+.055,oa=.18*(1-.46*M)+.04,Pt=Math.pow(t(),.62),St=t()*Math.PI*2,sa=M<.08?Math.pow((.08-M)/.08,1.5)*.22:0,Mt=Math.max(.02,X+Math.cos(St)*Ue*Pt+sa),la=(t()-.5)*.16,Ye=Ve+la;A=Math.cos(Ye)*Mt,T=Math.sin(Ye)*Mt,k=G+M*le+Math.sin(St)*oa*Pt,E=(M*2.05+N*.48+Ye/(Math.PI*2)*.07+(t()-.5)*.04)%1,E<0&&(E+=1),ae=(10.5+t()*11.5)*(1.06-.25*M),z=0}else if(v<f){const N=t(),L=1-Math.pow(1-N,.76),X=ke(L)*(.34+t()*.52),ie=t()*Math.PI*2;A=Math.cos(ie)*X,T=Math.sin(ie)*X,k=G+L*le+(t()-.5)*.14,E=(L*2.05+ie/(Math.PI*2)*.22)%1,ae=(9.5+t()*10)*(1.02-.24*L),z=0}else{const N=v%2,L=t(),M=1-Math.pow(1-L,.78),X=ke(M),Ve=M*Math.PI*2*5.25+N*Math.PI+(t()-.5)*.34,Ue=X*(.94+t()*.22);A=Math.cos(Ve)*Ue,T=Math.sin(Ve)*Ue,k=G+M*le+(t()-.5)*.2,E=(M*2.05+N*.48+(t()-.5)*.06)%1,E<0&&(E+=1),ae=(18+t()*17)*(1.05-.24*M),z=1}i[v*3]=A,i[v*3+1]=k,i[v*3+2]=T,s[v]=ae,l[v]=E;const Ie=(t()-.5)*9.8,Ne=(t()-.5)*5.8;r[v*3]=Ie,r[v*3+1]=4.5+t()*3.4,r[v*3+2]=Ne,u[v]=t(),m[v]=(t()-.5)*.48,n[v]=z;const _e=Math.max(0,Math.min(1,(k-G)/le));h[v]=_e*.22+t()*.24}const b=new fe;b.setAttribute("position",new x(i,3)),b.setAttribute("aStartPos",new x(r,3)),b.setAttribute("aOrder",new x(o,1)),b.setAttribute("aSize",new x(s,1)),b.setAttribute("aColorT",new x(l,1)),b.setAttribute("aPhase",new x(u,1)),b.setAttribute("aRot",new x(m,1)),b.setAttribute("aHero",new x(n,1)),b.setAttribute("aFallDelay",new x(h,1)),this.starMaterial=new oe({vertexShader:Xa,fragmentShader:Da,transparent:!0,depthWrite:!1,blending:H,uniforms:{uTime:{value:0},uPixelRatio:{value:a},uFillProgress:{value:1},uArrival:{value:1},uOverdrive:{value:0},uPalette:{value:this.currentColors.starPalette.map(v=>v.clone())}}});const g=new pe(b,this.starMaterial);g.renderOrder=2,this.treeGroup.add(g)}buildBubbleHalo(a){const t=be(417892),i=new Float32Array(se*3),r=new Float32Array(se),o=new Float32Array(se),s=new Float32Array(se),l=new Float32Array(se),u=new Float32Array(se),m=.6180339887498949;for(let c=0;c<se;c++){r[c]=(c*m+t()*.012)%1;const d=t(),f=1-Math.pow(1-d,.76),b=ke(f),g=Math.pow(t(),.42),v=.98+g*(.44+.3*f),A=.1+.28*Math.sin(f*Math.PI),k=b*v+A*g,T=t()*Math.PI*2;i[c*3]=Math.cos(T)*k,i[c*3+1]=G-.04+f*(le+.28)+(t()-.5)*.22,i[c*3+2]=Math.sin(T)*k,o[c]=4.6+Math.pow(t(),1.5)*11.8,s[c]=f,l[c]=t(),u[c]=t()}const n=new fe;n.setAttribute("position",new x(i,3)),n.setAttribute("aOrder",new x(r,1)),n.setAttribute("aSize",new x(o,1)),n.setAttribute("aHeightT",new x(s,1)),n.setAttribute("aPhase",new x(l,1)),n.setAttribute("aDrift",new x(u,1)),this.bubbleMaterial=new oe({vertexShader:za,fragmentShader:Ha,transparent:!0,depthWrite:!1,blending:H,uniforms:{uTime:{value:0},uPixelRatio:{value:a},uFillProgress:{value:1},uArrival:{value:1},uColorLow:{value:this.currentColors.bubbleLow.clone()},uColorHigh:{value:this.currentColors.bubbleHigh.clone()}}});const h=new pe(n,this.bubbleMaterial);h.renderOrder=3,this.treeGroup.add(h)}buildStardustBase(){const a=be(883127),t=new Float32Array(j*3),i=new Float32Array(j),r=new Float32Array(j),o=new Float32Array(j),s=new Float32Array(j),l=new Float32Array(j),u=.6180339887498949,m=Math.floor(j*.56);for(let c=0;c<j;c++){i[c]=(c*u+a()*.01)%1;let d=0,f=0,b=0,g=.4;if(c<m){const v=c%2,A=a();d=1.32+Math.pow(A,.72)*2.45;const k=v*Math.PI+2.45*Math.log(d*.78+.52),T=Qe(a)*(.14+.14*A);f=k+T,b=Qe(a)*.045;const E=Math.sin(Math.min(1,Math.max(0,(d-1.3)/2.45))*Math.PI);g=Math.max(.2,Math.min(1,.55+E*.45-Math.abs(T)*.7))}else{d=.58+Math.pow(a(),.62)*3.55,f=a()*Math.PI*2;const v=.5+.5*Math.cos(2*(f-2.45*Math.log(d*.78+.52)));b=Qe(a)*(.065+d*.014),g=.18+v*.46}t[c*3]=Math.cos(f)*d,t[c*3+1]=G-.16+b,t[c*3+2]=Math.sin(f)*d,r[c]=2.6+Math.pow(a(),1.8)*6.8+g*2.2,o[c]=g,s[c]=a(),l[c]=d}const n=new fe;n.setAttribute("position",new x(t,3)),n.setAttribute("aOrder",new x(i,1)),n.setAttribute("aSize",new x(r,1)),n.setAttribute("aArmStrength",new x(o,1)),n.setAttribute("aPhase",new x(s,1)),n.setAttribute("aRadius",new x(l,1)),this.dustMaterial=new oe({vertexShader:Oa,fragmentShader:Wa,transparent:!0,depthWrite:!1,blending:H,uniforms:{uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uFillProgress:{value:1},uArrival:{value:1},uColorCore:{value:this.currentColors.dustCore.clone()},uColorOuter:{value:this.currentColors.dustOuter.clone()}}});const h=new pe(n,this.dustMaterial);h.renderOrder=1,this.treeGroup.add(h)}buildCommentParticles(a){this.commentMaterial=new oe({vertexShader:Za,fragmentShader:Qa,transparent:!0,depthWrite:!1,blending:H,uniforms:{uTime:{value:0},uPixelRatio:{value:a},uArrival:{value:1},uCoreColor:{value:this.currentColors.topperCore.clone()},uHaloColor:{value:this.currentColors.topperHalo.clone()}}})}setComments(a){if(this.commentPoints&&(this.treeGroup.remove(this.commentPoints),this.commentPoints.geometry.dispose(),this.commentPoints=null),this.commentAnchors=[],!a.length){this.commentProjectionCb?.([]);return}const t=a.slice(0,48),i=be(739103+t.length*131),r=Math.PI*(3-Math.sqrt(5)),o=t.map(b=>{const g=Math.min(40,Math.max(12,Math.floor(b.text.length*.7))),v=Math.min(18,Math.floor(Math.sqrt(Math.max(0,b.likes))));return 1+g+v}),s=o.reduce((b,g)=>b+g,0),l=new Float32Array(s*3),u=new Float32Array(s),m=new Float32Array(s),n=new Float32Array(s),h=new Float32Array(s),c=.6180339887498949;let d=0;for(let b=0;b<t.length;b++){const g=t[b],A=.14+(t.length===1?.52:(b*c+.13)%1)*.72,k=ke(A),T=b*r+.45,E=k*1.12+.24+b%3*.08,ae=Math.cos(T)*E,z=G+A*le,Ie=Math.sin(T)*E,Ne=i();this.commentAnchors.push({comment:g,localPos:new re(ae,z,Ie),phase:Ne,slotIndex:b}),l[d*3]=ae,l[d*3+1]=z,l[d*3+2]=Ie,u[d]=24+Math.min(14,Math.sqrt(Math.max(0,g.likes))*1.6),m[d]=Ne,n[d]=1,h[d]=.65+i()*.35,d++;const _e=o[b]-1;for(let N=0;N<_e;N++){const L=(N+1)/_e,M=T-L*.42+(i()-.5)*.14,X=E+(i()-.5)*(.14+L*.16),ie=z+(i()-.5)*(.14+L*.12)-L*.04;l[d*3]=Math.cos(M)*X,l[d*3+1]=ie,l[d*3+2]=Math.sin(M)*X,u[d]=(3.4+i()*5.2)*(1.15-L*.48),m[d]=i(),n[d]=0,h[d]=i()*.85,d++}}const f=new fe;f.setAttribute("position",new x(l,3)),f.setAttribute("aSize",new x(u,1)),f.setAttribute("aPhase",new x(m,1)),f.setAttribute("aIsCore",new x(n,1)),f.setAttribute("aColorMix",new x(h,1)),this.commentPoints=new pe(f,this.commentMaterial),this.commentPoints.renderOrder=4,this.treeGroup.add(this.commentPoints)}setCommentProjectionCallback(a){this.commentProjectionCb=a}setCommentsVisible(a){this.commentsVisible=a,a||this.commentProjectionCb?.([])}buildApexTopper(){const a=new Ma(1,1);this.topperMaterial=new oe({vertexShader:qa,fragmentShader:Ka,transparent:!0,depthWrite:!1,blending:H,uniforms:{uTime:{value:0},uScale:{value:.72},uOpacity:{value:1},uCoreColor:{value:this.currentColors.topperCore.clone()},uHaloColor:{value:this.currentColors.topperHalo.clone()}}});const t=new Je(a,this.topperMaterial);t.position.set(0,ei+.16,0),t.renderOrder=5,this.treeGroup.add(t)}buildSnowflakes(){const a=be(552109),t=new Float32Array(Ae*3);this.snowVelocities=new Float32Array(Ae),this.snowPhases=new Float32Array(Ae);for(let o=0;o<Ae;o++){const s=1.6+a()*9.8,l=a()*Math.PI*2;t[o*3]=Math.cos(l)*s,t[o*3+1]=-4.8+a()*12.2,t[o*3+2]=Math.sin(l)*s,this.snowVelocities[o]=.24+a()*.42,this.snowPhases[o]=a()*Math.PI*2}this.snowGeometry=new fe,this.snowGeometry.setAttribute("position",new x(t,3));const i=ti();this.snowMaterial=new At({map:i,color:this.currentColors.snowTint.clone(),size:.25,sizeAttenuation:!0,transparent:!0,opacity:.76,depthWrite:!1,blending:H});const r=new pe(this.snowGeometry,this.snowMaterial);r.renderOrder=6,this.scene.add(r)}setTheme(a){this.targetColors=et(a)}setBreakdown(a,t=!1){this.targetProgress.stars=a.starsProgress,this.targetProgress.bubbles=a.bubblesProgress,this.targetProgress.stardust=a.stardustProgress,this.targetProgress.aurora=a.auroraProgress,this.targetProgress.overdrive=a.overdrive,t&&(Object.assign(this.currentProgress,this.targetProgress),this.syncUniformsImmediate())}syncUniformsImmediate(){if(!this.starMaterial)return;this.starMaterial.uniforms.uFillProgress.value=this.currentProgress.stars,this.starMaterial.uniforms.uArrival.value=this.arrivalValue,this.starMaterial.uniforms.uOverdrive.value=this.currentProgress.overdrive,this.bubbleMaterial.uniforms.uFillProgress.value=this.currentProgress.bubbles,this.bubbleMaterial.uniforms.uArrival.value=this.arrivalValue,this.dustMaterial.uniforms.uFillProgress.value=this.currentProgress.stardust,this.dustMaterial.uniforms.uArrival.value=this.arrivalValue,this.commentMaterial.uniforms.uArrival.value=this.arrivalValue;const a=Math.pow(this.currentProgress.aurora,.72)*O.smoothstep(this.arrivalValue,.52,.98)*(1+this.currentProgress.overdrive*.24);for(const r of this.auroraMaterials)r.uniforms.uIntensity.value=a;const t=O.smoothstep(this.arrivalValue,.56,.96),i=O.smoothstep(this.currentProgress.stars,0,.04);this.topperMaterial.uniforms.uOpacity.value=t*i}setAutoRotate(a){this.autoRotateEnabled=a}resetCamera=()=>{this.cameraResetting=!0};playArrival(a){this.arrivalActive=!0,this.arrivalElapsed=0,this.arrivalValue=0,this.arrivalCb=a??null,this.arrivalCb?.(0,!1)}finishArrivalImmediately(){this.arrivalActive&&(this.arrivalActive=!1,this.arrivalValue=1,this.arrivalCb?.(1,!0),this.arrivalCb=null)}handleResize=()=>{if(this.disposed)return;const a=this.container.clientWidth||window.innerWidth,t=this.container.clientHeight||window.innerHeight,i=Math.min(window.devicePixelRatio||1,2);this.camera.aspect=a/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(a,t),this.renderer.setPixelRatio(i),this.composer.setSize(a,t),this.composer.setPixelRatio(i),this.bloomPass.resolution.set(a,t),this.starMaterial.uniforms.uPixelRatio.value=i,this.bubbleMaterial.uniforms.uPixelRatio.value=i,this.dustMaterial.uniforms.uPixelRatio.value=i,this.commentMaterial.uniforms.uPixelRatio.value=i};updateSnow(a,t){const i=this.snowGeometry.getAttribute("position"),r=i.array;for(let o=0;o<Ae;o++){const s=o*3,l=this.snowPhases[o];r[s+1]-=this.snowVelocities[o]*a,r[s]+=Math.sin(t*.55+l)*.14*a,r[s+2]+=Math.cos(t*.45+l)*.1*a,r[s+1]<-4.8&&(r[s+1]=7.4)}i.needsUpdate=!0}lerpThemeColors(a){const t=1-Math.exp(-a*4.8),i=this.starMaterial.uniforms.uPalette.value;for(let r=0;r<6;r++)this.currentColors.starPalette[r].lerp(this.targetColors.starPalette[r],t),i[r].copy(this.currentColors.starPalette[r]);this.currentColors.bubbleLow.lerp(this.targetColors.bubbleLow,t),this.currentColors.bubbleHigh.lerp(this.targetColors.bubbleHigh,t),this.bubbleMaterial.uniforms.uColorLow.value.copy(this.currentColors.bubbleLow),this.bubbleMaterial.uniforms.uColorHigh.value.copy(this.currentColors.bubbleHigh),this.currentColors.dustCore.lerp(this.targetColors.dustCore,t),this.currentColors.dustOuter.lerp(this.targetColors.dustOuter,t),this.dustMaterial.uniforms.uColorCore.value.copy(this.currentColors.dustCore),this.dustMaterial.uniforms.uColorOuter.value.copy(this.currentColors.dustOuter),this.currentColors.auroraPrimary.lerp(this.targetColors.auroraPrimary,t),this.currentColors.auroraSecondary.lerp(this.targetColors.auroraSecondary,t);for(const r of this.auroraMaterials)r.uniforms.uColorA.value.copy(this.currentColors.auroraPrimary),r.uniforms.uColorB.value.copy(this.currentColors.auroraSecondary);this.currentColors.topperCore.lerp(this.targetColors.topperCore,t),this.currentColors.topperHalo.lerp(this.targetColors.topperHalo,t),this.topperMaterial.uniforms.uCoreColor.value.copy(this.currentColors.topperCore),this.topperMaterial.uniforms.uHaloColor.value.copy(this.currentColors.topperHalo),this.commentMaterial.uniforms.uCoreColor.value.copy(this.currentColors.topperCore),this.commentMaterial.uniforms.uHaloColor.value.copy(this.currentColors.topperHalo),this.currentColors.bgCenter.lerp(this.targetColors.bgCenter,t),this.currentColors.bgEdge.lerp(this.targetColors.bgEdge,t),this.skyMaterial.uniforms.uCenterColor.value.copy(this.currentColors.bgCenter),this.skyMaterial.uniforms.uEdgeColor.value.copy(this.currentColors.bgEdge),this.currentColors.snowTint.lerp(this.targetColors.snowTint,t),this.snowMaterial.color.copy(this.currentColors.snowTint),this.currentColors.bloomStrength+=(this.targetColors.bloomStrength-this.currentColors.bloomStrength)*t,this.bloomPass.strength=this.currentColors.bloomStrength+this.currentProgress.overdrive*.08}animate=()=>{if(this.disposed)return;this.rafId=requestAnimationFrame(this.animate);const a=Math.min(this.clock.getDelta(),.05),t=this.clock.elapsedTime,i=1-Math.exp(-a*5.2);if(this.currentProgress.stars+=(this.targetProgress.stars-this.currentProgress.stars)*i,this.currentProgress.bubbles+=(this.targetProgress.bubbles-this.currentProgress.bubbles)*i,this.currentProgress.stardust+=(this.targetProgress.stardust-this.currentProgress.stardust)*i,this.currentProgress.aurora+=(this.targetProgress.aurora-this.currentProgress.aurora)*i,this.currentProgress.overdrive+=(this.targetProgress.overdrive-this.currentProgress.overdrive)*i,this.arrivalActive){this.arrivalElapsed+=a;const l=Math.min(1,this.arrivalElapsed/this.arrivalDuration);this.arrivalValue=l;const u=l>=1;this.arrivalCb?.(l,u),u&&(this.arrivalActive=!1,this.arrivalCb=null)}if(this.cameraResetting){const l=1-Math.exp(-a*6.5);this.camera.position.lerp(this.defaultCamPos,l),this.controls.target.lerp(this.defaultTarget,l),this.camera.position.distanceTo(this.defaultCamPos)<.02&&(this.camera.position.copy(this.defaultCamPos),this.controls.target.copy(this.defaultTarget),this.cameraResetting=!1)}this.autoRotateEnabled&&!this.userDragging&&(this.treeGroup.rotation.y+=a*.24),this.starMaterial.uniforms.uTime.value=t,this.starMaterial.uniforms.uFillProgress.value=this.currentProgress.stars,this.starMaterial.uniforms.uArrival.value=this.arrivalValue,this.starMaterial.uniforms.uOverdrive.value=this.currentProgress.overdrive,this.bubbleMaterial.uniforms.uTime.value=t,this.bubbleMaterial.uniforms.uFillProgress.value=this.currentProgress.bubbles,this.bubbleMaterial.uniforms.uArrival.value=this.arrivalValue,this.dustMaterial.uniforms.uTime.value=t,this.dustMaterial.uniforms.uFillProgress.value=this.currentProgress.stardust,this.dustMaterial.uniforms.uArrival.value=this.arrivalValue,this.commentMaterial.uniforms.uTime.value=t,this.commentMaterial.uniforms.uArrival.value=this.arrivalValue;const r=Math.pow(this.currentProgress.aurora,.72)*O.smoothstep(this.arrivalValue,.52,.98)*(1+this.currentProgress.overdrive*.24);for(const l of this.auroraMaterials)l.uniforms.uTime.value=t,l.uniforms.uIntensity.value=r;const o=O.smoothstep(this.arrivalValue,.56,.96),s=O.smoothstep(this.currentProgress.stars,0,.04);this.topperMaterial.uniforms.uTime.value=t,this.topperMaterial.uniforms.uOpacity.value=o*s,this.topperMaterial.uniforms.uScale.value=.56+.22*Math.sqrt(this.currentProgress.stars),this.lerpThemeColors(a),this.updateSnow(a,t),this.controls.update(),this.composer.render(),this.emitCommentProjections(t)};emitCommentProjections(a){if(!this.commentProjectionCb)return;if(!this.commentsVisible||this.commentAnchors.length===0){this.commentProjectionCb([]);return}const t=O.smoothstep(this.arrivalValue,.72,1);if(t<=.01){this.commentProjectionCb([]);return}const i=this.container.clientWidth||window.innerWidth,r=this.container.clientHeight||window.innerHeight,o=this.commentAnchors.length,s=i<640?7:12,l=o>s?Math.floor(a/9)*3:0;this.treeGroup.updateMatrixWorld();const u=[];for(let m=0;m<Math.min(o,s);m++){const n=(m+l)%o,h=this.commentAnchors[n];this.tmpWorldPos.copy(h.localPos),this.tmpWorldPos.y+=Math.sin(a*1.15+h.phase*6.2831)*.065,this.treeGroup.localToWorld(this.tmpWorldPos),this.tmpViewPos.copy(this.tmpWorldPos).applyMatrix4(this.camera.matrixWorldInverse),this.tmpCenterView.set(0,this.tmpWorldPos.y,0).applyMatrix4(this.camera.matrixWorldInverse);const c=this.tmpViewPos.z-this.tmpCenterView.z,d=O.smoothstep(c,-.15,1.35);if(d<=.02||(this.tmpProjPos.copy(this.tmpWorldPos).project(this.camera),this.tmpProjPos.z<-1||this.tmpProjPos.z>1))continue;const f=(this.tmpProjPos.x*.5+.5)*i,b=(-this.tmpProjPos.y*.5+.5)*r;f<28||f>i-28||b<78||b>r-116||u.push({comment:h.comment,x:f,y:b,opacity:d*t*.92,scale:.84+d*.18,zIndex:Math.round(10+d*30)})}this.commentProjectionCb(u)}dispose(){this.disposed=!0,cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.handleResize),this.renderer.domElement.removeEventListener("dblclick",this.resetCamera),this.controls.dispose(),this.composer.dispose(),this.renderer.dispose(),this.renderer.domElement.remove()}}const Ce=[{id:"aurora-prism",name:"Aurora Prism",subtitle:"Iridescent 4-point stars · Emerald aurora",swatch:["#7ef5c5","#d08bff"],accent:"#7ef5c5",starPalette:["#ffc933","#ff6e4a","#ff5cc8","#7d6bff","#2ed8ff","#3eff92"],bubbleLow:"#4be8dc",bubbleHigh:"#b78cff",dustCore:"#ffe0a3",dustOuter:"#d9964a",auroraPrimary:"#1ef585",auroraSecondary:"#15b8cc",topperCore:"#ebffff",topperHalo:"#8ff6ff",bgCenter:"#0a0d14",bgEdge:"#040508",snowTint:"#edf6ff",bloomStrength:.36},{id:"frost-crystal",name:"Frost Crystal",subtitle:"Glacial snow & cyan · Polar night",swatch:["#9be7ff","#6b8cff"],accent:"#9be7ff",starPalette:["#e8f9ff","#84ecff","#38b6ff","#587cff","#9699ff","#47f0de"],bubbleLow:"#70e2ff",bubbleHigh:"#a8bdff",dustCore:"#d8f1ff",dustOuter:"#5d8fd1",auroraPrimary:"#36ddff",auroraSecondary:"#5866ff",topperCore:"#ffffff",topperHalo:"#a3ebff",bgCenter:"#070d18",bgEdge:"#03050a",snowTint:"#f2faff",bloomStrength:.38},{id:"gilded-noel",name:"Gilded Noel",subtitle:"Champagne gold · Warm holiday glow",swatch:["#ffd27d","#ff6e6e"],accent:"#ffd27d",starPalette:["#ffdc73","#ffa826","#ff4d42","#35cc74","#ffc947","#ff7c4d"],bubbleLow:"#ffc670",bubbleHigh:"#ff8da3",dustCore:"#ffe09c",dustOuter:"#c97b30",auroraPrimary:"#3ad47e",auroraSecondary:"#e8a238",topperCore:"#fff8db",topperHalo:"#ffd06b",bgCenter:"#110c09",bgEdge:"#050404",snowTint:"#fff7ea",bloomStrength:.37},{id:"sakura-dream",name:"Sakura Dream",subtitle:"Blush starlight · Rose nebula",swatch:["#ff9ed2","#d2a8ff"],accent:"#ffa6d5",starPalette:["#ffd6e8","#ff7cc2","#ff4fa1","#c073ff","#ff9c6e","#948cff"],bubbleLow:"#ff8cc8",bubbleHigh:"#c796ff",dustCore:"#ffd6e6",dustOuter:"#d4749c",auroraPrimary:"#f05ec0",auroraSecondary:"#8c66ff",topperCore:"#fff2f8",topperHalo:"#ff96d0",bgCenter:"#120a14",bgEdge:"#050308",snowTint:"#fff2f8",bloomStrength:.38},{id:"cyber-neon",name:"Cyber Neon",subtitle:"Electric cyan & violet · Midnight pulse",swatch:["#33f6ff","#ff47c2"],accent:"#42f5ff",starPalette:["#1ef5ff","#2eff8b","#ff2eb8","#8842ff","#2ea2ff","#ff4d8c"],bubbleLow:"#24ebff",bubbleHigh:"#ff52d4",dustCore:"#8cf7ff",dustOuter:"#8d42ff",auroraPrimary:"#ff2ec0",auroraSecondary:"#1aeaff",topperCore:"#e8ffff",topperHalo:"#4df4ff",bgCenter:"#090716",bgEdge:"#030309",snowTint:"#e6f7ff",bloomStrength:.42}];function ii(e){return Ce.find(a=>a.id===e)??Ce[0]}function ut(e){if(!e)return null;let a=e.trim();try{a=decodeURIComponent(a)}catch{}const t=a.match(/\b(BV[0-9A-Za-z]{10})\b/);if(t){const o=t[1];return{platform:"bilibili",bvid:o,canonicalUrl:`https://www.bilibili.com/video/${o}`}}const i=a.match(/bilibili\.com\/video\/av(\d{1,14})/i)||a.match(/(?:^|[\s/=?#])av(\d{1,14})(?:$|[\s/?#&])/i);if(i){const o=i[1];return{platform:"bilibili",aid:o,canonicalUrl:`https://www.bilibili.com/video/av${o}`}}const r=a.match(/(?:https?:\/{1,2})?(?:b23\.tv|bili2233\.cn)\/([0-9A-Za-z_-]{4,32})/i);if(r){const o=`https://b23.tv/${r[1]}`;return{platform:"bilibili",shortUrl:o,canonicalUrl:o}}return null}function Ft(e){if(!e)return null;let a=e.trim();try{a=decodeURIComponent(a)}catch{}const t=a.match(/(?:(?:https?:\/{1,2})?(?:(?:www|mobile)\.)?(?:x|twitter|fxtwitter|vxtwitter|fixupx|fixvx)\.com\/)?([A-Za-z0-9_]{1,32})\/status(?:es)?\/(\d{1,22})/i);if(t){const r=t[1],o=t[2];return{platform:"x",tweetId:o,screenName:r.toLowerCase()==="i"?void 0:r,canonicalUrl:`https://x.com/${r}/status/${o}`}}const i=a.match(/status(?:es)?\/(\d{1,22})/i);if(i){const r=i[1];return{platform:"x",tweetId:r,canonicalUrl:`https://x.com/i/status/${r}`}}return/^\d{1,22}$/.test(a)?{platform:"x",tweetId:a,canonicalUrl:`https://x.com/i/status/${a}`}:null}function Te(e){const a=ut(e);return a||Ft(e)}function ri(e=window.location){const a=new URLSearchParams(e.search);for(const t of["bili","bvid","video"]){const i=a.get(t);if(i){const r=ut(i);if(r)return r}}for(const t of["x","url","tweet","post"]){const i=a.get(t);if(i){const r=Te(i);if(r)return r}}if(e.search&&e.search.length>1){const t=e.search.slice(1),i=Te(t);if(i)return i}if(e.hash&&e.hash.length>1){const t=e.hash.slice(1).replace(/^(?:x|bili|bvid|url)=/i,""),i=Te(t);if(i)return i}if(e.pathname&&e.pathname.length>1){const t=Te(e.pathname);if(t)return t}return null}function Y(e){return e.replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&apos;/g,"'")}function oi(e,a){let t=Y(e||"");if(t=t.replace(/^(?:@[A-Za-z0-9_]+\s+)+/,"").trim(),a){const i=new RegExp(`^@${a}\\b\\s*`,"i");t=t.replace(i,"").trim()}return t=t.replace(/https?:\/\/t\.co\/[A-Za-z0-9]+/g,"").trim(),t=t.replace(/\s+/g," ").trim(),t}function Tt(e,a){if(!Array.isArray(e))return[];const t=new Set,i=[];for(const r of e){if(!r||typeof r!="object")continue;const o=String(r.id||"");if(o&&t.has(o))continue;o&&t.add(o);const s=oi(r.text||"",a);!s||s.length===0||i.push({id:o||`reply_${i.length}`,authorName:r.author?.name||r.author?.screen_name||"X User",handle:r.author?.screen_name||"user",avatarUrl:r.author?.avatar_url||"",text:s,likes:Number(r.likes)||0,createdTimestamp:Number(r.created_timestamp)||0})}return i}async function si(e){const a=Ft(e);if(!a)throw new Error("INVALID_URL");if(typeof window<"u"&&!/github\.io$/i.test(window.location.hostname))try{const r=new URLSearchParams({id:a.tweetId});a.screenName&&r.set("user",a.screenName);const o=await fetch(`/api/x?${r.toString()}`,{headers:{Accept:"application/json"}});if(o.ok){const s=await o.json();if(s?.ok&&s.post?.id)return{...s.post,platform:"x"}}}catch{}try{const r=await fetch(`https://api.fxtwitter.com/2/conversation/${encodeURIComponent(a.tweetId)}`,{headers:{Accept:"application/json"}});if(r.ok){const o=await r.json(),s=o.status;if(s&&s.id){const l=s.author?.screen_name||a.screenName;let u=Tt(o.replies,l);const m=o.cursor?.bottom;if(m&&u.length<32)try{const n=await fetch(`https://api.fxtwitter.com/2/conversation/${encodeURIComponent(a.tweetId)}?cursor=${encodeURIComponent(m)}`,{headers:{Accept:"application/json"}});if(n.ok){const h=await n.json(),c=Tt(h.replies,l),d=new Set(u.map(f=>f.id));for(const f of c)d.has(f.id)||(u.push(f),d.add(f.id))}}catch{}return u=u.sort((n,h)=>h.likes-n.likes||h.text.length-n.text.length).slice(0,48),{platform:"x",id:String(s.id),url:s.url||a.canonicalUrl,text:Y(s.text||"").replace(/\s+/g," ").trim(),authorName:s.author?.name||l||"X User",handle:l||"x",avatarUrl:s.author?.avatar_url||"",views:typeof s.views=="number"&&Number.isFinite(s.views)?s.views:null,likes:Number(s.likes)||0,reposts:Number(s.reposts??s.retweets)||0,replies:Number(s.replies)||u.length,bookmarks:Number(s.bookmarks)||0,comments:u}}}}catch{}const t=a.screenName||"i";try{const r=await fetch(`https://api.fxtwitter.com/${encodeURIComponent(t)}/status/${encodeURIComponent(a.tweetId)}`,{headers:{Accept:"application/json"}});if(r.ok){const s=(await r.json()).tweet;if(s&&s.id)return{platform:"x",id:String(s.id),url:s.url||a.canonicalUrl,text:Y(s.text||"").replace(/\s+/g," ").trim(),authorName:s.author?.name||s.author?.screen_name||"X User",handle:s.author?.screen_name||t,avatarUrl:s.author?.avatar_url||"",views:typeof s.views=="number"&&Number.isFinite(s.views)?s.views:null,likes:Number(s.likes)||0,reposts:Number(s.retweets??s.reposts)||0,replies:Number(s.replies)||0,bookmarks:Number(s.bookmarks)||0,comments:[]}}}catch{}const i=await fetch(`https://api.vxtwitter.com/${encodeURIComponent(t)}/status/${encodeURIComponent(a.tweetId)}`,{headers:{Accept:"application/json"}});if(i.ok){const r=await i.json();if(r&&r.tweetID)return{platform:"x",id:String(r.tweetID),url:r.tweetURL||a.canonicalUrl,text:Y(r.text||"").replace(/\s+/g," ").trim(),authorName:r.user_name||r.user_screen_name||"X User",handle:r.user_screen_name||t,avatarUrl:r.user_profile_image_url||"",views:null,likes:Number(r.likes)||0,reposts:Number(r.retweets)||0,replies:Number(r.replies)||0,bookmarks:0,comments:[]}}throw new Error("X_LOAD_FAILED")}function Xt(e,a){const t=e.owner?.name||"Bilibili",i=e.owner?.face||"",r=e.stat||{},o=[],s=new Set,l=(n,h,c=0,d=t)=>{const f=Y(h||"").replace(/\s+/g," ").trim();if(!f||f==="-"||f.length<2)return;const b=f.toLowerCase();s.has(b)||(s.add(b),o.push({id:n,authorName:d,handle:a,avatarUrl:i,text:f.slice(0,96),likes:c,createdTimestamp:0}))};e.title&&l(`bili_title_${a}`,e.title,Number(r.like)||0,t);const m=`${e.dynamic||""}
${e.desc||""}`.split(/[\n\r。！？!?]+/).map(n=>n.replace(/https?:\/\/\S+/g,"").trim()).filter(n=>n.length>=4&&n.length<=88&&n!=="-");for(let n=0;n<m.length&&o.length<7;n++)l(`bili_desc_${a}_${n}`,m[n],Math.max(0,Math.round((Number(r.like)||0)*.12)),t);if(Array.isArray(e.pages)&&e.pages.length>1)for(let n=0;n<e.pages.length&&o.length<10;n++){const h=e.pages[n]?.part;h&&l(`bili_part_${a}_${n}`,`P${n+1} · ${h}`,0,t)}return o}function li(e,a,t=7e3){return new Promise((i,r)=>{const o=`__biliStarCb_${Date.now()}_${Math.floor(Math.random()*1e5)}`,s=document.createElement("script");s.referrerPolicy="no-referrer";const l=window;let u=!1;const m=()=>{u||(u=!0,window.clearTimeout(n),delete l[o],s.remove())},n=window.setTimeout(()=>{m(),r(new Error("BILI_LOAD_FAILED"))},t);l[o]=h=>{m();const c=h?.data,d=c?.stat;if(h?.code!==0||!c||!d){r(new Error("BILI_LOAD_FAILED"));return}const f=c.bvid||a;i({aid:c.aid,cid:c.cid,post:{platform:"bilibili",id:f,bvid:f,url:`https://www.bilibili.com/video/${f}`,text:Y(c.title||f).replace(/\s+/g," ").trim(),authorName:c.owner?.name||"Bilibili",handle:f,avatarUrl:c.owner?.face||"",views:Number(d.view)||0,likes:Number(d.like)||0,reposts:Number(d.share)||0,replies:Number(d.reply)||0,bookmarks:Number(d.favorite)||0,coins:Number(d.coin)||0,favorites:Number(d.favorite)||0,danmaku:Number(d.danmaku)||0,commentSource:"video-meta",comments:Xt(c,f)}})},s.onerror=()=>{m(),r(new Error("BILI_LOAD_FAILED"))},s.src=`https://api.bilibili.com/x/web-interface/view?${e}&jsonp=jsonp&callback=${o}`,document.head.appendChild(s)})}async function ni(e){const a=ut(e);if(!a)throw new Error("INVALID_URL");let t=a.bvid,i=a.aid;const r=typeof window<"u"&&/^(localhost|127\.0\.0\.1|\[::1\])$/.test(window.location.hostname),o=typeof window<"u"&&!/github\.io$/i.test(window.location.hostname)&&!r;if(r&&(t||i))try{const s=t?`bvid=${encodeURIComponent(t)}`:`aid=${encodeURIComponent(i)}`,l=await fetch(`/api/bili-raw/x/web-interface/view?${s}`,{headers:{Accept:"application/json"}});if(l.ok){const u=await l.json(),m=u?.data,n=m?.stat;if(u?.code===0&&m&&n){const h=m.bvid||t||`av${m.aid}`,c=[];if(m.aid)try{const f=await fetch(`/api/bili-raw/x/v2/reply?type=1&oid=${encodeURIComponent(String(m.aid))}&sort=2&ps=20`,{headers:{Accept:"application/json"}});if(f.ok){const b=await f.json();if(b?.code===0&&Array.isArray(b.data?.replies))for(const g of b.data.replies){const v=Y(g.content?.message||"").replace(/\s+/g," ").trim();v&&c.push({id:String(g.rpid_str||g.rpid||c.length),authorName:g.member?.uname||"Bilibili",handle:g.member?.uname||"bilibili",avatarUrl:g.member?.avatar||"",text:v,likes:Number(g.like)||0,createdTimestamp:Number(g.ctime)||0})}}}catch{}const d=c.length>0;return{platform:"bilibili",id:h,bvid:h,url:`https://www.bilibili.com/video/${h}`,text:Y(m.title||h).replace(/\s+/g," ").trim(),authorName:m.owner?.name||"Bilibili",handle:h,avatarUrl:m.owner?.face||"",views:Number(n.view)||0,likes:Number(n.like)||0,reposts:Number(n.share)||0,replies:Number(n.reply)||c.length,bookmarks:Number(n.favorite)||0,coins:Number(n.coin)||0,favorites:Number(n.favorite)||0,danmaku:Number(n.danmaku)||0,commentSource:d?"replies":"video-meta",comments:d?c.slice(0,40):Xt(m,h)}}}}catch{}if(!t&&!i&&o)try{const s=new URLSearchParams({url:a.canonicalUrl}),l=await fetch(`/api/bili?${s.toString()}`,{headers:{Accept:"application/json"}}),u=await l.json().catch(()=>null);if(l.ok&&u?.ok&&u.post?.id)return{...u.post,platform:"bilibili"};u?.resolved?.bvid&&(t=u.resolved.bvid),u?.resolved?.aid&&(i=u.resolved.aid)}catch{}if(t||i){const s=t?`bvid=${encodeURIComponent(t)}`:`aid=${encodeURIComponent(i)}`,l=li(s,t||`av${i}`),u=o?(async()=>{const h=new AbortController,c=window.setTimeout(()=>h.abort(),1400);try{const d=await fetch(`/api/bili?${s}`,{headers:{Accept:"application/json"},signal:h.signal});if(!d.ok)return null;const f=await d.json().catch(()=>null);if(f?.ok&&f.post?.id)return{...f.post,platform:"bilibili"}}catch{}finally{window.clearTimeout(c)}return null})():Promise.resolve(null),[m,n]=await Promise.allSettled([l,u]);if(n.status==="fulfilled"&&n.value)return n.value;if(m.status==="fulfilled"&&m.value)return m.value.post}throw new Error("BILI_LOAD_FAILED")}const Dt="star_tree_theme_v1",dt="star_tree_views_v1",ci="https://starlight-tree.captsteven.workers.dev/",Et="https://x.com/derbederdusler/status/1770888775830262034",Lt="https://www.bilibili.com/video/BV1GJ411x7h7",mt=new URLSearchParams(window.location.search),Xe=mt.get("views"),ui=mt.get("style"),tt=mt.get("instant")==="1",I=ri(window.location);let w=ka();function P(){return Ta[w]}const di=(()=>{if(Xe!==null&&!Number.isNaN(Number(Xe)))return Math.max(0,Math.floor(Number(Xe)));const e=localStorage.getItem(dt);return e!==null&&!Number.isNaN(Number(e))?Math.max(0,Math.floor(Number(e))):48e3})(),qe=I!==null||!!_a;let Q=ii(ui??localStorage.getItem(Dt)),F=I?.platform==="bilibili"?"bilibili":"x",D=di,_=qe?{views:0,likes:0,reposts:0,replies:0,platform:I?.platform==="bilibili"?"bilibili":"x"}:{views:48e3,likes:2600,reposts:420,replies:96,platform:"x"},J=Nt(_),p=null,B=null,Ee=qe?[]:[...P().demoComments],ht=!qe,ne=null,q=!0,Be=!0,ce=!1,De=null,Me=!1,Re=!1,ft=!1;const zt=document.getElementById("stage"),mi=document.getElementById("comment-layer"),V=document.getElementById("comment-detail"),hi=document.getElementById("detail-author"),fi=document.getElementById("detail-likes"),pi=document.getElementById("detail-text"),Ht=document.getElementById("btn-close-detail"),bi=document.getElementById("brand-title"),Ot=document.getElementById("theme-tag"),ve=document.getElementById("meta-text"),vi=document.getElementById("lang-switcher"),pt=document.getElementById("btn-lang"),gi=document.getElementById("lang-label"),ze=document.getElementById("lang-menu"),He=document.getElementById("theme-swatches"),wi=document.getElementById("dock-views"),yi=document.getElementById("dock-stage"),bt=document.getElementById("btn-traffic"),ye=document.getElementById("btn-comments"),ue=document.getElementById("btn-live"),xe=document.getElementById("btn-rotate"),at=document.getElementById("btn-replay"),it=document.getElementById("btn-hide-ui"),Ge=document.getElementById("btn-restore-ui"),rt=document.getElementById("btn-close-panel"),Wt=document.getElementById("traffic-panel"),xi=document.getElementById("panel-title"),ge=document.getElementById("bound-source-label"),Ci=document.getElementById("preview-label"),Pi=document.getElementById("views-unit"),ot=document.getElementById("views-input"),st=document.getElementById("views-slider"),Oe=document.getElementById("preset-row"),Si=document.getElementById("source-form"),de=document.getElementById("source-input"),Le=document.getElementById("btn-source-sync"),C=document.getElementById("source-status"),Mi=document.getElementById("wish-form"),lt=document.getElementById("wish-input"),Ai=document.getElementById("btn-hang-wish"),jt=document.getElementById("btn-copy-link"),Gt=document.getElementById("btn-share-x"),qt=document.getElementById("btn-demo-x"),Kt=document.getElementById("btn-demo-bili"),Ke=document.getElementById("gesture-hint"),nt=document.getElementById("source-loader"),Yt=document.getElementById("source-loader-text"),ct=document.getElementById("arrival-overlay"),ki=document.getElementById("arrival-caption"),$t=Array.from(ct.querySelectorAll(".arrival-cell")),Bi=[document.getElementById("arr-label-0"),document.getElementById("arr-label-1"),document.getElementById("arr-label-2"),document.getElementById("arr-label-3")],Ti=[document.getElementById("arr-stars"),document.getElementById("arr-bubbles"),document.getElementById("arr-dust"),document.getElementById("arr-aurora")],Ei=[document.getElementById("arr-bar-0"),document.getElementById("arr-bar-1"),document.getElementById("arr-bar-2"),document.getElementById("arr-bar-3")],Li=Array.from(Wt.querySelectorAll(".tier-chip")),$i=[document.getElementById("tier-label-0"),document.getElementById("tier-label-1"),document.getElementById("tier-label-2"),document.getElementById("tier-label-3")],Ri=[document.getElementById("tier-val-0"),document.getElementById("tier-val-1"),document.getElementById("tier-val-2"),document.getElementById("tier-val-3")],Ii=[document.getElementById("tier-prog-0"),document.getElementById("tier-prog-1"),document.getElementById("tier-prog-2"),document.getElementById("tier-prog-3")],me=new ai(zt,Q,J,!tt),we=new Map;function Jt(e){const a=P();return e.isDanmaku?{main:a.danmakuLabel,badge:a.danmakuLabel}:p?.platform==="bilibili"&&!e.id.startsWith("wish_")?{main:e.authorName,badge:e.authorName}:{main:`${e.authorName} · @${e.handle}`,badge:`@${e.handle}`}}function Zt(e){ne=e;const a=P(),t=Jt(e);hi.textContent=t.main,fi.textContent=e.likes>0?`♥ ${S(e.likes,w)}`:a.starlightWishTag,pi.textContent=e.text,V.hidden=!1,Me&&he(!1)}function Ni(e){if(!q||ft||Me){for(const t of we.values())t.style.opacity="0",t.style.pointerEvents="none";return}const a=new Set;for(const t of e){const i=t.comment.id;a.add(i);let r=we.get(i);if(!r){r=document.createElement("button"),r.type="button",r.className="comment-whisper";const n=document.createElement("span");n.className="whisper-star",n.textContent="✧";const h=document.createElement("span");h.className="whisper-text",h.textContent=t.comment.text;const c=document.createElement("span");c.className="whisper-handle",c.textContent=Jt(t.comment).badge,r.append(n,h,c);const d=t.comment;r.addEventListener("click",f=>{f.stopPropagation(),Zt(d)}),mi.appendChild(r),we.set(i,r)}const o=window.innerWidth,s=Math.min(224,r.offsetWidth||210),u=t.x>o*.64?t.x-s-12:t.x+12,m=Math.max(14,Math.min(o-s-14,u));r.style.transform=`translate3d(${m.toFixed(1)}px, ${(t.y-14).toFixed(1)}px, 0) scale(${t.scale.toFixed(3)})`,r.style.opacity=t.opacity.toFixed(3),r.style.zIndex=String(t.zIndex),r.style.pointerEvents=t.opacity>.25?"auto":"none"}for(const[t,i]of we.entries())a.has(t)||(i.style.opacity="0",i.style.pointerEvents="none")}function Z(e,a=!1){Ee=e,ht=a;for(const t of we.values())t.remove();we.clear(),me.setComments(Ee)}me.setCommentProjectionCallback(Ni);function vt(e){return P().themes[e.id]||e.name}function Qt(e){document.documentElement.style.setProperty("--accent",e.accent),Ot.textContent=vt(e)}function _i(){const e=P();He.setAttribute("aria-label",e.switchThemeAria),He.innerHTML="";for(const a of Ce){const t=vt(a),i=document.createElement("button");i.type="button",i.className="swatch-btn",i.dataset.themeId=a.id,i.dataset.name=t,i.setAttribute("role","radio"),i.setAttribute("aria-label",`${t} ${e.themeSuffix}`),i.setAttribute("aria-checked",String(a.id===Q.id)),i.style.background=`linear-gradient(135deg, ${a.swatch[0]}, ${a.swatch[1]})`,i.style.setProperty("--swatch-glow",a.accent),a.id===Q.id&&i.classList.add("is-active"),i.addEventListener("click",()=>ea(a)),He.appendChild(i)}}function ea(e){Q=e,localStorage.setItem(Dt,e.id),me.setTheme(e),Qt(e);for(const a of Array.from(He.querySelectorAll(".swatch-btn"))){const t=a.dataset.themeId===e.id;a.classList.toggle("is-active",t),a.setAttribute("aria-checked",String(t))}}function Vi(){const e=Ze.find(a=>a.code===w)??Ze[1];gi.textContent=e.short,pt.setAttribute("aria-label",P().switchLanguage),ze.setAttribute("aria-label",P().switchLanguage),ze.innerHTML="";for(const a of Ze){const t=document.createElement("button");t.type="button",t.role="option",t.className="lang-option",t.dataset.lang=a.code;const i=a.code===w;t.setAttribute("aria-selected",String(i)),i&&t.classList.add("is-active");const r=document.createElement("span");r.textContent=a.native;const o=document.createElement("span");o.className="lang-dot",o.setAttribute("aria-hidden","true"),t.append(r,o),t.addEventListener("click",s=>{s.stopPropagation(),Ui(a.code),te(!1)}),ze.appendChild(t)}}function te(e){Re=e,ze.hidden=!e,pt.setAttribute("aria-expanded",String(e))}function ta(){const e=P();if(document.documentElement.lang=e.htmlLang,document.title=e.pageTitle,bi.textContent=e.brandTitle,Ot.textContent=vt(Q),Ke.textContent=e.gestureHint,Ge.textContent=e.restoreUi,Ge.setAttribute("aria-label",e.restoreUi),xi.textContent=e.panelTitle,rt.title=e.closePanel,rt.setAttribute("aria-label",e.closePanel),Ht.setAttribute("aria-label",e.closeDetail),de.placeholder=e.inputPlaceholder,Le.textContent=e.syncBtn,Ci.textContent=e.previewLabel,Pi.textContent=e.viewsUnit,lt.placeholder=e.wishPlaceholder,Ai.textContent=e.hangWishBtn,qt.textContent=e.tryLiveX,Kt.textContent=e.tryBili,jt.textContent=e.copyLink,Gt.textContent=e.shareOnX,bt.title=e.dockTrafficTitle,ye.title=e.dockCommentsTitle,ye.setAttribute("aria-label",e.dockCommentsTitle),ue.title=e.dockLiveTitle,ue.setAttribute("aria-label",e.dockLiveTitle),xe.title=e.dockRotateTitle,xe.setAttribute("aria-label",e.dockRotateTitle),at.title=e.dockReplayTitle,at.setAttribute("aria-label",e.dockReplayTitle),it.title=e.dockPureTitle,it.setAttribute("aria-label",e.dockPureTitle),Vi(),_i(),gt(),wt(J),U(),C.textContent)if(p)if(p.platform==="bilibili")C.className="bili-status is-ok",C.textContent=e.biliSyncedStatus(p.bvid||p.handle,S(p.views??0,w),S(p.likes,w),S(p.reposts,w),S(p.replies,w),p.comments.length,p.commentSource??"video-meta");else{const a=p.views!==null?`${S(p.views,w)} ${e.viewsUnit}`:e.classicPost;C.className="bili-status is-ok",C.textContent=e.xSyncedStatus(p.handle,a,S(p.likes,w),S(p.reposts,w),p.comments.length)}else C.textContent="";!nt.hidden&&I&&(Yt.textContent=I.platform==="bilibili"?e.loadingBiliStage:e.loadingXStage),ht&&!p?Z([...e.demoComments],!0):Z(Ee,!1),ne&&!V.hidden&&Zt(ne)}function Ui(e){if(e!==w){w=e,Ba(e);try{const a=new URL(window.location.href);a.searchParams.set("lang",e),window.history.replaceState(null,"",a.toString())}catch{}ta()}}function gt(){const e=P();Oe.innerHTML="",F!=="video"?$a.forEach((a,t)=>{const i=document.createElement("button");i.type="button",i.className="preset-chip",i.dataset.views=String(a.metrics.views),i.textContent=`${e.xPresets[t]} ${S(a.metrics.views,w)}`,i.addEventListener("click",()=>{Se(),p=null,B=null,ee({...a.metrics,platform:"x"}),Ee.length===0&&Z([...P().demoComments],!0),U()}),Oe.appendChild(i)}):La.forEach((a,t)=>{const i=document.createElement("button");i.type="button",i.className="preset-chip",i.dataset.views=String(a.views),i.textContent=`${e.videoPresets[t]} ${S(a.views,w)}`,i.addEventListener("click",()=>{Se(),B=null,Pe(a.views),U()}),Oe.appendChild(i)})}function U(){const e=P();if(p){const a=p.text?`"${p.text.slice(0,40)}${p.text.length>40?"…":""}"`:p.url;if(p.platform==="bilibili"){const t=p.bvid||p.handle;ve.textContent=e.biliMeta(p.authorName,t,S(J.views,w),S(p.replies,w),p.comments.length,p.commentSource??"video-meta"),ge.textContent=e.syncedLabel(`${p.authorName} (${t})`,a)}else ve.textContent=e.xMeta(p.handle,S(J.views,w),p.comments.length),ge.textContent=e.syncedLabel(`@${p.handle}`,a)}else if(B)ve.textContent=`${B.title}${ce?" · Live":""}`,ge.textContent=e.syncedLabel(B.bvid,B.title);else if(ce)ve.textContent=e.liveStreamMeta(K(J.views,w)),ge.textContent=e.liveStreamSub;else if(qe&&!p&&!B&&!ht){const a=I?.platform==="bilibili"?e.loadingBiliStage:e.loadingXStage;ve.textContent=a,ge.textContent=a}else ve.textContent=e.defaultMeta,ge.textContent=e.defaultSubtitle}function wt(e,a={}){const t=P();J=e,me.setBreakdown(e,a.immediate===!0),wi.textContent=K(e.views,w),yi.textContent=t.stages[e.stageKey];const i=e.mode==="bilibili"?t.biliMetricLabels:e.mode==="x"?t.xMetricLabels:t.videoMetricLabels,r=[e.starsProgress,e.bubblesProgress,e.stardustProgress,e.auroraProgress];for(let o=0;o<4;o++)$i[o].textContent=i[o],Ri[o].textContent=S(e.metricValues[o],w),Ii[o].style.width=`${Math.round(r[o]*100)}%`,Li[o].classList.toggle("is-lit",e.metricValues[o]>0);a.syncInput!==!1&&(ot.value=String(e.views)),a.syncSlider!==!1&&(st.value=String(Ia(e.views)));for(const o of Array.from(Oe.querySelectorAll(".preset-chip"))){const s=Number(o.dataset.views);o.classList.toggle("is-active",Math.abs(s-e.views)<=20)}ce&&U()}function ee(e,a={}){const t=e.platform==="bilibili"?"bilibili":"x",i=F==="video";F=t,_={...e},D=e.views,localStorage.setItem(dt,String(D)),i&&gt(),wt(Nt(e),a)}function Pe(e,a={}){const t=F!=="video";F="video",D=Math.max(0,Math.floor(e)),localStorage.setItem(dt,String(D)),t&&gt(),wt(Ra(D),a)}function he(e){Me=e,Wt.hidden=!e,bt.setAttribute("aria-expanded",String(e)),e&&(V.hidden=!0,Ke.classList.add("is-faded"),te(!1))}function yt(e){ft=e,document.body.classList.toggle("is-pure",e),Ge.hidden=!e,e&&(he(!1),te(!1),V.hidden=!0)}function Se(){ce&&(ce=!1,De!==null&&(window.clearInterval(De),De=null),document.body.classList.remove("is-live"),ue.classList.remove("is-active"),ue.setAttribute("aria-pressed","false"),U())}function Fi(){if(ce){Se();return}F!=="video"?_.views>=4e4&&ee({views:260,likes:14,reposts:3,replies:2,platform:_.platform}):D>=96e3&&Pe(1200),ce=!0,document.body.classList.add("is-live"),ue.classList.add("is-active"),ue.setAttribute("aria-pressed","true"),U(),De=window.setInterval(()=>{if(F!=="video"){const e=_.views+Math.floor(220+Math.random()*520),a=_.likes+Math.floor(12+Math.random()*34),t=_.reposts+Math.floor(2+Math.random()*7),i=_.replies+(Math.random()<.65?Math.floor(1+Math.random()*3):0);ee({views:e,likes:a,reposts:t,replies:i,platform:_.platform})}else{const e=D<1e4?Math.floor(140+Math.random()*260):D<7e4?Math.floor(450+Math.random()*820):Math.floor(160+Math.random()*360);Pe(D+e)}},160)}function $e(){const e=P();he(!1),te(!1),V.hidden=!0,document.body.classList.add("is-arriving"),ct.classList.add("is-visible");const a=J,t=a.mode==="bilibili"?e.biliArrivalLabels:a.mode==="x"?e.xArrivalLabels:e.videoArrivalLabels;for(let i=0;i<4;i++)Bi[i].textContent=t[i];ki.textContent=p?p.platform==="bilibili"?e.arrivalBiliCaption(p.authorName,p.bvid||p.handle):e.arrivalXCaption(p.handle):B?B.title:"",me.playArrival((i,r)=>{const o=1-Math.pow(1-i,2.2),s=[a.starsProgress,a.bubblesProgress,a.stardustProgress,a.auroraProgress];for(let l=0;l<4;l++){const u=Math.floor(a.metricValues[l]*o);Ti[l].textContent=K(u,w),Ei[l].style.width=`${Math.round(s[l]*o*100)}%`,$t[l].classList.toggle("is-lit",u>0||l===0),$t[l].classList.toggle("is-active",l===a.activeTier)}r&&window.setTimeout(()=>{ct.classList.remove("is-visible"),document.body.classList.remove("is-arriving")},420)})}function aa(){const e=window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1"?ci:`${window.location.origin}${window.location.pathname}`,a=e.endsWith("/")?e:`${e.replace(/index\.html$/,"")}`,t=new URLSearchParams;return p?p.platform==="bilibili"?t.set("bili",p.url):t.set("x",p.url):B?t.set("bvid",B.bvid):t.set("views",String(J.views)),Q.id!==Ce[0].id&&t.set("style",Q.id),t.set("lang",w),`${a}?${t.toString()}`}function ia(e,a){const t=P(),i=e instanceof Error?e.message:"";return i==="INVALID_URL"?t.invalidUrl:i==="BILI_LOAD_FAILED"?t.biliLoadFailed:i==="X_LOAD_FAILED"?t.xLoadFailed:a==="bilibili"?t.biliLoadFailed:t.xLoadFailed}function ra(e,a=!1){Se(),p=e,B=null;const t=e.platform==="bilibili"?"bilibili":"x",i=e.views??0;ee({views:i,likes:e.likes,reposts:e.reposts,replies:e.replies,viewsEstimated:e.views===null,platform:t},{immediate:a}),e.comments.length>0?Z(e.comments,!1):e.text?Z([{id:e.id,authorName:e.authorName,handle:e.handle,avatarUrl:e.avatarUrl,text:e.text,likes:e.likes,createdTimestamp:0}],!1):Z([],!1),de.value=e.url,U();try{const r=new URL(window.location.href);t==="bilibili"?(r.searchParams.set("bili",e.url),r.searchParams.delete("x"),r.searchParams.delete("bvid")):(r.searchParams.set("x",e.url),r.searchParams.delete("bili"),r.searchParams.delete("bvid")),r.searchParams.set("lang",w),r.hash="",window.history.replaceState(null,"",r.toString())}catch{}}async function xt(e,a=!1,t=!1){const i=P();C.className="bili-status",C.textContent=i.fetchingX,Le.disabled=!0;try{const r=await si(e);ra(r,t);const o=r.views!==null?`${S(r.views,w)} ${P().viewsUnit}`:P().classicPost;return C.className="bili-status is-ok",C.textContent=P().xSyncedStatus(r.handle,o,S(r.likes,w),S(r.reposts,w),r.comments.length),a&&$e(),!0}catch(r){return C.className="bili-status is-error",C.textContent=ia(r,"x"),!1}finally{Le.disabled=!1}}async function Ct(e,a=!1,t=!1){const i=P();C.className="bili-status",C.textContent=i.fetchingBili,Le.disabled=!0;try{const r=await ni(e);return ra(r,t),C.className="bili-status is-ok",C.textContent=P().biliSyncedStatus(r.bvid||r.handle,S(r.views??0,w),S(r.likes,w),S(r.reposts,w),S(r.replies,w),r.comments.length,r.commentSource??"video-meta"),a&&$e(),!0}catch(r){return C.className="bili-status is-error",C.textContent=ia(r,"bilibili"),!1}finally{Le.disabled=!1}}async function Xi(e,a=!1){const t=e.trim();if(!t)return;const i=Te(t);if(!i){C.className="bili-status is-error",C.textContent=P().invalidUrl;return}if(i.platform==="bilibili"){await Ct(t,a);return}await xt(t,a)}pt.addEventListener("click",e=>{e.stopPropagation(),te(!Re)});document.addEventListener("click",e=>{Re&&!vi.contains(e.target)&&te(!1)});bt.addEventListener("click",()=>he(!Me));rt.addEventListener("click",()=>he(!1));Ht.addEventListener("click",()=>{V.hidden=!0,ne=null});ye.addEventListener("click",()=>{q=!q,me.setCommentsVisible(q),ye.classList.toggle("is-active",q),ye.setAttribute("aria-pressed",String(q)),q||(V.hidden=!0,ne=null)});xe.addEventListener("click",()=>{Be=!Be,me.setAutoRotate(Be),xe.classList.toggle("is-active",Be),xe.setAttribute("aria-pressed",String(Be))});ue.addEventListener("click",Fi);at.addEventListener("click",()=>$e());it.addEventListener("click",()=>yt(!0));Ge.addEventListener("click",()=>yt(!1));st.addEventListener("input",()=>{Se(),p=null,B=null;const e=Na(Number(st.value));F!=="video"?ee({views:e,likes:Math.round(e*.055),reposts:Math.round(e*.009),replies:Math.round(e*.0022),platform:"x"},{syncSlider:!1}):Pe(e,{syncSlider:!1}),U()});ot.addEventListener("input",()=>{const e=Number(ot.value);!Number.isNaN(e)&&e>=0&&(Se(),p=null,B=null,F!=="video"?ee({views:e,likes:Math.round(e*.055),reposts:Math.round(e*.009),replies:Math.round(e*.0022),platform:"x"},{syncInput:!1}):Pe(e,{syncInput:!1}),U())});Si.addEventListener("submit",e=>{e.preventDefault(),Xi(de.value,!1)});Mi.addEventListener("submit",e=>{e.preventDefault();const a=lt.value.trim();if(!a)return;const t=P(),i={id:`wish_${Date.now()}`,authorName:t.yourWishAuthor,handle:t.yourWishHandle,avatarUrl:"",text:a,likes:1,createdTimestamp:Math.floor(Date.now()/1e3)};Z([i,...Ee].slice(0,48),!1),F!=="video"&&ee({..._,replies:_.replies+1}),q||ye.click(),lt.value="",C.className="bili-status is-ok",C.textContent=t.wishAddedStatus(a.slice(0,26))});jt.addEventListener("click",async()=>{const e=aa();try{await navigator.clipboard.writeText(e),C.className="bili-status is-ok",C.textContent=P().linkCopiedStatus(e)}catch{C.className="bili-status is-ok",C.textContent=e}});Gt.addEventListener("click",()=>{const e=aa(),a=P(),t=p?p.platform==="bilibili"?a.shareBiliBound(p.text.slice(0,40)):a.shareXBound(p.handle):a.shareDefault,i=`https://x.com/intent/tweet?text=${encodeURIComponent(t)}&url=${encodeURIComponent(e)}`;window.open(i,"_blank","noopener,noreferrer")});qt.addEventListener("click",()=>{de.value=Et,xt(Et,!1)});Kt.addEventListener("click",()=>{de.value=Lt,Ct(Lt,!1)});zt.addEventListener("pointerdown",()=>{Ke.classList.add("is-faded"),Me&&he(!1),Re&&te(!1),V.hidden||(V.hidden=!0,ne=null)});window.addEventListener("keydown",e=>{const a=e.target?.tagName;a==="INPUT"||a==="TEXTAREA"||(e.key==="h"||e.key==="H"?yt(!ft):e.key===" "?(e.preventDefault(),xe.click()):e.key==="Escape"?(Me&&he(!1),Re&&te(!1),V.hidden||(V.hidden=!0,ne=null)):e.key>="1"&&e.key<=String(Ce.length)&&ea(Ce[Number(e.key)-1]))});window.setTimeout(()=>{Ke.classList.add("is-faded")},10500);Qt(Q);ta();document.documentElement.classList.remove("is-booting");const We=Vt(),Rt=e=>{const a=Math.max(0,Number(e?.safeArea?.bottom)||0),t=Math.max(0,Number(e?.safeArea?.top)||0);document.documentElement.style.setProperty("--safe-bottom",`${a}px`),document.documentElement.style.setProperty("--safe-top",`${t}px`)};if(We){try{We.getContainerState?.().then(Rt).catch(()=>{})}catch{}try{We.onContainerChange?.(Rt)}catch{}}function Di(){ee({views:48e3,likes:2600,reposts:420,replies:96,platform:"x"},{immediate:!0}),Z([...P().demoComments],!0),U()}async function zi(){if(I){document.body.classList.add("is-loading-source"),Yt.textContent=I.platform==="bilibili"?P().loadingBiliStage:P().loadingXStage,nt.hidden=!1,de.value=I.canonicalUrl;const e=I.platform==="bilibili"?Ct(I.canonicalUrl,!1,!0):xt(I.canonicalUrl,!1,!0),a=await Promise.race([e,new Promise(t=>window.setTimeout(()=>t(!1),1e4))]);nt.hidden=!0,document.body.classList.remove("is-loading-source"),!a&&!p&&Di(),tt||$e();return}if(We&&Xe===null){const e=await Promise.race([Fa(),new Promise(a=>window.setTimeout(()=>a(null),900))]);e&&e.views>0&&(B=e,de.value=e.bvid,Pe(e.views),U(),C.className="bili-status is-ok",C.textContent=P().autoSyncedVideo(K(e.views,w)))}tt||requestAnimationFrame(()=>$e())}zi();
