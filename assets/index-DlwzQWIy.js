import{C as ia,G as ra,V as Q,W as oa,A as sa,S as na,a as la,b as E,P as ca,O as ua,E as da,R as ma,U as ha,c as fa,d as pa,e as ba,f as ee,B as va,M as Ye,g as he,h as w,i as Ct,j as z,k as fe,l as ga,D as wa,m as ya,n as Pe,o as xa}from"./vendor-CD_Kdt_i.js";(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const s of o.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function t(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(r){if(r.ep)return;r.ep=!0;const o=t(r);fetch(r.href,o)}})();const Je=[{code:"zh",short:"中文",native:"简体中文"},{code:"en",short:"EN",native:"English"},{code:"ja",short:"日本語",native:"日本語"},{code:"ko",short:"한국어",native:"한국어"},{code:"es",short:"ES",native:"Español"}],Lt="starlight_lang_v1";function Pt(e){return e==="zh"||e==="en"||e==="ja"||e==="ko"||e==="es"}function Ca(){if(typeof window<"u"){const a=new URLSearchParams(window.location.search).get("lang")?.toLowerCase().slice(0,2);if(Pt(a))return a;const t=localStorage.getItem(Lt);if(Pt(t))return t;const i=(navigator.language||"en").toLowerCase();if(i.startsWith("zh"))return"zh";if(i.startsWith("ja"))return"ja";if(i.startsWith("ko"))return"ko";if(i.startsWith("es"))return"es"}return"en"}function Pa(e){try{localStorage.setItem(Lt,e)}catch{}}function G(e,a){const t={zh:"zh-CN",en:"en-US",ja:"ja-JP",ko:"ko-KR",es:"es-ES"};return Math.floor(Math.max(0,e)).toLocaleString(t[a])}function $(e,a){const t=Math.max(0,Number.isFinite(e)?e:0);return a==="zh"?t>=1e8?`${(t/1e8).toFixed(t>=1e9?1:2)}亿`:t>=1e4?`${(t/1e4).toFixed(t>=1e6?0:1)}万`:G(t,a):a==="ja"?t>=1e8?`${(t/1e8).toFixed(t>=1e9?1:2)}億`:t>=1e4?`${(t/1e4).toFixed(t>=1e6?0:1)}万`:G(t,a):a==="ko"?t>=1e8?`${(t/1e8).toFixed(t>=1e9?1:2)}억`:t>=1e4?`${(t/1e4).toFixed(t>=1e6?0:1)}만`:G(t,a):t>=1e9?`${(t/1e9).toFixed(1)}B`:t>=1e6?`${(t/1e6).toFixed(1)}M`:t>=1e4?`${(t/1e3).toFixed(t>=1e5?0:1)}K`:t>=1e3?`${(t/1e3).toFixed(1)}K`:G(t,a)}const Sa={zh:{htmlLang:"zh-CN",pageTitle:"星光圣诞树 · 将 X 推文或 B站视频化作 3D 粒子圣诞树",brandTitle:"星光圣诞树",defaultMeta:"支持拼接 X 推文或 B站视频链接 · 互动与评论化作漫天星光",defaultSubtitle:"在网址后拼接 X / B站链接，或在下方直接粘贴同步",gestureHint:"拖拽 360° 旋转 · 滚轮缩放 · 双击复位",restoreUi:"✦ 显示控制栏",panelTitle:"X / B站 星光数据同步",inputPlaceholder:"粘贴 X 推文或 B站视频链接 (x.com / bilibili.com / BV / b23.tv)…",syncBtn:"同步",previewLabel:"预览互动能量",viewsUnit:"次浏览",wishPlaceholder:"写一句冬日星愿，让它环绕在圣诞树上…",hangWishBtn:"挂上星愿",copyLink:"复制分享链接",shareOnX:"分享到 X",tryLiveX:"试试 X 推文",tryBili:"试试 B站视频",closePanel:"关闭面板",closeDetail:"关闭评论详情",switchLanguage:"切换语言",switchThemeAria:"切换圣诞树风格",themeSuffix:"主题",dockTrafficTitle:"关联 X 推文 / B站视频或调节星光",dockCommentsTitle:"显示 / 隐藏环绕评论星语",dockLiveTitle:"模拟实时流量增长",dockRotateTitle:"自动旋转 (空格)",dockReplayTitle:"重播星雨汇聚动画",dockPureTitle:"纯净赏树 (H)",starlightWishTag:"✧ 冬日星愿",danmakuLabel:"弹幕",yourWishAuthor:"你的星愿",yourWishHandle:"you",themes:{"aurora-prism":"极光棱镜","frost-crystal":"冰晶雪夜","gilded-noel":"鎏金圣诞","sakura-dream":"樱雪梦境","cyber-neon":"赛博霓虹"},stages:{firstSpark:"初心星苗",starlitTree:"星叶初绽",bubbleHalo:"光泡流影",stardustGalaxy:"星尘银河",auroraBloom:"极光盛景",fullRadiance:"满星辉耀",auroraRise:"极光渐起",fullAurora:"极光满天"},xMetricLabels:["浏览 · 星叶","点赞 · 光泡","转发 · 星尘","评论 · 极光"],biliMetricLabels:["播放 · 星叶","点赞 · 光泡","分享 · 星尘","评论 · 极光"],videoMetricLabels:["星叶","光泡","星尘","极光"],xArrivalLabels:["浏览","点赞","转发","评论"],biliArrivalLabels:["播放","点赞","分享","评论"],videoArrivalLabels:["星叶","光泡","星尘","极光"],xPresets:["初星","上升","热议","破圈"],videoPresets:["微光","星叶","光泡","星尘","极光"],fetchingX:"正在获取 X 推文数据与真实评论…",fetchingBili:"正在获取 B站视频数据与热门评论…",invalidUrl:"请输入有效的 X 推文链接或 B站视频链接（支持 BV 号 / av 号 / b23.tv）。",xLoadFailed:"无法读取该 X 推文（可能已设为私密、删除或暂时限流）。",biliLoadFailed:"无法读取该 B站视频（请检查链接或 BV 号是否有效）。",classicPost:"经典推文",liveStreamMeta:e=>`实时星光增长中 · ${e} 次浏览`,liveStreamSub:"正在模拟实时流量涌入四层星光粒子",xMeta:(e,a,t)=>`X @${e} · ${a} 浏览${t>0?` · ${t} 条评论环绕`:""}`,biliMeta:(e,a,t,i,r)=>`B站 ${e} (${a}) · ${t} 播放${i>0?` · ${i} 条${r?"弹幕":"评论"}环绕`:""}`,syncedLabel:(e,a)=>`已同步 ${e}：${a}`,arrivalXCaption:e=>`@${e} · 正在汇聚 X 推文星光`,arrivalBiliCaption:(e,a)=>`B站 ${e} · ${a} · 正在汇聚视频星光`,xSyncedStatus:(e,a,t,i,r)=>`已同步 @${e} · ${a} · ${t} 赞 · ${i} 转发 · ${r} 条评论环绕中`,biliSyncedStatus:(e,a,t,i,r,o)=>`已同步 B站 ${e} · ${a} 播放 · ${t} 赞 · ${i} 分享 · ${r} 条${o?"弹幕":"评论"}环绕中`,wishAddedStatus:e=>`「${e}」已化作星光环绕在圣诞树上 ✧`,linkCopiedStatus:e=>`分享链接已复制：${e}`,shareXBound:e=>`把 @${e} 的 X 推文（浏览、点赞、转发与真实评论）化作了一棵 3D 粒子星光圣诞树 ✦🎄`,shareBiliBound:e=>`把 B站视频《${e}》的播放、点赞、分享与评论化作了一棵 3D 粒子星光圣诞树 ✦🎄`,shareDefault:"用 X 推文或 B站视频的互动数据点亮一棵 3D 粒子星光圣诞树 ✦🎄",autoSyncedVideo:e=>`已自动关联视频 · ${e} 次播放`,demoComments:[{id:"demo-zh-1",authorName:"星光旅人",handle:"star_wanderer",avatarUrl:"",text:"圣诞快乐！愿每一份轻声心愿都化作满树星光 ✨",likes:128,createdTimestamp:0},{id:"demo-zh-2",authorName:"Luna",handle:"luna_dev",avatarUrl:"",text:"每一次点赞、转发与评论，都会变成树上闪烁的粒子",likes:94,createdTimestamp:0},{id:"demo-zh-3",authorName:"极光夜语",handle:"aurora_sky",avatarUrl:"",text:"雪落无声，愿正在旋转这棵树的你岁岁平安 ❄️",likes:76,createdTimestamp:0},{id:"demo-zh-4",authorName:"Nova",handle:"nova_pixel",avatarUrl:"",text:"粘贴任意 X 推文或 B站视频链接，立即生成专属圣诞树！",likes:62,createdTimestamp:0},{id:"demo-zh-5",authorName:"冬日来信",handle:"winter_letter",avatarUrl:"",text:"让我们的评论一起点亮今夜的北极光天幕 ～",likes:51,createdTimestamp:0},{id:"demo-zh-6",authorName:"Kira",handle:"kira_spark",avatarUrl:"",text:"新的一年，愿我们都能闪闪发光 ✦",likes:43,createdTimestamp:0}]},en:{htmlLang:"en",pageTitle:"Starlight Tree · Turn Any X Post or Bilibili Video Into a 3D Christmas Tree",brandTitle:"Starlight Tree",defaultMeta:"Append any X or Bilibili link · Turn engagement & replies into starlight",defaultSubtitle:"Append an X or Bilibili link to the URL, or paste one below",gestureHint:"Drag to orbit 360° · Scroll to zoom · Double-click to reset",restoreUi:"✦ Show Controls",panelTitle:"X & Bilibili Starlight Sync",inputPlaceholder:"Paste an X or Bilibili URL (x.com / bilibili.com / BV / b23.tv)…",syncBtn:"Sync",previewLabel:"Preview Engagement",viewsUnit:"views",wishPlaceholder:"Write a wish to orbit as starlight on the tree…",hangWishBtn:"Hang Wish",copyLink:"Copy Link",shareOnX:"Share on X",tryLiveX:"Try Live X",tryBili:"Try Bilibili",closePanel:"Close panel",closeDetail:"Close reply detail",switchLanguage:"Switch language",switchThemeAria:"Switch tree style",themeSuffix:"theme",dockTrafficTitle:"Sync an X post / Bilibili video or adjust engagement",dockCommentsTitle:"Toggle orbiting reply whispers",dockLiveTitle:"Simulate live growth",dockRotateTitle:"Auto-rotate (Space)",dockReplayTitle:"Replay starfall",dockPureTitle:"Pure View (H)",starlightWishTag:"✧ Starlight Wish",danmakuLabel:"Danmaku",yourWishAuthor:"Your Wish",yourWishHandle:"you",themes:{"aurora-prism":"Aurora Prism","frost-crystal":"Frost Crystal","gilded-noel":"Gilded Noel","sakura-dream":"Sakura Dream","cyber-neon":"Cyber Neon"},stages:{firstSpark:"First Spark",starlitTree:"Starlit Tree",bubbleHalo:"Bubble Halo",stardustGalaxy:"Stardust Galaxy",auroraBloom:"Aurora Bloom",fullRadiance:"Full Radiance",auroraRise:"Aurora Rise",fullAurora:"Full Aurora"},xMetricLabels:["Views · Stars","Likes · Halo","Reposts · Dust","Replies · Sky"],biliMetricLabels:["Views · Stars","Likes · Halo","Shares · Dust","Replies · Sky"],videoMetricLabels:["Stars","Bubbles","Stardust","Aurora"],xArrivalLabels:["Views","Likes","Reposts","Replies"],biliArrivalLabels:["Views","Likes","Shares","Replies"],videoArrivalLabels:["Stars","Bubbles","Stardust","Aurora"],xPresets:["New","Rising","Viral","Mega"],videoPresets:["Spark","Stars","Halo","Galaxy","Aurora"],fetchingX:"Fetching X post metrics and replies…",fetchingBili:"Fetching Bilibili video stats and comments…",invalidUrl:"Paste a valid X post URL or Bilibili link (bilibili.com, BV ID, av ID, or b23.tv).",xLoadFailed:"Could not load this X post (private, deleted, or temporarily rate-limited).",biliLoadFailed:"Could not load this Bilibili video (please check the link or BV ID).",classicPost:"classic post",liveStreamMeta:e=>`Live engagement stream · ${e} views`,liveStreamSub:"Simulating live engagement flowing into all 4 particle layers",xMeta:(e,a,t)=>`X @${e} · ${a} views${t>0?` · ${t} orbiting ${t===1?"reply":"replies"}`:""}`,biliMeta:(e,a,t,i,r)=>`Bilibili ${e} (${a}) · ${t} views${i>0?` · ${i} ${r?"danmaku":"comments"}`:""}`,syncedLabel:(e,a)=>`Synced ${e}: ${a}`,arrivalXCaption:e=>`@${e} · Gathering X starlight`,arrivalBiliCaption:(e,a)=>`Bilibili ${e} · ${a} · Gathering starlight`,xSyncedStatus:(e,a,t,i,r)=>`Synced @${e} · ${a} · ${t} likes · ${i} reposts · ${r} replies orbiting`,biliSyncedStatus:(e,a,t,i,r,o)=>`Synced Bilibili ${e} · ${a} views · ${t} likes · ${i} shares · ${r} ${o?"danmaku":"comments"} orbiting`,wishAddedStatus:e=>`"${e}" is now orbiting the tree as starlight ✧`,linkCopiedStatus:e=>`Link copied: ${e}`,shareXBound:e=>`Turned @${e}'s X post (views, likes, reposts & replies) into a 3D glowing particle Christmas tree ✦🎄`,shareBiliBound:e=>`Turned Bilibili video "${e}" into a 3D glowing particle Christmas tree ✦🎄`,shareDefault:"Built a 3D particle Christmas tree powered by X & Bilibili engagement — paste any link to turn views, likes, shares & replies into starlight ✦🎄",autoSyncedVideo:e=>`Auto-synced video · ${e} views`,demoComments:[{id:"demo-en-1",authorName:"Starlight",handle:"star_wanderer",avatarUrl:"",text:"Merry Christmas! May every quiet wish turn into starlight ✨",likes:128,createdTimestamp:0},{id:"demo-en-2",authorName:"Luna",handle:"luna_dev",avatarUrl:"",text:"Every like, share & reply becomes glowing stardust on this tree",likes:94,createdTimestamp:0},{id:"demo-en-3",authorName:"Aurora",handle:"aurora_sky",avatarUrl:"",text:"Wishing calm winter nights to everyone spinning this tree ❄️",likes:76,createdTimestamp:0},{id:"demo-en-4",authorName:"Nova",handle:"nova_pixel",avatarUrl:"",text:"Paste any X post or Bilibili video URL to light up the sky!",likes:62,createdTimestamp:0},{id:"demo-en-5",authorName:"Winter Note",handle:"winter_letter",avatarUrl:"",text:"Let our replies light up the northern aurora together ～",likes:51,createdTimestamp:0},{id:"demo-en-6",authorName:"Kira",handle:"kira_spark",avatarUrl:"",text:"Here is to shining even brighter in the new year ✦",likes:43,createdTimestamp:0}]},ja:{htmlLang:"ja",pageTitle:"星光のクリスマスツリー · X投稿やBilibili動画を3D粒子ツリーに",brandTitle:"星光のクリスマスツリー",defaultMeta:"X投稿・Bilibiliリンク対応 · 反応とコメントが星光に変わる",defaultSubtitle:"URLにX/Bilibiliリンクを追加、または下に貼り付けて同期",gestureHint:"ドラッグで360°回転 · スクロールで拡大縮小 · ダブルクリックでリセット",restoreUi:"✦ コントロールを表示",panelTitle:"X / Bilibili 星光シンク",inputPlaceholder:"X投稿やBilibili動画のURLを貼り付け (x.com / bilibili.com / BV)…",syncBtn:"同期",previewLabel:"エンゲージメント試算",viewsUnit:"回表示",wishPlaceholder:"願いごとを書いてツリーに星として飾る…",hangWishBtn:"星を飾る",copyLink:"リンクをコピー",shareOnX:"Xでシェア",tryLiveX:"X投稿を試す",tryBili:"Bilibiliを試す",closePanel:"パネルを閉じる",closeDetail:"コメント詳細を閉じる",switchLanguage:"言語を切替",switchThemeAria:"ツリースタイルを切替",themeSuffix:"テーマ",dockTrafficTitle:"X投稿・Bilibili動画を連携／粒子を調整",dockCommentsTitle:"コメント星光の表示切替",dockLiveTitle:"リアルタイム増加を再現",dockRotateTitle:"自動回転 (Space)",dockReplayTitle:"星雨の集束アニメーションを再生",dockPureTitle:"ピュア鑑賞モード (H)",starlightWishTag:"✧ 星光の願い",danmakuLabel:"弾幕",yourWishAuthor:"あなたの願い",yourWishHandle:"you",themes:{"aurora-prism":"オーロラプリズム","frost-crystal":"氷晶の雪夜","gilded-noel":"黄金ノエル","sakura-dream":"桜雪の夢","cyber-neon":"サイバーネオン"},stages:{firstSpark:"初星の芽生え",starlitTree:"星葉の輝き",bubbleHalo:"光泡のベール",stardustGalaxy:"星屑の銀河",auroraBloom:"オーロラの開花",fullRadiance:"満天の星輝",auroraRise:"極光の目覚め",fullAurora:"満天のオーロラ"},xMetricLabels:["表示 · 星葉","いいね · 光泡","リポスト · 星屑","返信 · オーロラ"],biliMetricLabels:["再生 · 星葉","いいね · 光泡","シェア · 星屑","コメント · 極光"],videoMetricLabels:["星葉","光泡","星屑","オーロラ"],xArrivalLabels:["表示","いいね","リポスト","返信"],biliArrivalLabels:["再生","いいね","シェア","コメント"],videoArrivalLabels:["星葉","光泡","星屑","オーロラ"],xPresets:["新芽","上昇","話題","大反響"],videoPresets:["微光","星葉","光泡","星屑","極光"],fetchingX:"X投稿のデータと返信を取得中…",fetchingBili:"Bilibili動画のデータとコメントを取得中…",invalidUrl:"有効なX投稿またはBilibili動画のURL（BV / av / b23.tv）を入力してください。",xLoadFailed:"このX投稿を読み込めませんでした（非公開・削除または一時的な制限）。",biliLoadFailed:"このBilibili動画を読み込めませんでした。URLやBV番号をご確認ください。",classicPost:"クラシック投稿",liveStreamMeta:e=>`ライブ増加シミュレーション · ${e} 回表示`,liveStreamSub:"4層の星光粒子へリアルタイムに光が集まっています",xMeta:(e,a,t)=>`X @${e} · ${a} 表示${t>0?` · ${t} 件の返信が周回中`:""}`,biliMeta:(e,a,t,i,r)=>`Bilibili ${e} (${a}) · ${t} 再生${i>0?` · ${i} 件の${r?"弾幕":"コメント"}`:""}`,syncedLabel:(e,a)=>`同期済み ${e}：${a}`,arrivalXCaption:e=>`@${e} · Xの星光を集めています`,arrivalBiliCaption:(e,a)=>`Bilibili ${e} · ${a} · 動画の星光を集めています`,xSyncedStatus:(e,a,t,i,r)=>`@${e} を同期 · ${a} · いいね ${t} · リポスト ${i} · ${r} 件の返信が周回中`,biliSyncedStatus:(e,a,t,i,r,o)=>`Bilibili ${e} を同期 · ${a} 再生 · いいね ${t} · シェア ${i} · ${r} 件の${o?"弾幕":"コメント"}が周回中`,wishAddedStatus:e=>`「${e}」が星光になってツリーを巡り始めました ✧`,linkCopiedStatus:e=>`リンクをコピーしました：${e}`,shareXBound:e=>`@${e} のX投稿（表示・いいね・リポスト・返信）を3D粒子クリスマスツリーにしました ✦🎄`,shareBiliBound:e=>`Bilibili動画「${e}」の再生数とコメントを3D粒子クリスマスツリーにしました ✦🎄`,shareDefault:"X投稿やBilibili動画のリアクションで輝く3D粒子クリスマスツリー ✦🎄 リンクを貼って試してみて！",autoSyncedVideo:e=>`動画を自動同期 · ${e} 回再生`,demoComments:[{id:"demo-ja-1",authorName:"星旅人",handle:"star_wanderer",avatarUrl:"",text:"メリークリスマス！静かな願いが星光になりますように ✨",likes:128,createdTimestamp:0},{id:"demo-ja-2",authorName:"Luna",handle:"luna_dev",avatarUrl:"",text:"いいねもリポストも返信も、すべてツリーの星屑に変わります",likes:94,createdTimestamp:0},{id:"demo-ja-3",authorName:"オーロラ",handle:"aurora_sky",avatarUrl:"",text:"ツリーを回すあなたに穏やかな冬の夜が訪れますように ❄️",likes:76,createdTimestamp:0},{id:"demo-ja-4",authorName:"Nova",handle:"nova_pixel",avatarUrl:"",text:"X投稿やBilibiliリンクを貼るだけで夜空が輝きます！",likes:62,createdTimestamp:0},{id:"demo-ja-5",authorName:"冬の手紙",handle:"winter_letter",avatarUrl:"",text:"みんなのコメントで北のオーロラを灯そう ～",likes:51,createdTimestamp:0},{id:"demo-ja-6",authorName:"Kira",handle:"kira_spark",avatarUrl:"",text:"新しい一年もさらにきらめきますように ✦",likes:43,createdTimestamp:0}]},ko:{htmlLang:"ko",pageTitle:"별빛 크리스마스 트리 · X 게시물과 Bilibili 영상을 3D 입자 트리로",brandTitle:"별빛 크리스마스 트리",defaultMeta:"X 게시물 · Bilibili 링크 지원 · 반응과 댓글이 별빛이 됩니다",defaultSubtitle:"URL 뒤에 X / Bilibili 링크를 붙이거나 아래에 붙여넣으세요",gestureHint:"드래그로 360° 회전 · 스크롤 확대/축소 · 더블클릭 초기화",restoreUi:"✦ 컨트롤 표시",panelTitle:"X · Bilibili 별빛 동기화",inputPlaceholder:"X 또는 Bilibili 링크 붙여넣기 (x.com / bilibili.com / BV)…",syncBtn:"동기화",previewLabel:"반응 에너지 미리보기",viewsUnit:"조회",wishPlaceholder:"트리에 띄울 겨울 소원을 적어보세요…",hangWishBtn:"소원 달기",copyLink:"링크 복사",shareOnX:"X에 공유",tryLiveX:"X 게시물 체험",tryBili:"Bilibili 체험",closePanel:"패널 닫기",closeDetail:"댓글 상세 닫기",switchLanguage:"언어 변경",switchThemeAria:"트리 스타일 변경",themeSuffix:"테마",dockTrafficTitle:"X / Bilibili 링크 연결 및 별빛 조절",dockCommentsTitle:"떠다니는 댓글 별빛 토글",dockLiveTitle:"실시간 성장 시뮬레이션",dockRotateTitle:"자동 회전 (Space)",dockReplayTitle:"별비 응집 애니메이션 다시 보기",dockPureTitle:"순수 감상 모드 (H)",starlightWishTag:"✧ 별빛 소원",danmakuLabel:"탄막",yourWishAuthor:"나의 소원",yourWishHandle:"you",themes:{"aurora-prism":"오로라 프리즘","frost-crystal":"빙정 설야","gilded-noel":"길디드 노엘","sakura-dream":"벚꽃 꿈결","cyber-neon":"사이버 네온"},stages:{firstSpark:"첫 별빛",starlitTree:"별잎 개화",bubbleHalo:"빛방울 후광",stardustGalaxy:"성운 은하",auroraBloom:"오로라 절정",fullRadiance:"만성 찬란",auroraRise:"오로라 여명",fullAurora:"가득한 오로라"},xMetricLabels:["조회 · 별잎","좋아요 · 빛방울","재게시 · 성운","답글 · 오로라"],biliMetricLabels:["재생 · 별잎","좋아요 · 빛방울","공유 · 성운","댓글 · 오로라"],videoMetricLabels:["별잎","빛방울","성운","오로라"],xArrivalLabels:["조회","좋아요","재게시","답글"],biliArrivalLabels:["재생","좋아요","공유","댓글"],videoArrivalLabels:["별잎","빛방울","성운","오로라"],xPresets:["새싹","상승","화제","초대형"],videoPresets:["미광","별잎","빛방울","은하","오로라"],fetchingX:"X 게시물 데이터와 답글을 불러오는 중…",fetchingBili:"Bilibili 영상 통계와 댓글을 불러오는 중…",invalidUrl:"유효한 X 게시물 또는 Bilibili 링크(BV / av / b23.tv)를 입력해 주세요.",xLoadFailed:"이 X 게시물을 불러올 수 없습니다(비공개, 삭제 또는 일시적 제한).",biliLoadFailed:"이 Bilibili 영상을 불러올 수 없습니다. 링크나 BV 번호를 확인해 주세요.",classicPost:"클래식 게시물",liveStreamMeta:e=>`실시간 별빛 성장 중 · ${e} 조회`,liveStreamSub:"실시간 반응이 4개 별빛 입자 층으로 흘러들고 있습니다",xMeta:(e,a,t)=>`X @${e} · ${a} 조회${t>0?` · 댓글 ${t}개 공전 중`:""}`,biliMeta:(e,a,t,i,r)=>`Bilibili ${e} (${a}) · ${t} 재생${i>0?` · ${r?"탄막":"댓글"} ${i}개`:""}`,syncedLabel:(e,a)=>`${e} 동기화됨: ${a}`,arrivalXCaption:e=>`@${e} · X 별빛을 모으는 중`,arrivalBiliCaption:(e,a)=>`Bilibili ${e} · ${a} · 영상 별빛을 모으는 중`,xSyncedStatus:(e,a,t,i,r)=>`@${e} 동기화 완료 · ${a} · 좋아요 ${t} · 재게시 ${i} · 답글 ${r}개`,biliSyncedStatus:(e,a,t,i,r,o)=>`Bilibili ${e} 동기화 완료 · ${a} 재생 · 좋아요 ${t} · 공유 ${i} · ${o?"탄막":"댓글"} ${r}개`,wishAddedStatus:e=>`"${e}" 소원이 별빛이 되어 트리를 돕니다 ✧`,linkCopiedStatus:e=>`링크가 복사되었습니다: ${e}`,shareXBound:e=>`@${e}님의 X 게시물(조회수·좋아요·재게시·답글)을 3D 입자 크리스마스 트리로 만들었어요 ✦🎄`,shareBiliBound:e=>`Bilibili 영상 "${e}"을 3D 별빛 입자 크리스마스 트리로 만들었어요 ✦🎄`,shareDefault:"X 게시물과 Bilibili 영상 반응으로 빛나는 3D 입자 크리스마스 트리 ✦🎄 링크를 붙여넣어 보세요!",autoSyncedVideo:e=>`영상 자동 동기화 · ${e} 재생`,demoComments:[{id:"demo-ko-1",authorName:"별빛 여행자",handle:"star_wanderer",avatarUrl:"",text:"메리 크리스마스! 모든 조용한 소원이 별빛이 되길 ✨",likes:128,createdTimestamp:0},{id:"demo-ko-2",authorName:"Luna",handle:"luna_dev",avatarUrl:"",text:"좋아요와 공유, 댓글 하나하나가 트리 위 반짝이는 성운이 돼요",likes:94,createdTimestamp:0},{id:"demo-ko-3",authorName:"오로라",handle:"aurora_sky",avatarUrl:"",text:"이 트리를 돌리는 모든 분께 포근한 겨울밤이 함께하길 ❄️",likes:76,createdTimestamp:0},{id:"demo-ko-4",authorName:"Nova",handle:"nova_pixel",avatarUrl:"",text:"X 게시물이나 Bilibili 링크만 붙여넣으면 별빛 하늘이 열립니다!",likes:62,createdTimestamp:0},{id:"demo-ko-5",authorName:"겨울 편지",handle:"winter_letter",avatarUrl:"",text:"우리의 댓글로 북극 오로라를 함께 밝혀요 ～",likes:51,createdTimestamp:0},{id:"demo-ko-6",authorName:"Kira",handle:"kira_spark",avatarUrl:"",text:"새해에도 더 눈부시게 빛나기를 ✦",likes:43,createdTimestamp:0}]},es:{htmlLang:"es",pageTitle:"Árbol de Luz Estelar · Convierte Posts de X o Videos de Bilibili en un Árbol 3D",brandTitle:"Árbol Estelar",defaultMeta:"Añade un enlace de X o Bilibili · Convierte reacciones y respuestas en estrellas",defaultSubtitle:"Añade un enlace de X o Bilibili a la URL, o pégalo abajo",gestureHint:"Arrastra para girar 360° · Rueda para zoom · Doble clic para centrar",restoreUi:"✦ Mostrar controles",panelTitle:"Sincronizar X y Bilibili",inputPlaceholder:"Pega un enlace de X o Bilibili (x.com / bilibili.com / BV)…",syncBtn:"Sincronizar",previewLabel:"Vista previa de energía",viewsUnit:"vistas",wishPlaceholder:"Escribe un deseo para que orbite en el árbol…",hangWishBtn:"Colgar deseo",copyLink:"Copiar enlace",shareOnX:"Compartir en X",tryLiveX:"Probar post de X",tryBili:"Probar Bilibili",closePanel:"Cerrar panel",closeDetail:"Cerrar detalle",switchLanguage:"Cambiar idioma",switchThemeAria:"Cambiar estilo del árbol",themeSuffix:"tema",dockTrafficTitle:"Vincular X / Bilibili o ajustar intensidad",dockCommentsTitle:"Mostrar u ocultar comentarios en órbita",dockLiveTitle:"Simular crecimiento en vivo",dockRotateTitle:"Rotación automática (Espacio)",dockReplayTitle:"Repetir lluvia de estrellas",dockPureTitle:"Vista pura (H)",starlightWishTag:"✧ Deseo estelar",danmakuLabel:"Danmaku",yourWishAuthor:"Tu deseo",yourWishHandle:"tú",themes:{"aurora-prism":"Prisma Aurora","frost-crystal":"Cristal Helado","gilded-noel":"Navidad Dorada","sakura-dream":"Sueño Sakura","cyber-neon":"Neón Ciber"},stages:{firstSpark:"Primera Chispa",starlitTree:"Árbol Estrellado",bubbleHalo:"Halo de Burbujas",stardustGalaxy:"Galaxia Estelar",auroraBloom:"Aurora en Flor",fullRadiance:"Resplandor Total",auroraRise:"Alba Boreal",fullAurora:"Aurora Plena"},xMetricLabels:["Vistas · Estrellas","Me gusta · Halo","Reposts · Polvo","Respuestas · Cielo"],biliMetricLabels:["Vistas · Estrellas","Me gusta · Halo","Compartidos · Polvo","Comentarios · Cielo"],videoMetricLabels:["Estrellas","Burbujas","Polvo","Aurora"],xArrivalLabels:["Vistas","Me gusta","Reposts","Respuestas"],biliArrivalLabels:["Vistas","Me gusta","Compartidos","Comentarios"],videoArrivalLabels:["Estrellas","Burbujas","Polvo","Aurora"],xPresets:["Inicio","Subida","Viral","Mega"],videoPresets:["Chispa","Estrellas","Halo","Galaxia","Aurora"],fetchingX:"Obteniendo métricas y respuestas de X…",fetchingBili:"Obteniendo datos y comentarios de Bilibili…",invalidUrl:"Ingresa un enlace válido de X o Bilibili (bilibili.com, BV, av o b23.tv).",xLoadFailed:"No se pudo cargar este post de X (privado, eliminado o con límite temporal).",biliLoadFailed:"No se pudo cargar este video de Bilibili. Verifica el enlace o código BV.",classicPost:"post clásico",liveStreamMeta:e=>`Crecimiento en vivo · ${e} vistas`,liveStreamSub:"Simulando tráfico en vivo fluyendo hacia las 4 capas de partículas",xMeta:(e,a,t)=>`X @${e} · ${a} vistas${t>0?` · ${t} en órbita`:""}`,biliMeta:(e,a,t,i,r)=>`Bilibili ${e} (${a}) · ${t} vistas${i>0?` · ${i} ${r?"danmaku":"comentarios"}`:""}`,syncedLabel:(e,a)=>`Sincronizado ${e}: ${a}`,arrivalXCaption:e=>`@${e} · Reuniendo luz estelar de X`,arrivalBiliCaption:(e,a)=>`Bilibili ${e} · ${a} · Reuniendo luz estelar`,xSyncedStatus:(e,a,t,i,r)=>`@${e} · ${a} · ${t} me gusta · ${i} reposts · ${r} respuestas en órbita`,biliSyncedStatus:(e,a,t,i,r,o)=>`Bilibili ${e} · ${a} vistas · ${t} me gusta · ${i} compartidos · ${r} ${o?"danmaku":"comentarios"}`,wishAddedStatus:e=>`"${e}" ahora orbita en el árbol como luz estelar ✧`,linkCopiedStatus:e=>`Enlace copiado: ${e}`,shareXBound:e=>`Convertí el post de @${e} en un árbol de Navidad 3D de partículas brillantes ✦🎄`,shareBiliBound:e=>`Convertí el video de Bilibili "${e}" en un árbol de Navidad 3D de partículas estelares ✦🎄`,shareDefault:"Convierte cualquier enlace de X o Bilibili en un árbol de Navidad 3D de luz estelar ✦🎄",autoSyncedVideo:e=>`Video sincronizado · ${e} vistas`,demoComments:[{id:"demo-es-1",authorName:"Luz Estelar",handle:"star_wanderer",avatarUrl:"",text:"¡Feliz Navidad! Que cada deseo silencioso se vuelva luz de estrellas ✨",likes:128,createdTimestamp:0},{id:"demo-es-2",authorName:"Luna",handle:"luna_dev",avatarUrl:"",text:"Cada me gusta, compartido y respuesta brilla en este árbol",likes:94,createdTimestamp:0},{id:"demo-es-3",authorName:"Aurora",handle:"aurora_sky",avatarUrl:"",text:"Noches tranquilas de invierno para quienes hacen girar este árbol ❄️",likes:76,createdTimestamp:0},{id:"demo-es-4",authorName:"Nova",handle:"nova_pixel",avatarUrl:"",text:"¡Pega cualquier enlace de X o Bilibili para encender la aurora!",likes:62,createdTimestamp:0},{id:"demo-es-5",authorName:"Nota de Invierno",handle:"winter_letter",avatarUrl:"",text:"Iluminemos juntos la aurora boreal con nuestros deseos ～",likes:51,createdTimestamp:0},{id:"demo-es-6",authorName:"Kira",handle:"kira_spark",avatarUrl:"",text:"Por brillar aún más fuerte en el año nuevo ✦",likes:43,createdTimestamp:0}]}},g={stars:1e4,bubbles:2e4,stardust:4e4,aurora:3e4},Ma=g.stars+g.bubbles+g.stardust+g.aurora,H={views:25e3,likes:1500,reposts:300,replies:80},Aa=[{label:"Spark",views:500},{label:"Stars",views:9800},{label:"Halo",views:28e3},{label:"Galaxy",views:66e3},{label:"Aurora",views:97002}],ka=[{label:"New",metrics:{views:320,likes:18,reposts:5,replies:4}},{label:"Rising",metrics:{views:6800,likes:420,reposts:76,replies:24}},{label:"Viral",metrics:{views:48e3,likes:2600,reposts:420,replies:96}},{label:"Mega",metrics:{views:32e4,likes:12800,reposts:2400,replies:580}}];function Ve(e,a){if(e<=0)return 0;const t=Math.min(1,e/a);return Math.min(1,Math.max(.035,Math.pow(t,.56)))}function Et(e){const a=Math.max(0,Math.floor(Number.isFinite(e.views)?e.views:0)),t=Math.max(0,Math.floor(Number.isFinite(e.likes)?e.likes:0)),i=Math.max(0,Math.floor(Number.isFinite(e.reposts)?e.reposts:0)),r=Math.max(0,Math.floor(Number.isFinite(e.replies)?e.replies:0)),o=a>0?a:Math.max(t*18+i*40+r*30,0),s=Ve(o,H.views),n=Ve(t,H.likes),c=Ve(i,H.reposts),m=Ve(r,H.replies),d=Math.round(s*g.stars),h=Math.round(n*g.bubbles),l=Math.round(c*g.stardust),u=Math.round(m*g.aurora),f=o/H.views+t/H.likes+i/H.reposts+r/H.replies,p=Math.min(1,Math.max(0,(f-4)/8));let x=0,b="firstSpark",M="First Spark";r>0&&m>=.72?(x=3,b=p>.2?"fullRadiance":"auroraBloom",M=p>.2?"Full Radiance":"Aurora Bloom"):i>0&&c>=.45?(x=2,b="stardustGalaxy",M="Stardust Galaxy"):t>0&&n>=.3?(x=1,b="bubbleHalo",M="Bubble Halo"):o>=1500&&(x=0,b="starlitTree",M="Starlit Tree");const A=e.platform==="bilibili"?"bilibili":"x";return{mode:A,views:o,metricValues:[o,t,i,r],metricLabels:A==="bilibili"?["Views · Stars","Likes · Halo","Shares · Dust","Replies · Sky"]:["Views · Stars","Likes · Halo","Reposts · Dust","Replies · Sky"],stars:d,starsMax:g.stars,bubbles:h,bubblesMax:g.bubbles,stardust:l,stardustMax:g.stardust,aurora:u,auroraMax:g.aurora,starsProgress:s,bubblesProgress:n,stardustProgress:c,auroraProgress:m,overdrive:p,activeTier:x,stageKey:b,stageLabel:M}}function Ta(e){const a=Math.max(0,Math.floor(Number.isFinite(e)?e:0)),t=Math.min(a,g.stars),i=Math.max(0,a-g.stars),r=Math.min(i,g.bubbles),o=Math.max(0,i-g.bubbles),s=Math.min(o,g.stardust),n=Math.max(0,o-g.stardust),c=Math.min(n,g.aurora),m=Math.min(1,Math.max(0,a-Ma)/1e5);let d=0,h="firstSpark",l="First Spark";return a>=7e4?(d=3,h=a>=1e5?"fullAurora":"auroraRise",l=a>=1e5?"Full Aurora":"Aurora Rise"):a>=3e4?(d=2,h="stardustGalaxy",l="Stardust Galaxy"):a>=1e4?(d=1,h="bubbleHalo",l="Bubble Halo"):a>=3e3&&(d=0,h="starlitTree",l="Starlit Tree"),{mode:"video",views:a,metricValues:[t,r,s,c],metricLabels:["Stars","Bubbles","Stardust","Aurora"],stars:t,starsMax:g.stars,bubbles:r,bubblesMax:g.bubbles,stardust:s,stardustMax:g.stardust,aurora:c,auroraMax:g.aurora,starsProgress:t/g.stars,bubblesProgress:r/g.bubbles,stardustProgress:s/g.stardust,auroraProgress:c/g.aurora,overdrive:m,activeTier:d,stageKey:h,stageLabel:l}}const We=Math.log10(10),Rt=Math.log10(15e4);function Ba(e){const a=Math.max(10,Math.min(15e4,e)),t=(Math.log10(a)-We)/(Rt-We);return Math.round(t*1e3)}function La(e){const a=Math.max(0,Math.min(1,e/1e3)),t=Math.pow(10,We+a*(Rt-We));return t<100?Math.round(t):t<1e3?Math.round(t/10)*10:t<1e4?Math.round(t/50)*50:Math.round(t/100)*100}function Ea(){return typeof window>"u"?!1:/(^|\.)(bilibili\.com|bilibilitoy\.com)$/i.test(window.location.hostname)}function $t(){if(typeof window>"u"||!Ea())return null;const e=window.toy;return!e||typeof e!="object"?null:e}function It(e){if(!e)return[];if(Array.isArray(e))return e;if(typeof e=="object"){const a=e;for(const t of["videos","list","items","archives","data"]){const i=a[t];if(Array.isArray(i))return i;if(i&&typeof i=="object"){const r=It(i);if(r.length>0)return r}}}return[]}function Ra(e,a=""){const t=e.bvid||(e.aid?`av${e.aid}`:""),i=Number(e.stat?.view??e.stat?.play??e.view??e.play??0);return!t&&!Number.isFinite(i)?null:{bvid:t||"author-video",title:e.title||t||"Linked Video",author:a,views:Math.max(0,Math.floor(Number.isFinite(i)?i:0)),likes:Number(e.stat?.like??e.like??0)||0,coins:Number(e.stat?.coin??e.coin??0)||0,source:"toy-sdk"}}async function $a(e){const a=$t();if(!a)return null;let t="";try{const i=await a.getAuthorProfile?.();t=i?.name||i?.uname||""}catch{}if(a.getAuthorVideoRange)try{const i=Math.floor(Date.now()/1e3),r=i-360*24*60*60,o=await a.getAuthorVideoRange({start:r,end:i}),s=It(o);if(s.length>0){const n=[...s].sort((h,l)=>Number(l.pubdate??l.created??0)-Number(h.pubdate??h.created??0)),m=n.find(h=>/christmas|starlight|tree|圣诞|星愿/i.test(h.title||""))??n[0],d=Ra(m,t);if(d)return d}}catch{return null}return null}const Ia=`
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
`,Na=`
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
`,_a=`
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
`,Ua=`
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
`,Va=`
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
`,Fa=`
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
`,Da=`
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
`,Xa=`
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
`,za=`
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
`,Ha=`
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
`,Oa=`
  varying vec3 vWorldDir;
  void main() {
    vWorldDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Wa=`
  uniform vec3 uCenterColor;
  uniform vec3 uEdgeColor;
  varying vec3 vWorldDir;

  void main() {
    float horizon = 1.0 - clamp(abs(vWorldDir.y), 0.0, 1.0);
    float radial = smoothstep(0.0, 1.0, pow(max(horizon, 0.0001), 1.6));
    vec3 col = mix(uEdgeColor, uCenterColor, radial * 0.75);
    gl_FragColor = vec4(col, 1.0);
  }
