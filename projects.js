window.PORTFOLIO_CONFIG = {
  owner: "Cliff Chang",
  tagline: "Full-Stack Builder · AI Workflows · Automation & Tools",
  bio: "專注於解決日常痛點與工作流程自動化的開發者。從 AI 語音與知識庫應用、台股技術分析、WebDAV 韌體管理到 Android 與瀏覽器擴充工具，持續把想法變成真正能用的產品。",
  // Default unlock password: "cliff11" (encoded with SHA-256 hex)
  unlockPasswordHash: "067363481b2a2b0bcb158a39969078678794bb1ed48d80116797a2885d110e55",
  categories: [
    { id: "all", label: "全部作品" },
    { id: "life", label: "生活與文化" },
    { id: "finance", label: "投資理財" },
    { id: "enterprise", label: "企業工具" },
    { id: "gaming", label: "遊戲輔助" },
    { id: "automation", label: "系統與自動化" }
  ]
};

window.PROJECTS_DATA = [
  {
    id: "ourdays-public",
    title: "OurDays 小日子記帳本（公開版）",
    subtitle: "OurDays Public Accountbook",
    category: "life",
    categoryLabel: "生活與文化",
    status: "Live",
    visibility: "public",
    featured: true,
    icon: "🦫",
    logo: "assets/logos/ourdays-public.png",
    preview: "assets/previews/ourdays-public.png",
    summary: "開放一般使用者體驗的共同記帳、分攤結算與生活行事曆應用（Firebase 雲端同步與獨立公開版架構）。",
    highlights: [
      "支援多帳本共同消費分攤計算與月度收支統計",
      "整合 Firebase Firestore 即時資料同步",
      "PWA 支援手機加入主畫面與離線快取"
    ],
    tech: ["JavaScript", "Firebase", "PWA", "Vercel"],
    liveUrl: "https://ourdays-accountbook.vercel.app/",
    repoUrl: "https://github.com/cliffchang11/ourdays-accountbook"
  },
  {
    id: "stock-api",
    title: "台股盤後短線判斷系統",
    subtitle: "Stock Analysis Tool V2",
    category: "finance",
    categoryLabel: "投資理財",
    status: "Live",
    visibility: "public",
    featured: true,
    icon: "📈",
    logo: "assets/logos/stock-api.svg",
    preview: "assets/previews/stock-api.png",
    summary: "整合技術指標與 AI 輔助預測的台股盤後分析系統，協助快速判讀短線趨勢與支撐壓力區間。",
    highlights: [
      "支援 MACD、布林通道、費波那契等多元技術指標分析",
      "整合 Firebase 雲端自選股同步與跨裝置存取",
      "支援 Docker 部署與 Vercel Serverless API 雙架構"
    ],
    tech: ["JavaScript", "Node.js", "Firebase", "Docker", "Vercel"],
    liveUrl: "https://cliff-stock-api.vercel.app/",
    repoUrl: "https://github.com/cliffchang11/Cliff-Stock-API"
  },
  {
    id: "pokopia",
    title: "Pokopia 儲存庫與棲息地管理",
    subtitle: "Pokopia Storage & Habitat Manager",
    category: "gaming",
    categoryLabel: "遊戲輔助",
    status: "Live",
    visibility: "public",
    featured: true,
    icon: "🌿",
    logo: "assets/logos/pokopia.png",
    preview: "assets/previews/pokopia.png",
    summary: "整合寶可夢棲息地、體素（Voxel）3D 資料與 190 項人形紀錄的綜合管理系統，支援離線打包與雲端同步。",
    highlights: [
      "收錄大量體素模型資料與本地 WebP 實景截圖庫",
      "支援 Firebase 即時雲端資料同步",
      "提供 Python 離線打包腳本與 Vercel 線上版"
    ],
    tech: ["JavaScript", "Voxel Data", "Firebase", "Python", "Vercel"],
    liveUrl: "https://pokopia-cliff.vercel.app/",
    repoUrl: "https://github.com/cliffchang11/Pokopia_Cliff"
  },
  {
    id: "mhn-tracker",
    title: "MHN 裝備與技能追蹤器",
    subtitle: "Monster Hunter Now Tracker",
    category: "gaming",
    categoryLabel: "遊戲輔助",
    status: "Live",
    visibility: "public",
    featured: false,
    icon: "⚔️",
    logo: "assets/logos/mhn-tracker.png",
    preview: "assets/previews/mhn-tracker.png",
    summary: "Monster Hunter Now 武器、防具與技能資料查詢及追蹤網頁，協助快速配裝與比對數值。",
    highlights: [
      "純靜態高效率前端架構，秒開即用",
      "搭配 Python 資料爬蟲與自動化校驗報告腳本",
      "完整武器與技能資料庫對齊檢核"
    ],
    tech: ["HTML/CSS/JS", "Python", "Vercel"],
    liveUrl: "https://mhn-tracker.vercel.app/",
    repoUrl: "https://github.com/cliffchang11/mhn-tracker"
  },
  {
    id: "picture",
    title: "RAW 檔案批量轉檔與整理工具",
    subtitle: "Smart Photo Organizer",
    category: "life",
    categoryLabel: "生活與文化",
    status: "Live",
    visibility: "public",
    featured: false,
    icon: "📷",
    logo: "assets/logos/picture.png",
    preview: "assets/previews/picture.png",
    summary: "專為攝影工作流設計的 RAW 檔批量轉檔與照片整理工具，完整保留原始 EXIF 拍攝資訊。",
    highlights: [
      "Python 引擎處理相機 RAW 檔轉檔並保留 EXIF 中繼資料",
      "提供網頁操作介面與自動分類整理邏輯",
      "支援 Vercel 線上版與本地快速啟動腳本"
    ],
    tech: ["Python", "JavaScript", "EXIF", "Vercel"],
    liveUrl: "https://smart-photo-organizer.vercel.app/",
    repoUrl: "https://github.com/cliffchang11/raw-converter-web"
  },
  {
    id: "gmi",
    title: "GMI 會議錄音分析中心",
    subtitle: "AI Audio Transcription & Summary",
    category: "enterprise",
    categoryLabel: "企業工具",
    status: "Hybrid",
    visibility: "internal",
    featured: false,
    icon: "🎙️",
    logo: "assets/logos/gmi.svg",
    summary: "將長篇會議錄音自動轉為逐字稿，並由 Gemini AI 萃取出結構化會議重點與待辦事項。",
    highlights: [
      "本地 FastAPI + faster_whisper 高精度離線語音轉錄",
      "串接 Gemini AI 自動生成重點摘要與詞彙校正",
      "採用 Vercel 前端 + Cloudflare Tunnel + Firebase 動態網址橋接"
    ],
    tech: ["FastAPI", "Whisper", "Gemini AI", "Cloudflare Tunnel", "Vercel"],
    liveUrl: "https://gmi-record.vercel.app/",
    repoUrl: "https://github.com/cliffchang11/GMI"
  },
  {
    id: "fae-ai",
    title: "NBD FAE AI 技術助理",
    subtitle: "RAG Knowledge Base Assistant",
    category: "enterprise",
    categoryLabel: "企業工具",
    status: "Hybrid",
    visibility: "internal",
    featured: false,
    icon: "🤖",
    logo: "assets/logos/fae-ai.png",
    summary: "面向工程支援團隊的 RAG 知識庫問答系統，結合本地向量資料庫與多模型推理提供即時技術查詢。",
    highlights: [
      "React + Vite 現代化對話介面與筆記／分享功能",
      "FastAPI 後端整合 ChromaDB 本地向量檢索與文件解析",
      "透過 Cloudflare Tunnel 與 Firebase 註冊表實現外網安全連線"
    ],
    tech: ["React", "Vite", "FastAPI", "ChromaDB", "Cloudflare Tunnel"],
    liveUrl: "https://nbd-fae-ai-rho.vercel.app/",
    repoUrl: "https://github.com/cliffchang11/NBD-FAE_AI-"
  },
  {
    id: "fota",
    title: "FOTA 韌體檔案管理系統 V4",
    subtitle: "WebDAV Firmware Manager",
    category: "enterprise",
    categoryLabel: "企業工具",
    status: "Hybrid",
    visibility: "internal",
    featured: false,
    icon: "📦",
    summary: "專為硬體韌體差異包（Diff Package）設計的網頁版檔案管理與分享平台，並可自動產出 Release Note。",
    highlights: [
      "以自研輕量 Python ThreadingHTTPServer 完整取代 Nginx WebDAV",
      "支援拖曳上傳、目錄樹、線上更名/搬移與連結分享",
      "透過 Vercel + Cloudflare Tunnel + Firebase 動態連線本機硬碟"
    ],
    tech: ["Python WebDAV", "JavaScript", "Cloudflare Tunnel", "Vercel"],
    liveUrl: "https://nbdfota.vercel.app/",
    repoUrl: "https://github.com/cliffchang11/NBD_FOTA"
  },
  {
    id: "yuanlin-zhixian-temple",
    title: "員林至賢宮官網",
    subtitle: "地方文化宮廟數位形象網站",
    category: "life",
    categoryLabel: "生活與文化",
    status: "Live",
    visibility: "public",
    featured: true,
    icon: "🏯",
    logo: "assets/logos/yuanlin.svg",
    preview: "assets/previews/yuanlin.png",
    summary: "為員林至賢宮（北極玄天上帝・無極瑤池金母）打造現代化響應式官方網站，結合傳統宮廟視覺與流暢的現代網頁體驗。",
    highlights: [
      "使用 Vite + React + TypeScript 建置高效能靜態 SPA",
      "自訂廟宇主視覺裁切與向量 SVG 徽章設計",
      "整合 Vercel 自動化部署與自訂路由"
    ],
    tech: ["React", "TypeScript", "Vite", "Vercel"],
    liveUrl: "https://yuanlin-zhixian-temple.vercel.app/",
    repoUrl: "https://github.com/cliffchang11/yuanlin-zhixian-temple"
  },
  {
    id: "accountbook",
    title: "OurDays 小日子記帳本（夫妻版）",
    subtitle: "Couple Accountbook & Calendar",
    category: "life",
    categoryLabel: "生活與文化",
    status: "Live",
    visibility: "private",
    featured: false,
    icon: "🐶",
    logo: "assets/logos/accountbook.png",
    summary: "專為 Cliff 與 Penny 夫妻日常打造的私密共同記帳、分攤結算與雙裝置即時推播行事曆應用。",
    highlights: [
      "支援共同消費分攤計算與月度收支視覺化統計",
      "行事曆異動即時推播通知雙方手機裝置",
      "PWA 支援 iOS 加入主畫面與 Vercel Serverless API"
    ],
    tech: ["JavaScript", "Vercel API", "Web Push", "PWA"],
    liveUrl: "https://accountbook-cp.vercel.app/",
    repoUrl: "https://github.com/cliffchang11/Accountbook"
  },
  {
    id: "wedding-dress",
    title: "台北婚紗企劃互動提案",
    subtitle: "Wedding Shoot Proposal",
    category: "life",
    categoryLabel: "生活與文化",
    status: "Live",
    visibility: "private",
    featured: false,
    icon: "💍",
    logo: "assets/logos/wedding-dress.png",
    summary: "為婚紗攝影面談打造的專屬互動企劃網站，整合禮服款式、拍攝風格靈感與雲端同步功能。",
    highlights: [
      "結構化呈現多套造型、場地與色調參考提案",
      "整合 Firebase 即時雲端儲存備註與討論進度",
      "一鍵部署至 Vercel 方便與攝影師遠端共覽"
    ],
    tech: ["HTML/CSS/JS", "Firebase", "Vercel"],
    liveUrl: "https://weddingshootproposal.vercel.app/",
    repoUrl: "https://github.com/cliffchang11/Wedding_Shoot_Proposal"
  },
  {
    id: "mhn-scripts",
    title: "MHN 自動化腳本與逆向工具集",
    subtitle: "Lua & Python Automation Suite",
    category: "gaming",
    categoryLabel: "遊戲輔助",
    status: "Repo",
    visibility: "public",
    featured: false,
    icon: "🕹️",
    summary: "結合 Lua 自動點擊控制與 Python 解碼、反混淆分析腳本的遊戲輔助自動化工具組。",
    highlights: [
      "模組化 Lua 腳本生成器與裝備切換自動化邏輯",
      "自寫 Python 解碼與多層反混淆分析工具",
      "完整版本控制與腳本建置工作流"
    ],
    tech: ["Lua", "Python", "Automation"],
    liveUrl: null,
    repoUrl: "https://github.com/cliffchang11/mhn-scripts"
  },
  {
    id: "pikmin-muyun",
    title: "木允飛行 Ubuntu 環境移植",
    subtitle: "Pikmin MuyunV4.2 Linux Wrapper",
    category: "gaming",
    categoryLabel: "遊戲輔助",
    status: "Repo",
    visibility: "public",
    featured: false,
    icon: "🧭",
    summary: "將 Windows 平台的「木允飛行」定位輔助工具成功解析並移植至 Ubuntu 虛擬環境穩定執行。",
    highlights: [
      "自動化 `setup_ubuntu.sh` 與 `run_ubuntu.sh` 環境配置",
      "Python 模組重構與 iOS 定位通訊橋接",
      "解決跨平台相依套件與執行期相容問題"
    ],
    tech: ["Python", "Bash", "Ubuntu", "PyQt5"],
    liveUrl: null,
    repoUrl: "https://github.com/cliffchang11/Pikmin_map"
  },
  {
    id: "ticketrobot",
    title: "演唱會自動化搶票機器人",
    subtitle: "Tampermonkey Booking Userscript",
    category: "gaming",
    categoryLabel: "遊戲輔助",
    status: "Repo",
    visibility: "public",
    featured: false,
    icon: "🎫",
    summary: "專為大型演唱會場次設計的瀏覽器 Userscript 自動化搶票輔助腳本。",
    highlights: [
      "毫秒級 DOM 監聽與自動選區／填表邏輯",
      "輕量化 Tampermonkey 腳本即裝即用",
      "針對高併發搶票流程最佳化操作步驟"
    ],
    tech: ["JavaScript", "Userscript", "DOM Automation"],
    liveUrl: null,
    repoUrl: "https://github.com/cliffchang11/Ticketrobot"
  },
  {
    id: "alarm-autoscreenoff",
    title: "AutoScreenOff 智慧鎖屏 App",
    subtitle: "Android Low-Battery Guard",
    category: "automation",
    categoryLabel: "系統與自動化",
    status: "Repo",
    visibility: "public",
    featured: false,
    icon: "📱",
    summary: "原生 Android 自動關屏應用程式，內建低電量保護機制與懸浮電量即時監控視窗。",
    highlights: [
      "自訂定時自動熄屏與低電量自動保護鎖定",
      "懸浮視窗即時顯示電量狀態",
      "完整 Gradle 專案建置並產出多版本實機測試 APK"
    ],
    tech: ["Android", "Java/Kotlin", "Gradle"],
    liveUrl: null,
    repoUrl: "https://github.com/cliffchang11/AutoScreenOff"
  },
  {
    id: "screensaver",
    title: "客製動態螢幕保護與計數器",
    subtitle: "Python Desktop Utility",
    category: "automation",
    categoryLabel: "系統與自動化",
    status: "Repo",
    visibility: "public",
    featured: false,
    icon: "🚀",
    summary: "整合客製巴斯光年主題影片的桌面螢幕保護程式，並包含點擊計數器等桌面小工具。",
    highlights: [
      "支援背景服務自動啟動（`screensaver_service.sh`）",
      "結合影片播放檢查與防誤觸喚醒邏輯",
      "附帶獨立的點擊器與計數器 GUI 工具"
    ],
    tech: ["Python", "Linux Service", "Desktop GUI"],
    liveUrl: null,
    repoUrl: "https://github.com/cliffchang11/Screensaver"
  },
  {
    id: "google-bookmarks",
    title: "Bookmarks Auto-Organizer",
    subtitle: "Chrome MV3 Extension & Python",
    category: "automation",
    categoryLabel: "系統與自動化",
    status: "Repo",
    visibility: "public",
    featured: false,
    icon: "🔖",
    summary: "Chrome Manifest V3 擴充功能與 Python 批次整理工具，自動去重、識別編碼並規範化同步書籤。",
    highlights: [
      "即時監控書籤異動並自動歸納分類資料夾",
      "支援繁簡／多語系名稱對齊與雜訊過濾規則",
      "附帶完整單元測試與擴充功能自動化建置腳本"
    ],
    tech: ["Chrome Extension MV3", "JavaScript", "Python"],
    liveUrl: null,
    repoUrl: "https://github.com/cliffchang11/Google-Chrome-extension"
  }
];