`,ja=`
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
`,Ga=`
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
`,R=g.stars,te=g.bubbles,O=g.stardust,Se=220,St=360,W=-2.02,ae=4.52,qa=W+ae;function pe(e){let a=e>>>0;return()=>{a|=0,a=a+1831565813|0;let t=Math.imul(a^a>>>15,1|a);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Ze(e){const a=Math.max(1e-6,e()),t=e();return Math.sqrt(-2*Math.log(a))*Math.cos(2*Math.PI*t)}function Ka(){const a=document.createElement("canvas");a.width=128,a.height=128;const t=a.getContext("2d"),i=128/2;t.clearRect(0,0,128,128),t.translate(i,i);const r=t.createRadialGradient(0,0,2,0,0,i*.85);r.addColorStop(0,"rgba(255,255,255,0.45)"),r.addColorStop(.45,"rgba(225,242,255,0.14)"),r.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=r,t.beginPath(),t.arc(0,0,i*.85,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(255,255,255,0.95)",t.lineCap="round";const o=i*.72;for(let n=0;n<6;n++){t.save(),t.rotate(n*Math.PI/3),t.lineWidth=3.2,t.beginPath(),t.moveTo(0,0),t.lineTo(0,-o),t.stroke(),t.lineWidth=2.4;const c=o*.25;t.beginPath(),t.moveTo(-c*.72,-20.275199999999998-c*.65),t.lineTo(0,-20.275199999999998),t.lineTo(c*.72,-20.275199999999998-c*.65),t.stroke(),t.lineWidth=2;const m=o*.19;t.beginPath(),t.moveTo(-m*.72,-33.1776-m*.65),t.lineTo(0,-33.1776),t.lineTo(m*.72,-33.1776-m*.65),t.stroke(),t.restore()}t.fillStyle="#ffffff",t.beginPath(),t.arc(0,0,4.2,0,Math.PI*2),t.fill();const s=new xa(a);return s.needsUpdate=!0,s}function Me(e){const a=Math.max(0,Math.min(1,e)),t=2.02*Math.pow(1-a,.88)+.04,i=Math.exp(-a*9.5)*.18,r=1+.045*Math.sin(a*Math.PI*6.5);return(t+i)*r}function Qe(e){return{starPalette:e.starPalette.map(a=>new E(a)),bubbleLow:new E(e.bubbleLow),bubbleHigh:new E(e.bubbleHigh),dustCore:new E(e.dustCore),dustOuter:new E(e.dustOuter),auroraPrimary:new E(e.auroraPrimary),auroraSecondary:new E(e.auroraSecondary),topperCore:new E(e.topperCore),topperHalo:new E(e.topperHalo),bgCenter:new E(e.bgCenter),bgEdge:new E(e.bgEdge),snowTint:new E(e.snowTint),bloomStrength:e.bloomStrength}}class Ya{container;renderer;scene;camera;controls;composer;bloomPass;clock=new ia;treeGroup=new ra;starMaterial;bubbleMaterial;dustMaterial;auroraMaterials=[];topperMaterial;skyMaterial;snowMaterial;snowGeometry;snowVelocities;snowPhases;commentPoints=null;commentMaterial;commentAnchors=[];commentProjectionCb=null;commentsVisible=!0;tmpWorldPos=new Q;tmpViewPos=new Q;tmpCenterView=new Q;tmpProjPos=new Q;currentColors;targetColors;currentProgress={stars:0,bubbles:0,stardust:0,aurora:0,overdrive:0};targetProgress={stars:1,bubbles:1,stardust:1,aurora:1,overdrive:0};arrivalActive=!1;arrivalElapsed=0;arrivalDuration=4.6;arrivalValue=1;arrivalCb=null;defaultCamPos=new Q(0,1.02,11.45);defaultTarget=new Q(0,.05,0);cameraResetting=!1;autoRotateEnabled=!0;userDragging=!1;rafId=0;disposed=!1;constructor(a,t,i){this.container=a,this.currentColors=Qe(t),this.targetColors=Qe(t);const r=a.clientWidth||window.innerWidth,o=a.clientHeight||window.innerHeight,s=Math.min(window.devicePixelRatio||1,2);this.renderer=new oa({antialias:!0,powerPreference:"high-performance",alpha:!1}),this.renderer.setSize(r,o),this.renderer.setPixelRatio(s),this.renderer.toneMapping=sa,this.renderer.toneMappingExposure=1.05,this.renderer.outputColorSpace=na,a.appendChild(this.renderer.domElement),this.scene=new la,this.scene.background=new E("#040508"),this.camera=new ca(42,r/o,.1,120),this.camera.position.copy(this.defaultCamPos),this.controls=new ua(this.camera,this.renderer.domElement),this.controls.target.copy(this.defaultTarget),this.controls.enableDamping=!0,this.controls.dampingFactor=.055,this.controls.enablePan=!1,this.controls.rotateSpeed=.72,this.controls.zoomSpeed=.75,this.controls.minDistance=5.2,this.controls.maxDistance=15.5,this.controls.minPolarAngle=.56,this.controls.maxPolarAngle=1.72,this.controls.autoRotate=!1,this.controls.addEventListener("start",()=>{this.userDragging=!0,this.cameraResetting=!1}),this.controls.addEventListener("end",()=>{this.userDragging=!1}),this.composer=new da(this.renderer),this.composer.setPixelRatio(s),this.composer.setSize(r,o),this.composer.addPass(new ma(this.scene,this.camera)),this.bloomPass=new ha(new fa(r,o),t.bloomStrength,.52,.66),this.composer.addPass(this.bloomPass),this.composer.addPass(new pa),this.buildSkyBackdrop(),this.buildBackgroundStars(),this.buildAuroraCurtains(),this.scene.add(this.treeGroup),this.treeGroup.position.y=.28,this.buildStardustBase(),this.buildStarTree(s),this.buildBubbleHalo(s),this.buildCommentParticles(s),this.buildApexTopper(),this.buildSnowflakes(),this.setBreakdown(i,!0),window.addEventListener("resize",this.handleResize),this.renderer.domElement.addEventListener("dblclick",this.resetCamera),this.animate()}buildSkyBackdrop(){const a=new ba(48,32,24);this.skyMaterial=new ee({vertexShader:Oa,fragmentShader:Wa,side:va,depthWrite:!1,uniforms:{uCenterColor:{value:this.currentColors.bgCenter.clone()},uEdgeColor:{value:this.currentColors.bgEdge.clone()}}});const t=new Ye(a,this.skyMaterial);t.renderOrder=-10,this.scene.add(t)}buildBackgroundStars(){const a=pe(99107),t=new Float32Array(St*3);for(let s=0;s<St;s++){const n=a()*Math.PI*2,c=Math.acos(2*a()-1),m=24+a()*14;t[s*3]=m*Math.sin(c)*Math.cos(n),t[s*3+1]=m*Math.cos(c),t[s*3+2]=m*Math.sin(c)*Math.sin(n)}const i=new he;i.setAttribute("position",new w(t,3));const r=new Ct({color:14412542,size:.085,transparent:!0,opacity:.34,depthWrite:!1,blending:z}),o=new fe(i,r);o.renderOrder=-8,this.scene.add(o)}buildAuroraCurtains(){const a=[{radius:15.5,yBottom:2.95,height:6.4,seed:1.2,arcStart:-Math.PI*1.15,arcLen:Math.PI*1.85},{radius:18.2,yBottom:3.3,height:7.2,seed:4.7,arcStart:-Math.PI*.45,arcLen:Math.PI*1.95},{radius:21,yBottom:2.7,height:7.8,seed:8.3,arcStart:Math.PI*.15,arcLen:Math.PI*1.85}];for(const t of a){const i=new ga(t.radius*.94,t.radius,t.height,128,12,!0,t.arcStart,t.arcLen);i.translate(0,t.yBottom+t.height*.5,0);const r=new ee({vertexShader:Da,fragmentShader:Xa,transparent:!0,depthWrite:!1,side:wa,blending:z,uniforms:{uTime:{value:0},uIntensity:{value:0},uSeed:{value:t.seed},uColorA:{value:this.currentColors.auroraPrimary.clone()},uColorB:{value:this.currentColors.auroraSecondary.clone()}}}),o=new Ye(i,r);o.renderOrder=-5,this.auroraMaterials.push(r),this.scene.add(o)}}buildStarTree(a){const t=pe(20261225),i=new Float32Array(R*3),r=new Float32Array(R*3),o=new Float32Array(R),s=new Float32Array(R),n=new Float32Array(R),c=new Float32Array(R),m=new Float32Array(R),d=new Float32Array(R),h=new Float32Array(R),l=.6180339887498949,u=Math.floor(R*.77),f=Math.floor(R*.89);for(let b=0;b<R;b++){o[b]=(b*l+t()*.015)%1;let M=0,A=0,k=0,T=0,J=14,X=0;if(b<u){const I=b%2,B=t(),S=1-Math.pow(1-B,.72),F=Me(S),_e=S*Math.PI*2*5.25+I*Math.PI,Ue=.27*(1-.52*S)+.055,ea=.18*(1-.46*S)+.04,wt=Math.pow(t(),.62),yt=t()*Math.PI*2,ta=S<.08?Math.pow((.08-S)/.08,1.5)*.22:0,xt=Math.max(.02,F+Math.cos(yt)*Ue*wt+ta),aa=(t()-.5)*.16,Ke=_e+aa;M=Math.cos(Ke)*xt,k=Math.sin(Ke)*xt,A=W+S*ae+Math.sin(yt)*ea*wt,T=(S*2.05+I*.48+Ke/(Math.PI*2)*.07+(t()-.5)*.04)%1,T<0&&(T+=1),J=(10.5+t()*11.5)*(1.06-.25*S),X=0}else if(b<f){const I=t(),B=1-Math.pow(1-I,.76),F=Me(B)*(.34+t()*.52),Z=t()*Math.PI*2;M=Math.cos(Z)*F,k=Math.sin(Z)*F,A=W+B*ae+(t()-.5)*.14,T=(B*2.05+Z/(Math.PI*2)*.22)%1,J=(9.5+t()*10)*(1.02-.24*B),X=0}else{const I=b%2,B=t(),S=1-Math.pow(1-B,.78),F=Me(S),_e=S*Math.PI*2*5.25+I*Math.PI+(t()-.5)*.34,Ue=F*(.94+t()*.22);M=Math.cos(_e)*Ue,k=Math.sin(_e)*Ue,A=W+S*ae+(t()-.5)*.2,T=(S*2.05+I*.48+(t()-.5)*.06)%1,T<0&&(T+=1),J=(18+t()*17)*(1.05-.24*S),X=1}i[b*3]=M,i[b*3+1]=A,i[b*3+2]=k,s[b]=J,n[b]=T;const $e=(t()-.5)*9.8,Ie=(t()-.5)*5.8;r[b*3]=$e,r[b*3+1]=4.5+t()*3.4,r[b*3+2]=Ie,c[b]=t(),m[b]=(t()-.5)*.48,d[b]=X;const Ne=Math.max(0,Math.min(1,(A-W)/ae));h[b]=Ne*.22+t()*.24}const p=new he;p.setAttribute("position",new w(i,3)),p.setAttribute("aStartPos",new w(r,3)),p.setAttribute("aOrder",new w(o,1)),p.setAttribute("aSize",new w(s,1)),p.setAttribute("aColorT",new w(n,1)),p.setAttribute("aPhase",new w(c,1)),p.setAttribute("aRot",new w(m,1)),p.setAttribute("aHero",new w(d,1)),p.setAttribute("aFallDelay",new w(h,1)),this.starMaterial=new ee({vertexShader:Ia,fragmentShader:Na,transparent:!0,depthWrite:!1,blending:z,uniforms:{uTime:{value:0},uPixelRatio:{value:a},uFillProgress:{value:1},uArrival:{value:1},uOverdrive:{value:0},uPalette:{value:this.currentColors.starPalette.map(b=>b.clone())}}});const x=new fe(p,this.starMaterial);x.renderOrder=2,this.treeGroup.add(x)}buildBubbleHalo(a){const t=pe(417892),i=new Float32Array(te*3),r=new Float32Array(te),o=new Float32Array(te),s=new Float32Array(te),n=new Float32Array(te),c=new Float32Array(te),m=.6180339887498949;for(let l=0;l<te;l++){r[l]=(l*m+t()*.012)%1;const u=t(),f=1-Math.pow(1-u,.76),p=Me(f),x=Math.pow(t(),.42),b=.98+x*(.44+.3*f),M=.1+.28*Math.sin(f*Math.PI),A=p*b+M*x,k=t()*Math.PI*2;i[l*3]=Math.cos(k)*A,i[l*3+1]=W-.04+f*(ae+.28)+(t()-.5)*.22,i[l*3+2]=Math.sin(k)*A,o[l]=4.6+Math.pow(t(),1.5)*11.8,s[l]=f,n[l]=t(),c[l]=t()}const d=new he;d.setAttribute("position",new w(i,3)),d.setAttribute("aOrder",new w(r,1)),d.setAttribute("aSize",new w(o,1)),d.setAttribute("aHeightT",new w(s,1)),d.setAttribute("aPhase",new w(n,1)),d.setAttribute("aDrift",new w(c,1)),this.bubbleMaterial=new ee({vertexShader:_a,fragmentShader:Ua,transparent:!0,depthWrite:!1,blending:z,uniforms:{uTime:{value:0},uPixelRatio:{value:a},uFillProgress:{value:1},uArrival:{value:1},uColorLow:{value:this.currentColors.bubbleLow.clone()},uColorHigh:{value:this.currentColors.bubbleHigh.clone()}}});const h=new fe(d,this.bubbleMaterial);h.renderOrder=3,this.treeGroup.add(h)}buildStardustBase(){const a=pe(883127),t=new Float32Array(O*3),i=new Float32Array(O),r=new Float32Array(O),o=new Float32Array(O),s=new Float32Array(O),n=new Float32Array(O),c=.6180339887498949,m=Math.floor(O*.56);for(let l=0;l<O;l++){i[l]=(l*c+a()*.01)%1;let u=0,f=0,p=0,x=.4;if(l<m){const b=l%2,M=a();u=1.32+Math.pow(M,.72)*2.45;const A=b*Math.PI+2.45*Math.log(u*.78+.52),k=Ze(a)*(.14+.14*M);f=A+k,p=Ze(a)*.045;const T=Math.sin(Math.min(1,Math.max(0,(u-1.3)/2.45))*Math.PI);x=Math.max(.2,Math.min(1,.55+T*.45-Math.abs(k)*.7))}else{u=.58+Math.pow(a(),.62)*3.55,f=a()*Math.PI*2;const b=.5+.5*Math.cos(2*(f-2.45*Math.log(u*.78+.52)));p=Ze(a)*(.065+u*.014),x=.18+b*.46}t[l*3]=Math.cos(f)*u,t[l*3+1]=W-.16+p,t[l*3+2]=Math.sin(f)*u,r[l]=2.6+Math.pow(a(),1.8)*6.8+x*2.2,o[l]=x,s[l]=a(),n[l]=u}const d=new he;d.setAttribute("position",new w(t,3)),d.setAttribute("aOrder",new w(i,1)),d.setAttribute("aSize",new w(r,1)),d.setAttribute("aArmStrength",new w(o,1)),d.setAttribute("aPhase",new w(s,1)),d.setAttribute("aRadius",new w(n,1)),this.dustMaterial=new ee({vertexShader:Va,fragmentShader:Fa,transparent:!0,depthWrite:!1,blending:z,uniforms:{uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uFillProgress:{value:1},uArrival:{value:1},uColorCore:{value:this.currentColors.dustCore.clone()},uColorOuter:{value:this.currentColors.dustOuter.clone()}}});const h=new fe(d,this.dustMaterial);h.renderOrder=1,this.treeGroup.add(h)}buildCommentParticles(a){this.commentMaterial=new ee({vertexShader:ja,fragmentShader:Ga,transparent:!0,depthWrite:!1,blending:z,uniforms:{uTime:{value:0},uPixelRatio:{value:a},uArrival:{value:1},uCoreColor:{value:this.currentColors.topperCore.clone()},uHaloColor:{value:this.currentColors.topperHalo.clone()}}})}setComments(a){if(this.commentPoints&&(this.treeGroup.remove(this.commentPoints),this.commentPoints.geometry.dispose(),this.commentPoints=null),this.commentAnchors=[],!a.length){this.commentProjectionCb?.([]);return}const t=a.slice(0,48),i=pe(739103+t.length*131),r=Math.PI*(3-Math.sqrt(5)),o=t.map(p=>{const x=Math.min(40,Math.max(12,Math.floor(p.text.length*.7))),b=Math.min(18,Math.floor(Math.sqrt(Math.max(0,p.likes))));return 1+x+b}),s=o.reduce((p,x)=>p+x,0),n=new Float32Array(s*3),c=new Float32Array(s),m=new Float32Array(s),d=new Float32Array(s),h=new Float32Array(s),l=.6180339887498949;let u=0;for(let p=0;p<t.length;p++){const x=t[p],M=.14+(t.length===1?.52:(p*l+.13)%1)*.72,A=Me(M),k=p*r+.45,T=A*1.12+.24+p%3*.08,J=Math.cos(k)*T,X=W+M*ae,$e=Math.sin(k)*T,Ie=i();this.commentAnchors.push({comment:x,localPos:new Q(J,X,$e),phase:Ie,slotIndex:p}),n[u*3]=J,n[u*3+1]=X,n[u*3+2]=$e,c[u]=24+Math.min(14,Math.sqrt(Math.max(0,x.likes))*1.6),m[u]=Ie,d[u]=1,h[u]=.65+i()*.35,u++;const Ne=o[p]-1;for(let I=0;I<Ne;I++){const B=(I+1)/Ne,S=k-B*.42+(i()-.5)*.14,F=T+(i()-.5)*(.14+B*.16),Z=X+(i()-.5)*(.14+B*.12)-B*.04;n[u*3]=Math.cos(S)*F,n[u*3+1]=Z,n[u*3+2]=Math.sin(S)*F,c[u]=(3.4+i()*5.2)*(1.15-B*.48),m[u]=i(),d[u]=0,h[u]=i()*.85,u++}}const f=new he;f.setAttribute("position",new w(n,3)),f.setAttribute("aSize",new w(c,1)),f.setAttribute("aPhase",new w(m,1)),f.setAttribute("aIsCore",new w(d,1)),f.setAttribute("aColorMix",new w(h,1)),this.commentPoints=new fe(f,this.commentMaterial),this.commentPoints.renderOrder=4,this.treeGroup.add(this.commentPoints)}setCommentProjectionCallback(a){this.commentProjectionCb=a}setCommentsVisible(a){this.commentsVisible=a,a||this.commentProjectionCb?.([])}buildApexTopper(){const a=new ya(1,1);this.topperMaterial=new ee({vertexShader:za,fragmentShader:Ha,transparent:!0,depthWrite:!1,blending:z,uniforms:{uTime:{value:0},uScale:{value:.72},uOpacity:{value:1},uCoreColor:{value:this.currentColors.topperCore.clone()},uHaloColor:{value:this.currentColors.topperHalo.clone()}}});const t=new Ye(a,this.topperMaterial);t.position.set(0,qa+.16,0),t.renderOrder=5,this.treeGroup.add(t)}buildSnowflakes(){const a=pe(552109),t=new Float32Array(Se*3);this.snowVelocities=new Float32Array(Se),this.snowPhases=new Float32Array(Se);for(let o=0;o<Se;o++){const s=1.6+a()*9.8,n=a()*Math.PI*2;t[o*3]=Math.cos(n)*s,t[o*3+1]=-4.8+a()*12.2,t[o*3+2]=Math.sin(n)*s,this.snowVelocities[o]=.24+a()*.42,this.snowPhases[o]=a()*Math.PI*2}this.snowGeometry=new he,this.snowGeometry.setAttribute("position",new w(t,3));const i=Ka();this.snowMaterial=new Ct({map:i,color:this.currentColors.snowTint.clone(),size:.25,sizeAttenuation:!0,transparent:!0,opacity:.76,depthWrite:!1,blending:z});const r=new fe(this.snowGeometry,this.snowMaterial);r.renderOrder=6,this.scene.add(r)}setTheme(a){this.targetColors=Qe(a)}setBreakdown(a,t=!1){this.targetProgress.stars=a.starsProgress,this.targetProgress.bubbles=a.bubblesProgress,this.targetProgress.stardust=a.stardustProgress,this.targetProgress.aurora=a.auroraProgress,this.targetProgress.overdrive=a.overdrive,t&&Object.assign(this.currentProgress,this.targetProgress)}setAutoRotate(a){this.autoRotateEnabled=a}resetCamera=()=>{this.cameraResetting=!0};playArrival(a){this.arrivalActive=!0,this.arrivalElapsed=0,this.arrivalValue=0,this.arrivalCb=a??null,this.arrivalCb?.(0,!1)}finishArrivalImmediately(){this.arrivalActive&&(this.arrivalActive=!1,this.arrivalValue=1,this.arrivalCb?.(1,!0),this.arrivalCb=null)}handleResize=()=>{if(this.disposed)return;const a=this.container.clientWidth||window.innerWidth,t=this.container.clientHeight||window.innerHeight,i=Math.min(window.devicePixelRatio||1,2);this.camera.aspect=a/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(a,t),this.renderer.setPixelRatio(i),this.composer.setSize(a,t),this.composer.setPixelRatio(i),this.bloomPass.resolution.set(a,t),this.starMaterial.uniforms.uPixelRatio.value=i,this.bubbleMaterial.uniforms.uPixelRatio.value=i,this.dustMaterial.uniforms.uPixelRatio.value=i,this.commentMaterial.uniforms.uPixelRatio.value=i};updateSnow(a,t){const i=this.snowGeometry.getAttribute("position"),r=i.array;for(let o=0;o<Se;o++){const s=o*3,n=this.snowPhases[o];r[s+1]-=this.snowVelocities[o]*a,r[s]+=Math.sin(t*.55+n)*.14*a,r[s+2]+=Math.cos(t*.45+n)*.1*a,r[s+1]<-4.8&&(r[s+1]=7.4)}i.needsUpdate=!0}lerpThemeColors(a){const t=1-Math.exp(-a*4.8),i=this.starMaterial.uniforms.uPalette.value;for(let r=0;r<6;r++)this.currentColors.starPalette[r].lerp(this.targetColors.starPalette[r],t),i[r].copy(this.currentColors.starPalette[r]);this.currentColors.bubbleLow.lerp(this.targetColors.bubbleLow,t),this.currentColors.bubbleHigh.lerp(this.targetColors.bubbleHigh,t),this.bubbleMaterial.uniforms.uColorLow.value.copy(this.currentColors.bubbleLow),this.bubbleMaterial.uniforms.uColorHigh.value.copy(this.currentColors.bubbleHigh),this.currentColors.dustCore.lerp(this.targetColors.dustCore,t),this.currentColors.dustOuter.lerp(this.targetColors.dustOuter,t),this.dustMaterial.uniforms.uColorCore.value.copy(this.currentColors.dustCore),this.dustMaterial.uniforms.uColorOuter.value.copy(this.currentColors.dustOuter),this.currentColors.auroraPrimary.lerp(this.targetColors.auroraPrimary,t),this.currentColors.auroraSecondary.lerp(this.targetColors.auroraSecondary,t);for(const r of this.auroraMaterials)r.uniforms.uColorA.value.copy(this.currentColors.auroraPrimary),r.uniforms.uColorB.value.copy(this.currentColors.auroraSecondary);this.currentColors.topperCore.lerp(this.targetColors.topperCore,t),this.currentColors.topperHalo.lerp(this.targetColors.topperHalo,t),this.topperMaterial.uniforms.uCoreColor.value.copy(this.currentColors.topperCore),this.topperMaterial.uniforms.uHaloColor.value.copy(this.currentColors.topperHalo),this.commentMaterial.uniforms.uCoreColor.value.copy(this.currentColors.topperCore),this.commentMaterial.uniforms.uHaloColor.value.copy(this.currentColors.topperHalo),this.currentColors.bgCenter.lerp(this.targetColors.bgCenter,t),this.currentColors.bgEdge.lerp(this.targetColors.bgEdge,t),this.skyMaterial.uniforms.uCenterColor.value.copy(this.currentColors.bgCenter),this.skyMaterial.uniforms.uEdgeColor.value.copy(this.currentColors.bgEdge),this.currentColors.snowTint.lerp(this.targetColors.snowTint,t),this.snowMaterial.color.copy(this.currentColors.snowTint),this.currentColors.bloomStrength+=(this.targetColors.bloomStrength-this.currentColors.bloomStrength)*t,this.bloomPass.strength=this.currentColors.bloomStrength+this.currentProgress.overdrive*.08}animate=()=>{if(this.disposed)return;this.rafId=requestAnimationFrame(this.animate);const a=Math.min(this.clock.getDelta(),.05),t=this.clock.elapsedTime,i=1-Math.exp(-a*5.2);if(this.currentProgress.stars+=(this.targetProgress.stars-this.currentProgress.stars)*i,this.currentProgress.bubbles+=(this.targetProgress.bubbles-this.currentProgress.bubbles)*i,this.currentProgress.stardust+=(this.targetProgress.stardust-this.currentProgress.stardust)*i,this.currentProgress.aurora+=(this.targetProgress.aurora-this.currentProgress.aurora)*i,this.currentProgress.overdrive+=(this.targetProgress.overdrive-this.currentProgress.overdrive)*i,this.arrivalActive){this.arrivalElapsed+=a;const n=Math.min(1,this.arrivalElapsed/this.arrivalDuration);this.arrivalValue=n;const c=n>=1;this.arrivalCb?.(n,c),c&&(this.arrivalActive=!1,this.arrivalCb=null)}if(this.cameraResetting){const n=1-Math.exp(-a*6.5);this.camera.position.lerp(this.defaultCamPos,n),this.controls.target.lerp(this.defaultTarget,n),this.camera.position.distanceTo(this.defaultCamPos)<.02&&(this.camera.position.copy(this.defaultCamPos),this.controls.target.copy(this.defaultTarget),this.cameraResetting=!1)}this.autoRotateEnabled&&!this.userDragging&&(this.treeGroup.rotation.y+=a*.24),this.starMaterial.uniforms.uTime.value=t,this.starMaterial.uniforms.uFillProgress.value=this.currentProgress.stars,this.starMaterial.uniforms.uArrival.value=this.arrivalValue,this.starMaterial.uniforms.uOverdrive.value=this.currentProgress.overdrive,this.bubbleMaterial.uniforms.uTime.value=t,this.bubbleMaterial.uniforms.uFillProgress.value=this.currentProgress.bubbles,this.bubbleMaterial.uniforms.uArrival.value=this.arrivalValue,this.dustMaterial.uniforms.uTime.value=t,this.dustMaterial.uniforms.uFillProgress.value=this.currentProgress.stardust,this.dustMaterial.uniforms.uArrival.value=this.arrivalValue,this.commentMaterial.uniforms.uTime.value=t,this.commentMaterial.uniforms.uArrival.value=this.arrivalValue;const r=Math.pow(this.currentProgress.aurora,.72)*Pe.smoothstep(this.arrivalValue,.52,.98)*(1+this.currentProgress.overdrive*.24);for(const n of this.auroraMaterials)n.uniforms.uTime.value=t,n.uniforms.uIntensity.value=r;const o=Pe.smoothstep(this.arrivalValue,.56,.96),s=Pe.smoothstep(this.currentProgress.stars,0,.04);this.topperMaterial.uniforms.uTime.value=t,this.topperMaterial.uniforms.uOpacity.value=o*s,this.topperMaterial.uniforms.uScale.value=.56+.22*Math.sqrt(this.currentProgress.stars),this.lerpThemeColors(a),this.updateSnow(a,t),this.controls.update(),this.composer.render(),this.emitCommentProjections(t)};emitCommentProjections(a){if(!this.commentProjectionCb||!this.commentsVisible||this.commentAnchors.length===0)return;const t=Pe.smoothstep(this.arrivalValue,.72,1);if(t<=.01){this.commentProjectionCb([]);return}const i=this.container.clientWidth||window.innerWidth,r=this.container.clientHeight||window.innerHeight,o=this.commentAnchors.length,s=i<640?7:12,n=o>s?Math.floor(a/9)*3:0;this.treeGroup.updateMatrixWorld();const c=[];for(let m=0;m<Math.min(o,s);m++){const d=(m+n)%o,h=this.commentAnchors[d];this.tmpWorldPos.copy(h.localPos),this.tmpWorldPos.y+=Math.sin(a*1.15+h.phase*6.2831)*.065,this.treeGroup.localToWorld(this.tmpWorldPos),this.tmpViewPos.copy(this.tmpWorldPos).applyMatrix4(this.camera.matrixWorldInverse),this.tmpCenterView.set(0,this.tmpWorldPos.y,0).applyMatrix4(this.camera.matrixWorldInverse);const l=this.tmpViewPos.z-this.tmpCenterView.z,u=Pe.smoothstep(l,-.15,1.35);if(u<=.02||(this.tmpProjPos.copy(this.tmpWorldPos).project(this.camera),this.tmpProjPos.z<-1||this.tmpProjPos.z>1))continue;const f=(this.tmpProjPos.x*.5+.5)*i,p=(-this.tmpProjPos.y*.5+.5)*r;f<28||f>i-28||p<78||p>r-116||c.push({comment:h.comment,x:f,y:p,opacity:u*t*.92,scale:.84+u*.18,zIndex:Math.round(10+u*30)})}this.commentProjectionCb(c)}dispose(){this.disposed=!0,cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.handleResize),this.renderer.domElement.removeEventListener("dblclick",this.resetCamera),this.controls.dispose(),this.composer.dispose(),this.renderer.dispose(),this.renderer.domElement.remove()}}const we=[{id:"aurora-prism",name:"Aurora Prism",subtitle:"Iridescent 4-point stars · Emerald aurora",swatch:["#7ef5c5","#d08bff"],accent:"#7ef5c5",starPalette:["#ffc933","#ff6e4a","#ff5cc8","#7d6bff","#2ed8ff","#3eff92"],bubbleLow:"#4be8dc",bubbleHigh:"#b78cff",dustCore:"#ffe0a3",dustOuter:"#d9964a",auroraPrimary:"#1ef585",auroraSecondary:"#15b8cc",topperCore:"#ebffff",topperHalo:"#8ff6ff",bgCenter:"#0a0d14",bgEdge:"#040508",snowTint:"#edf6ff",bloomStrength:.36},{id:"frost-crystal",name:"Frost Crystal",subtitle:"Glacial snow & cyan · Polar night",swatch:["#9be7ff","#6b8cff"],accent:"#9be7ff",starPalette:["#e8f9ff","#84ecff","#38b6ff","#587cff","#9699ff","#47f0de"],bubbleLow:"#70e2ff",bubbleHigh:"#a8bdff",dustCore:"#d8f1ff",dustOuter:"#5d8fd1",auroraPrimary:"#36ddff",auroraSecondary:"#5866ff",topperCore:"#ffffff",topperHalo:"#a3ebff",bgCenter:"#070d18",bgEdge:"#03050a",snowTint:"#f2faff",bloomStrength:.38},{id:"gilded-noel",name:"Gilded Noel",subtitle:"Champagne gold · Warm holiday glow",swatch:["#ffd27d","#ff6e6e"],accent:"#ffd27d",starPalette:["#ffdc73","#ffa826","#ff4d42","#35cc74","#ffc947","#ff7c4d"],bubbleLow:"#ffc670",bubbleHigh:"#ff8da3",dustCore:"#ffe09c",dustOuter:"#c97b30",auroraPrimary:"#3ad47e",auroraSecondary:"#e8a238",topperCore:"#fff8db",topperHalo:"#ffd06b",bgCenter:"#110c09",bgEdge:"#050404",snowTint:"#fff7ea",bloomStrength:.37},{id:"sakura-dream",name:"Sakura Dream",subtitle:"Blush starlight · Rose nebula",swatch:["#ff9ed2","#d2a8ff"],accent:"#ffa6d5",starPalette:["#ffd6e8","#ff7cc2","#ff4fa1","#c073ff","#ff9c6e","#948cff"],bubbleLow:"#ff8cc8",bubbleHigh:"#c796ff",dustCore:"#ffd6e6",dustOuter:"#d4749c",auroraPrimary:"#f05ec0",auroraSecondary:"#8c66ff",topperCore:"#fff2f8",topperHalo:"#ff96d0",bgCenter:"#120a14",bgEdge:"#050308",snowTint:"#fff2f8",bloomStrength:.38},{id:"cyber-neon",name:"Cyber Neon",subtitle:"Electric cyan & violet · Midnight pulse",swatch:["#33f6ff","#ff47c2"],accent:"#42f5ff",starPalette:["#1ef5ff","#2eff8b","#ff2eb8","#8842ff","#2ea2ff","#ff4d8c"],bubbleLow:"#24ebff",bubbleHigh:"#ff52d4",dustCore:"#8cf7ff",dustOuter:"#8d42ff",auroraPrimary:"#ff2ec0",auroraSecondary:"#1aeaff",topperCore:"#e8ffff",topperHalo:"#4df4ff",bgCenter:"#090716",bgEdge:"#030309",snowTint:"#e6f7ff",bloomStrength:.42}];function Ja(e){return we.find(a=>a.id===e)??we[0]}function nt(e){if(!e)return null;let a=e.trim();try{a=decodeURIComponent(a)}catch{}const t=a.match(/\b(BV[0-9A-Za-z]{10})\b/);if(t){const o=t[1];return{platform:"bilibili",bvid:o,canonicalUrl:`https://www.bilibili.com/video/${o}`}}const i=a.match(/bilibili\.com\/video\/av(\d{1,14})/i)||a.match(/(?:^|[\s/=?#])av(\d{1,14})(?:$|[\s/?#&])/i);if(i){const o=i[1];return{platform:"bilibili",aid:o,canonicalUrl:`https://www.bilibili.com/video/av${o}`}}const r=a.match(/(?:https?:\/{1,2})?(?:b23\.tv|bili2233\.cn)\/([0-9A-Za-z_-]{4,32})/i);if(r){const o=`https://b23.tv/${r[1]}`;return{platform:"bilibili",shortUrl:o,canonicalUrl:o}}return null}function Nt(e){if(!e)return null;let a=e.trim();try{a=decodeURIComponent(a)}catch{}const t=a.match(/(?:(?:https?:\/{1,2})?(?:(?:www|mobile)\.)?(?:x|twitter|fxtwitter|vxtwitter|fixupx|fixvx)\.com\/)?([A-Za-z0-9_]{1,32})\/status(?:es)?\/(\d{1,22})/i);if(t){const r=t[1],o=t[2];return{platform:"x",tweetId:o,screenName:r.toLowerCase()==="i"?void 0:r,canonicalUrl:`https://x.com/${r}/status/${o}`}}const i=a.match(/status(?:es)?\/(\d{1,22})/i);if(i){const r=i[1];return{platform:"x",tweetId:r,canonicalUrl:`https://x.com/i/status/${r}`}}return/^\d{1,22}$/.test(a)?{platform:"x",tweetId:a,canonicalUrl:`https://x.com/i/status/${a}`}:null}function Be(e){const a=nt(e);return a||Nt(e)}function Za(e=window.location){const a=new URLSearchParams(e.search);for(const t of["bili","bvid","video"]){const i=a.get(t);if(i){const r=nt(i);if(r)return r}}for(const t of["x","url","tweet","post"]){const i=a.get(t);if(i){const r=Be(i);if(r)return r}}if(e.search&&e.search.length>1){const t=e.search.slice(1),i=Be(t);if(i)return i}if(e.hash&&e.hash.length>1){const t=e.hash.slice(1).replace(/^(?:x|bili|bvid|url)=/i,""),i=Be(t);if(i)return i}if(e.pathname&&e.pathname.length>1){const t=Be(e.pathname);if(t)return t}return null}function re(e){return e.replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&apos;/g,"'")}function Qa(e,a){let t=re(e||"");if(t=t.replace(/^(?:@[A-Za-z0-9_]+\s+)+/,"").trim(),a){const i=new RegExp(`^@${a}\\b\\s*`,"i");t=t.replace(i,"").trim()}return t=t.replace(/https?:\/\/t\.co\/[A-Za-z0-9]+/g,"").trim(),t=t.replace(/\s+/g," ").trim(),t}function Mt(e,a){if(!Array.isArray(e))return[];const t=new Set,i=[];for(const r of e){if(!r||typeof r!="object")continue;const o=String(r.id||"");if(o&&t.has(o))continue;o&&t.add(o);const s=Qa(r.text||"",a);!s||s.length===0||i.push({id:o||`reply_${i.length}`,authorName:r.author?.name||r.author?.screen_name||"X User",handle:r.author?.screen_name||"user",avatarUrl:r.author?.avatar_url||"",text:s,likes:Number(r.likes)||0,createdTimestamp:Number(r.created_timestamp)||0})}return i}async function ei(e){const a=Nt(e);if(!a)throw new Error("INVALID_URL");if(typeof window<"u"&&!/github\.io$/i.test(window.location.hostname))try{const r=new URLSearchParams({id:a.tweetId});a.screenName&&r.set("user",a.screenName);const o=await fetch(`/api/x?${r.toString()}`,{headers:{Accept:"application/json"}});if(o.ok){const s=await o.json();if(s?.ok&&s.post?.id)return{...s.post,platform:"x"}}}catch{}try{const r=await fetch(`https://api.fxtwitter.com/2/conversation/${encodeURIComponent(a.tweetId)}`,{headers:{Accept:"application/json"}});if(r.ok){const o=await r.json(),s=o.status;if(s&&s.id){const n=s.author?.screen_name||a.screenName;let c=Mt(o.replies,n);const m=o.cursor?.bottom;if(m&&c.length<32)try{const d=await fetch(`https://api.fxtwitter.com/2/conversation/${encodeURIComponent(a.tweetId)}?cursor=${encodeURIComponent(m)}`,{headers:{Accept:"application/json"}});if(d.ok){const h=await d.json(),l=Mt(h.replies,n),u=new Set(c.map(f=>f.id));for(const f of l)u.has(f.id)||(c.push(f),u.add(f.id))}}catch{}return c=c.sort((d,h)=>h.likes-d.likes||h.text.length-d.text.length).slice(0,48),{platform:"x",id:String(s.id),url:s.url||a.canonicalUrl,text:re(s.text||"").replace(/\s+/g," ").trim(),authorName:s.author?.name||n||"X User",handle:n||"x",avatarUrl:s.author?.avatar_url||"",views:typeof s.views=="number"&&Number.isFinite(s.views)?s.views:null,likes:Number(s.likes)||0,reposts:Number(s.reposts??s.retweets)||0,replies:Number(s.replies)||c.length,bookmarks:Number(s.bookmarks)||0,comments:c}}}}catch{}const t=a.screenName||"i";try{const r=await fetch(`https://api.fxtwitter.com/${encodeURIComponent(t)}/status/${encodeURIComponent(a.tweetId)}`,{headers:{Accept:"application/json"}});if(r.ok){const s=(await r.json()).tweet;if(s&&s.id)return{platform:"x",id:String(s.id),url:s.url||a.canonicalUrl,text:re(s.text||"").replace(/\s+/g," ").trim(),authorName:s.author?.name||s.author?.screen_name||"X User",handle:s.author?.screen_name||t,avatarUrl:s.author?.avatar_url||"",views:typeof s.views=="number"&&Number.isFinite(s.views)?s.views:null,likes:Number(s.likes)||0,reposts:Number(s.retweets??s.reposts)||0,replies:Number(s.replies)||0,bookmarks:Number(s.bookmarks)||0,comments:[]}}}catch{}const i=await fetch(`https://api.vxtwitter.com/${encodeURIComponent(t)}/status/${encodeURIComponent(a.tweetId)}`,{headers:{Accept:"application/json"}});if(i.ok){const r=await i.json();if(r&&r.tweetID)return{platform:"x",id:String(r.tweetID),url:r.tweetURL||a.canonicalUrl,text:re(r.text||"").replace(/\s+/g," ").trim(),authorName:r.user_name||r.user_screen_name||"X User",handle:r.user_screen_name||t,avatarUrl:r.user_profile_image_url||"",views:null,likes:Number(r.likes)||0,reposts:Number(r.retweets)||0,replies:Number(r.replies)||0,bookmarks:0,comments:[]}}throw new Error("X_LOAD_FAILED")}function ti(e,a,t=6e3){return new Promise((i,r)=>{const o=`__biliStarCb_${Date.now()}_${Math.floor(Math.random()*1e5)}`,s=document.createElement("script"),n=window;let c=!1;const m=()=>{c||(c=!0,window.clearTimeout(d),delete n[o],s.remove())},d=window.setTimeout(()=>{m(),r(new Error("BILI_LOAD_FAILED"))},t);n[o]=h=>{m();const l=h?.data,u=l?.stat;if(h?.code!==0||!l||!u){r(new Error("BILI_LOAD_FAILED"));return}const f=l.bvid||a;i({platform:"bilibili",id:f,bvid:f,url:`https://www.bilibili.com/video/${f}`,text:re(l.title||f).replace(/\s+/g," ").trim(),authorName:l.owner?.name||"Bilibili",handle:f,avatarUrl:l.owner?.face||"",views:Number(u.view)||0,likes:Number(u.like)||0,reposts:Number(u.share)||0,replies:Number(u.reply)||0,bookmarks:Number(u.favorite)||0,coins:Number(u.coin)||0,favorites:Number(u.favorite)||0,danmaku:Number(u.danmaku)||0,comments:[]})},s.onerror=()=>{m(),r(new Error("BILI_LOAD_FAILED"))},s.src=`https://api.bilibili.com/x/web-interface/view?${e}&jsonp=jsonp&callback=${o}`,document.head.appendChild(s)})}async function ai(e){const a=nt(e);if(!a)throw new Error("INVALID_URL");const t=typeof window<"u"&&/^(localhost|127\.0\.0\.1|\[::1\])$/.test(window.location.hostname);if(typeof window<"u"&&!/github\.io$/i.test(window.location.hostname)&&!t){const i=new URLSearchParams;a.bvid?i.set("bvid",a.bvid):a.aid?i.set("aid",a.aid):i.set("url",a.canonicalUrl);const r=await fetch(`/api/bili?${i.toString()}`,{headers:{Accept:"application/json"}});if(r.ok){const o=await r.json();if(o?.ok&&o.post?.id)return{...o.post,platform:"bilibili"}}throw new Error("BILI_LOAD_FAILED")}if(t&&(a.bvid||a.aid))try{const i=a.bvid?`bvid=${encodeURIComponent(a.bvid)}`:`aid=${encodeURIComponent(a.aid)}`,r=await fetch(`/api/bili-raw/x/web-interface/view?${i}`,{headers:{Accept:"application/json"}});if(r.ok){const o=await r.json(),s=o?.data,n=s?.stat;if(o?.code===0&&s&&n){const c=s.bvid||a.bvid||`av${s.aid}`,m=[];if(s.aid)try{const d=await fetch(`/api/bili-raw/x/v2/reply?type=1&oid=${encodeURIComponent(String(s.aid))}&sort=2&ps=20`,{headers:{Accept:"application/json"}});if(d.ok){const h=await d.json();if(h?.code===0&&Array.isArray(h.data?.replies))for(const l of h.data.replies){const u=re(l.content?.message||"").replace(/\s+/g," ").trim();u&&m.push({id:String(l.rpid_str||l.rpid||m.length),authorName:l.member?.uname||"Bilibili",handle:l.member?.uname||"bilibili",avatarUrl:l.member?.avatar||"",text:u,likes:Number(l.like)||0,createdTimestamp:Number(l.ctime)||0})}}}catch{}return{platform:"bilibili",id:c,bvid:c,url:`https://www.bilibili.com/video/${c}`,text:re(s.title||c).replace(/\s+/g," ").trim(),authorName:s.owner?.name||"Bilibili",handle:c,avatarUrl:s.owner?.face||"",views:Number(n.view)||0,likes:Number(n.like)||0,reposts:Number(n.share)||0,replies:Number(n.reply)||m.length,bookmarks:Number(n.favorite)||0,coins:Number(n.coin)||0,favorites:Number(n.favorite)||0,danmaku:Number(n.danmaku)||0,commentSource:"replies",comments:m.slice(0,40)}}}}catch{}if(a.bvid||a.aid){const i=a.bvid?`bvid=${encodeURIComponent(a.bvid)}`:`aid=${encodeURIComponent(a.aid)}`;return ti(i,a.bvid||`av${a.aid}`)}throw new Error("BILI_LOAD_FAILED")}const _t="star_tree_theme_v1",lt="star_tree_views_v1",ii="https://starlight-tree.captsteven.workers.dev/",At="https://x.com/derbederdusler/status/1770888775830262034",kt="https://www.bilibili.com/video/BV1GJ411x7h7",ct=new URLSearchParams(window.location.search),Fe=ct.get("views"),ri=ct.get("style"),oi=ct.get("instant")==="1",ie=Za(window.location);let C=Ca();function y(){return Sa[C]}const si=(()=>{if(Fe!==null&&!Number.isNaN(Number(Fe)))return Math.max(0,Math.floor(Number(Fe)));const e=localStorage.getItem(lt);return e!==null&&!Number.isNaN(Number(e))?Math.max(0,Math.floor(Number(e))):48e3})();let K=Ja(ri??localStorage.getItem(_t)),U=ie?.platform==="bilibili"?"bilibili":"x",D=si,N={views:48e3,likes:2600,reposts:420,replies:96,platform:"x"},q=Et(N),v=null,L=null,Le=[...y().demoComments],Ut=!0,se=null,j=!0,Ae=!0,ne=!1,De=null,Ce=!1,Re=!1,ut=!1;const Vt=document.getElementById("stage"),ni=document.getElementById("comment-layer"),_=document.getElementById("comment-detail"),li=document.getElementById("detail-author"),ci=document.getElementById("detail-likes"),ui=document.getElementById("detail-text"),Ft=document.getElementById("btn-close-detail"),di=document.getElementById("brand-title"),Dt=document.getElementById("theme-tag"),ke=document.getElementById("meta-text"),mi=document.getElementById("lang-switcher"),dt=document.getElementById("btn-lang"),hi=document.getElementById("lang-label"),Xe=document.getElementById("lang-menu"),ze=document.getElementById("theme-swatches"),fi=document.getElementById("dock-views"),pi=document.getElementById("dock-stage"),mt=document.getElementById("btn-traffic"),ve=document.getElementById("btn-comments"),le=document.getElementById("btn-live"),ge=document.getElementById("btn-rotate"),et=document.getElementById("btn-replay"),tt=document.getElementById("btn-hide-ui"),je=document.getElementById("btn-restore-ui"),at=document.getElementById("btn-close-panel"),Xt=document.getElementById("traffic-panel"),bi=document.getElementById("panel-title"),Te=document.getElementById("bound-source-label"),vi=document.getElementById("preview-label"),gi=document.getElementById("views-unit"),it=document.getElementById("views-input"),rt=document.getElementById("views-slider"),He=document.getElementById("preset-row"),wi=document.getElementById("source-form"),ce=document.getElementById("source-input"),Ee=document.getElementById("btn-source-sync"),P=document.getElementById("source-status"),yi=document.getElementById("wish-form"),ot=document.getElementById("wish-input"),xi=document.getElementById("btn-hang-wish"),zt=document.getElementById("btn-copy-link"),Ht=document.getElementById("btn-share-x"),Ot=document.getElementById("btn-demo-x"),Wt=document.getElementById("btn-demo-bili"),Ge=document.getElementById("gesture-hint"),st=document.getElementById("arrival-overlay"),Ci=document.getElementById("arrival-caption"),Tt=Array.from(st.querySelectorAll(".arrival-cell")),Pi=[document.getElementById("arr-label-0"),document.getElementById("arr-label-1"),document.getElementById("arr-label-2"),document.getElementById("arr-label-3")],Si=[document.getElementById("arr-stars"),document.getElementById("arr-bubbles"),document.getElementById("arr-dust"),document.getElementById("arr-aurora")],Mi=[document.getElementById("arr-bar-0"),document.getElementById("arr-bar-1"),document.getElementById("arr-bar-2"),document.getElementById("arr-bar-3")],Ai=Array.from(Xt.querySelectorAll(".tier-chip")),ki=[document.getElementById("tier-label-0"),document.getElementById("tier-label-1"),document.getElementById("tier-label-2"),document.getElementById("tier-label-3")],Ti=[document.getElementById("tier-val-0"),document.getElementById("tier-val-1"),document.getElementById("tier-val-2"),document.getElementById("tier-val-3")],Bi=[document.getElementById("tier-prog-0"),document.getElementById("tier-prog-1"),document.getElementById("tier-prog-2"),document.getElementById("tier-prog-3")],de=new Ya(Vt,K,q),be=new Map;function jt(e){const a=y();return e.isDanmaku?{main:a.danmakuLabel,badge:a.danmakuLabel}:v?.platform==="bilibili"&&!e.id.startsWith("wish_")?{main:e.authorName,badge:e.authorName}:{main:`${e.authorName} · @${e.handle}`,badge:`@${e.handle}`}}function Gt(e){se=e;const a=y(),t=jt(e);li.textContent=t.main,ci.textContent=e.likes>0?`♥ ${$(e.likes,C)}`:a.starlightWishTag,ui.textContent=e.text,_.hidden=!1,Ce&&me(!1)}function Li(e){if(!j||ut||Ce){for(const t of be.values())t.style.opacity="0",t.style.pointerEvents="none";return}const a=new Set;for(const t of e){const i=t.comment.id;a.add(i);let r=be.get(i);if(!r){r=document.createElement("button"),r.type="button",r.className="comment-whisper";const d=document.createElement("span");d.className="whisper-star",d.textContent="✧";const h=document.createElement("span");h.className="whisper-text",h.textContent=t.comment.text;const l=document.createElement("span");l.className="whisper-handle",l.textContent=jt(t.comment).badge,r.append(d,h,l);const u=t.comment;r.addEventListener("click",f=>{f.stopPropagation(),Gt(u)}),ni.appendChild(r),be.set(i,r)}const o=window.innerWidth,s=Math.min(224,r.offsetWidth||210),c=t.x>o*.64?t.x-s-12:t.x+12,m=Math.max(14,Math.min(o-s-14,c));r.style.transform=`translate3d(${m.toFixed(1)}px, ${(t.y-14).toFixed(1)}px, 0) scale(${t.scale.toFixed(3)})`,r.style.opacity=t.opacity.toFixed(3),r.style.zIndex=String(t.zIndex),r.style.pointerEvents=t.opacity>.25?"auto":"none"}for(const[t,i]of be.entries())a.has(t)||(i.style.opacity="0",i.style.pointerEvents="none")}function oe(e,a=!1){Le=e,Ut=a;for(const t of be.values())t.remove();be.clear(),de.setComments(Le)}de.setCommentProjectionCallback(Li);function ht(e){return y().themes[e.id]||e.name}function qt(e){document.documentElement.style.setProperty("--accent",e.accent),Dt.textContent=ht(e)}function Ei(){const e=y();ze.setAttribute("aria-label",e.switchThemeAria),ze.innerHTML="";for(const a of we){const t=ht(a),i=document.createElement("button");i.type="button",i.className="swatch-btn",i.dataset.themeId=a.id,i.dataset.name=t,i.setAttribute("role","radio"),i.setAttribute("aria-label",`${t} ${e.themeSuffix}`),i.setAttribute("aria-checked",String(a.id===K.id)),i.style.background=`linear-gradient(135deg, ${a.swatch[0]}, ${a.swatch[1]})`,i.style.setProperty("--swatch-glow",a.accent),a.id===K.id&&i.classList.add("is-active"),i.addEventListener("click",()=>Kt(a)),ze.appendChild(i)}}function Kt(e){K=e,localStorage.setItem(_t,e.id),de.setTheme(e),qt(e);for(const a of Array.from(ze.querySelectorAll(".swatch-btn"))){const t=a.dataset.themeId===e.id;a.classList.toggle("is-active",t),a.setAttribute("aria-checked",String(t))}}function Ri(){const e=Je.find(a=>a.code===C)??Je[1];hi.textContent=e.short,dt.setAttribute("aria-label",y().switchLanguage),Xe.setAttribute("aria-label",y().switchLanguage),Xe.innerHTML="";for(const a of Je){const t=document.createElement("button");t.type="button",t.role="option",t.className="lang-option",t.dataset.lang=a.code;const i=a.code===C;t.setAttribute("aria-selected",String(i)),i&&t.classList.add("is-active");const r=document.createElement("span");r.textContent=a.native;const o=document.createElement("span");o.className="lang-dot",o.setAttribute("aria-hidden","true"),t.append(r,o),t.addEventListener("click",s=>{s.stopPropagation(),$i(a.code),Y(!1)}),Xe.appendChild(t)}}function Y(e){Re=e,Xe.hidden=!e,dt.setAttribute("aria-expanded",String(e))}function Yt(){const e=y();document.documentElement.lang=e.htmlLang,document.title=e.pageTitle,di.textContent=e.brandTitle,Dt.textContent=ht(K),Ge.textContent=e.gestureHint,je.textContent=e.restoreUi,je.setAttribute("aria-label",e.restoreUi),bi.textContent=e.panelTitle,at.title=e.closePanel,at.setAttribute("aria-label",e.closePanel),Ft.setAttribute("aria-label",e.closeDetail),ce.placeholder=e.inputPlaceholder,Ee.textContent=e.syncBtn,vi.textContent=e.previewLabel,gi.textContent=e.viewsUnit,ot.placeholder=e.wishPlaceholder,xi.textContent=e.hangWishBtn,Ot.textContent=e.tryLiveX,Wt.textContent=e.tryBili,zt.textContent=e.copyLink,Ht.textContent=e.shareOnX,mt.title=e.dockTrafficTitle,ve.title=e.dockCommentsTitle,ve.setAttribute("aria-label",e.dockCommentsTitle),le.title=e.dockLiveTitle,le.setAttribute("aria-label",e.dockLiveTitle),ge.title=e.dockRotateTitle,ge.setAttribute("aria-label",e.dockRotateTitle),et.title=e.dockReplayTitle,et.setAttribute("aria-label",e.dockReplayTitle),tt.title=e.dockPureTitle,tt.setAttribute("aria-label",e.dockPureTitle),Ri(),Ei(),ft(),pt(q),V(),Ut&&!v?oe([...e.demoComments],!0):oe(Le,!1),se&&!_.hidden&&Gt(se)}function $i(e){if(e!==C){C=e,Pa(e);try{const a=new URL(window.location.href);a.searchParams.set("lang",e),window.history.replaceState(null,"",a.toString())}catch{}Yt()}}function ft(){const e=y();He.innerHTML="",U!=="video"?ka.forEach((a,t)=>{const i=document.createElement("button");i.type="button",i.className="preset-chip",i.dataset.views=String(a.metrics.views),i.textContent=`${e.xPresets[t]} ${$(a.metrics.views,C)}`,i.addEventListener("click",()=>{xe(),v=null,L=null,ue({...a.metrics,platform:"x"}),Le.length===0&&oe([...y().demoComments],!0),V()}),He.appendChild(i)}):Aa.forEach((a,t)=>{const i=document.createElement("button");i.type="button",i.className="preset-chip",i.dataset.views=String(a.views),i.textContent=`${e.videoPresets[t]} ${$(a.views,C)}`,i.addEventListener("click",()=>{xe(),L=null,ye(a.views),V()}),He.appendChild(i)})}function V(){const e=y();if(v){const a=v.text?`"${v.text.slice(0,40)}${v.text.length>40?"…":""}"`:v.url;if(v.platform==="bilibili"){const t=v.bvid||v.handle;ke.textContent=e.biliMeta(v.authorName,t,$(q.views,C),v.comments.length,v.commentSource==="danmaku"),Te.textContent=e.syncedLabel(`${v.authorName} (${t})`,a)}else ke.textContent=e.xMeta(v.handle,$(q.views,C),v.comments.length),Te.textContent=e.syncedLabel(`@${v.handle}`,a)}else L?(ke.textContent=`${L.title}${ne?" · Live":""}`,Te.textContent=e.syncedLabel(L.bvid,L.title)):ne?(ke.textContent=e.liveStreamMeta(G(q.views,C)),Te.textContent=e.liveStreamSub):(ke.textContent=e.defaultMeta,Te.textContent=e.defaultSubtitle)}function pt(e,a={}){const t=y();q=e,de.setBreakdown(e),fi.textContent=G(e.views,C),pi.textContent=t.stages[e.stageKey];const i=e.mode==="bilibili"?t.biliMetricLabels:e.mode==="x"?t.xMetricLabels:t.videoMetricLabels,r=[e.starsProgress,e.bubblesProgress,e.stardustProgress,e.auroraProgress];for(let o=0;o<4;o++)ki[o].textContent=i[o],Ti[o].textContent=$(e.metricValues[o],C),Bi[o].style.width=`${Math.round(r[o]*100)}%`,Ai[o].classList.toggle("is-lit",e.metricValues[o]>0);a.syncInput!==!1&&(it.value=String(e.views)),a.syncSlider!==!1&&(rt.value=String(Ba(e.views)));for(const o of Array.from(He.querySelectorAll(".preset-chip"))){const s=Number(o.dataset.views);o.classList.toggle("is-active",Math.abs(s-e.views)<=20)}ne&&V()}function ue(e,a={}){const t=e.platform==="bilibili"?"bilibili":"x",i=U==="video";U=t,N={...e},D=e.views,localStorage.setItem(lt,String(D)),i&&ft(),pt(Et(e),a)}function ye(e,a={}){const t=U!=="video";U="video",D=Math.max(0,Math.floor(e)),localStorage.setItem(lt,String(D)),t&&ft(),pt(Ta(D),a)}function me(e){Ce=e,Xt.hidden=!e,mt.setAttribute("aria-expanded",String(e)),e&&(_.hidden=!0,Ge.classList.add("is-faded"),Y(!1))}function bt(e){ut=e,document.body.classList.toggle("is-pure",e),je.hidden=!e,e&&(me(!1),Y(!1),_.hidden=!0)}function xe(){ne&&(ne=!1,De!==null&&(window.clearInterval(De),De=null),document.body.classList.remove("is-live"),le.classList.remove("is-active"),le.setAttribute("aria-pressed","false"),V())}function Ii(){if(ne){xe();return}U!=="video"?N.views>=4e4&&ue({views:260,likes:14,reposts:3,replies:2,platform:N.platform}):D>=96e3&&ye(1200),ne=!0,document.body.classList.add("is-live"),le.classList.add("is-active"),le.setAttribute("aria-pressed","true"),V(),De=window.setInterval(()=>{if(U!=="video"){const e=N.views+Math.floor(220+Math.random()*520),a=N.likes+Math.floor(12+Math.random()*34),t=N.reposts+Math.floor(2+Math.random()*7),i=N.replies+(Math.random()<.65?Math.floor(1+Math.random()*3):0);ue({views:e,likes:a,reposts:t,replies:i,platform:N.platform})}else{const e=D<1e4?Math.floor(140+Math.random()*260):D<7e4?Math.floor(450+Math.random()*820):Math.floor(160+Math.random()*360);ye(D+e)}},160)}function qe(){const e=y();me(!1),Y(!1),_.hidden=!0,document.body.classList.add("is-arriving"),st.classList.add("is-visible");const a=q,t=a.mode==="bilibili"?e.biliArrivalLabels:a.mode==="x"?e.xArrivalLabels:e.videoArrivalLabels;for(let i=0;i<4;i++)Pi[i].textContent=t[i];Ci.textContent=v?v.platform==="bilibili"?e.arrivalBiliCaption(v.authorName,v.bvid||v.handle):e.arrivalXCaption(v.handle):L?L.title:"",de.playArrival((i,r)=>{const o=1-Math.pow(1-i,2.2),s=[a.starsProgress,a.bubblesProgress,a.stardustProgress,a.auroraProgress];for(let n=0;n<4;n++){const c=Math.floor(a.metricValues[n]*o);Si[n].textContent=G(c,C),Mi[n].style.width=`${Math.round(s[n]*o*100)}%`,Tt[n].classList.toggle("is-lit",c>0||n===0),Tt[n].classList.toggle("is-active",n===a.activeTier)}r&&window.setTimeout(()=>{st.classList.remove("is-visible"),document.body.classList.remove("is-arriving")},420)})}function Jt(){const e=window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1"?ii:`${window.location.origin}${window.location.pathname}`,a=e.endsWith("/")?e:`${e.replace(/index\.html$/,"")}`,t=new URLSearchParams;return v?v.platform==="bilibili"?t.set("bili",v.url):t.set("x",v.url):L?t.set("bvid",L.bvid):t.set("views",String(q.views)),K.id!==we[0].id&&t.set("style",K.id),t.set("lang",C),`${a}?${t.toString()}`}function Zt(e,a){const t=y(),i=e instanceof Error?e.message:"";return i==="INVALID_URL"?t.invalidUrl:i==="BILI_LOAD_FAILED"?t.biliLoadFailed:i==="X_LOAD_FAILED"?t.xLoadFailed:a==="bilibili"?t.biliLoadFailed:t.xLoadFailed}function Qt(e){xe(),v=e,L=null;const a=e.platform==="bilibili"?"bilibili":"x",t=e.views??0;ue({views:t,likes:e.likes,reposts:e.reposts,replies:e.replies,viewsEstimated:e.views===null,platform:a}),e.comments.length>0?oe(e.comments,!1):e.text?oe([{id:e.id,authorName:e.authorName,handle:e.handle,avatarUrl:e.avatarUrl,text:e.text,likes:e.likes,createdTimestamp:0}],!1):oe([],!1),ce.value=e.url,V();try{const i=new URL(window.location.href);a==="bilibili"?(i.searchParams.set("bili",e.url),i.searchParams.delete("x"),i.searchParams.delete("bvid")):(i.searchParams.set("x",e.url),i.searchParams.delete("bili"),i.searchParams.delete("bvid")),i.searchParams.set("lang",C),i.hash="",window.history.replaceState(null,"",i.toString())}catch{}}async function vt(e,a=!1){const t=y();P.className="bili-status",P.textContent=t.fetchingX,Ee.disabled=!0;try{const i=await ei(e);Qt(i);const r=i.views!==null?`${$(i.views,C)} ${y().viewsUnit}`:y().classicPost;P.className="bili-status is-ok",P.textContent=y().xSyncedStatus(i.handle,r,$(i.likes,C),$(i.reposts,C),i.comments.length),a&&qe()}catch(i){P.className="bili-status is-error",P.textContent=Zt(i,"x")}finally{Ee.disabled=!1}}async function gt(e,a=!1){const t=y();P.className="bili-status",P.textContent=t.fetchingBili,Ee.disabled=!0;try{const i=await ai(e);Qt(i),P.className="bili-status is-ok",P.textContent=y().biliSyncedStatus(i.bvid||i.handle,$(i.views??0,C),$(i.likes,C),$(i.reposts,C),i.comments.length,i.commentSource==="danmaku"),a&&qe()}catch(i){P.className="bili-status is-error",P.textContent=Zt(i,"bilibili")}finally{Ee.disabled=!1}}async function Ni(e,a=!1){const t=e.trim();if(!t)return;const i=Be(t);if(!i){P.className="bili-status is-error",P.textContent=y().invalidUrl;return}if(i.platform==="bilibili"){await gt(t,a);return}await vt(t,a)}dt.addEventListener("click",e=>{e.stopPropagation(),Y(!Re)});document.addEventListener("click",e=>{Re&&!mi.contains(e.target)&&Y(!1)});mt.addEventListener("click",()=>me(!Ce));at.addEventListener("click",()=>me(!1));Ft.addEventListener("click",()=>{_.hidden=!0,se=null});ve.addEventListener("click",()=>{j=!j,de.setCommentsVisible(j),ve.classList.toggle("is-active",j),ve.setAttribute("aria-pressed",String(j)),j||(_.hidden=!0,se=null)});ge.addEventListener("click",()=>{Ae=!Ae,de.setAutoRotate(Ae),ge.classList.toggle("is-active",Ae),ge.setAttribute("aria-pressed",String(Ae))});le.addEventListener("click",Ii);et.addEventListener("click",()=>qe());tt.addEventListener("click",()=>bt(!0));je.addEventListener("click",()=>bt(!1));rt.addEventListener("input",()=>{xe(),v=null,L=null;const e=La(Number(rt.value));U!=="video"?ue({views:e,likes:Math.round(e*.055),reposts:Math.round(e*.009),replies:Math.round(e*.0022),platform:"x"},{syncSlider:!1}):ye(e,{syncSlider:!1}),V()});it.addEventListener("input",()=>{const e=Number(it.value);!Number.isNaN(e)&&e>=0&&(xe(),v=null,L=null,U!=="video"?ue({views:e,likes:Math.round(e*.055),reposts:Math.round(e*.009),replies:Math.round(e*.0022),platform:"x"},{syncInput:!1}):ye(e,{syncInput:!1}),V())});wi.addEventListener("submit",e=>{e.preventDefault(),Ni(ce.value,!1)});yi.addEventListener("submit",e=>{e.preventDefault();const a=ot.value.trim();if(!a)return;const t=y(),i={id:`wish_${Date.now()}`,authorName:t.yourWishAuthor,handle:t.yourWishHandle,avatarUrl:"",text:a,likes:1,createdTimestamp:Math.floor(Date.now()/1e3)};oe([i,...Le].slice(0,48),!1),U!=="video"&&ue({...N,replies:N.replies+1}),j||ve.click(),ot.value="",P.className="bili-status is-ok",P.textContent=t.wishAddedStatus(a.slice(0,26))});zt.addEventListener("click",async()=>{const e=Jt();try{await navigator.clipboard.writeText(e),P.className="bili-status is-ok",P.textContent=y().linkCopiedStatus(e)}catch{P.className="bili-status is-ok",P.textContent=e}});Ht.addEventListener("click",()=>{const e=Jt(),a=y(),t=v?v.platform==="bilibili"?a.shareBiliBound(v.text.slice(0,40)):a.shareXBound(v.handle):a.shareDefault,i=`https://x.com/intent/tweet?text=${encodeURIComponent(t)}&url=${encodeURIComponent(e)}`;window.open(i,"_blank","noopener,noreferrer")});Ot.addEventListener("click",()=>{ce.value=At,vt(At,!1)});Wt.addEventListener("click",()=>{ce.value=kt,gt(kt,!1)});Vt.addEventListener("pointerdown",()=>{Ge.classList.add("is-faded"),Ce&&me(!1),Re&&Y(!1),_.hidden||(_.hidden=!0,se=null)});window.addEventListener("keydown",e=>{const a=e.target?.tagName;a==="INPUT"||a==="TEXTAREA"||(e.key==="h"||e.key==="H"?bt(!ut):e.key===" "?(e.preventDefault(),ge.click()):e.key==="Escape"?(Ce&&me(!1),Re&&Y(!1),_.hidden||(_.hidden=!0,se=null)):e.key>="1"&&e.key<=String(we.length)&&Kt(we[Number(e.key)-1]))});window.setTimeout(()=>{Ge.classList.add("is-faded")},10500);qt(K);Yt();const Oe=$t(),Bt=e=>{const a=Math.max(0,Number(e?.safeArea?.bottom)||0),t=Math.max(0,Number(e?.safeArea?.top)||0);document.documentElement.style.setProperty("--safe-bottom",`${a}px`),document.documentElement.style.setProperty("--safe-top",`${t}px`)};if(Oe){try{Oe.getContainerState?.().then(Bt).catch(()=>{})}catch{}try{Oe.onContainerChange?.(Bt)}catch{}}async function _i(){if(ie){ce.value=ie.canonicalUrl,ie.platform==="bilibili"?await gt(ie.canonicalUrl,!1):await vt(ie.canonicalUrl,!1);return}if(Oe&&Fe===null){const e=await $a();e&&e.views>0&&(L=e,ce.value=e.bvid,ye(e.views),V(),P.className="bili-status is-ok",P.textContent=y().autoSyncedVideo(G(e.views,C)))}}const Ui=ie?2400:900,Vi=Promise.race([_i(),new Promise(e=>window.setTimeout(e,Ui))]);Vi.finally(()=>{oi||qe()});
