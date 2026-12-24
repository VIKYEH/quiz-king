(function () {
  "use strict";

  const QUESTIONS = Array.isArray(window.QUIZ_QUESTIONS) ? window.QUIZ_QUESTIONS : [];

  const QUESTIONS_PER_ROUND = 10;
  const DIFFICULTY_SECONDS = {
    "簡單": 20,
    "普通": 20,
    "困難": 20,
    "綜合難度": 20
  };
  const DIFFICULTY_BASE_POINTS = {
    "簡單": 100,
    "普通": 120,
    "困難": 150,
    "綜合難度": 120
  };
  const SPEED_BONUS_MAX = 100;
  const SPEED_PENALTY_PER_SEC = 10;
  const STREAK_THRESHOLD = 3;
  const STREAK_BONUS = 50;
  const LEADERBOARD_KEY = "quiz_king_leaderboard_v2";
  const GUEST_SEQ_KEY = "quiz_king_guest_seq_v1";
  const SESSION_GUEST_KEY = "quiz_king_session_guest_v1";
  const SEEN_QUESTIONS_KEY = "quiz_king_seen_questions_v1";
  const LAST_ROUND_KEY = "quiz_king_last_round_v1";
  const SEEN_CHANGELOG_VERSION_KEY = "quiz_king_seen_version_v1";
  const SUPABASE_AUTH_KEY = "quiz_king_supabase_auth_v1";
  const ACCOUNT_NAMES_KEY = "quiz_king_account_names_v1";
  const FEEDBACK_STORAGE_KEY = "quiz_king_feedback_v1";
  const FEEDBACK_COOLDOWN_MS = 10000;
  const PRESENCE_SID_KEY = "quiz_king_presence_sid_v1";
  const PRESENCE_INTERVAL_MS = 25000;
  const SUPABASE_URL = "https://uwixdqmzvwghllccmnjl.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_1EFu8LrWP0aAvZQpkI7dGg_rUHXVXPx";
  const MAX_LEADERBOARD = 10;
  const CLOUD_FETCH_LIMIT = 100;
  const OPTION_LABELS = ["A", "B", "C", "D"];
  const ALL_CATEGORIES = [
    "生活常識",
    "歷史地理",
    "自然",
    "電腦程式",
    "娛樂",
    "文學",
    "電影",
    "公民",
    "台灣政治",
    "流行樂曲",
    "冷笑話"
  ];
  const APP_VERSION = "2026-12-24-b";
  const CHANGELOG_ENTRIES = [
    {
      version: "2026-12-24-b",
      date: "2026/12/24",
      title: "⏱️ 全難度統一放寬為每題 20 秒（保留 2,900 滿分公平計分制）",
      items: [
        "考量部分玩家閱讀較長題幹需要更多時間，將簡單／普通／困難／綜合難度一律放寬為每題限時 20 秒。",
        "速度加分與滿分規則不變（前 10 秒內作答依速度加分、滿分仍為 2,900 分），第 11–20 秒答對仍可拿滿該難度底分與連勝加成，賽季 2 榜單延續累積不重置。"
      ]
    },
    {
      version: "2026-12-24-a",
      date: "2026/12/24",
      title: "✨ 全新雙分頁精簡首頁改版（更清爽、手機更好操作）",
      items: [
        "首頁改採「🎮 開始挑戰 / 🏆 排行榜」雙分頁切換設計，減少手機滑動距離並保持固定高度。",
        "更新日誌與意見箱收整為頂部按鈕並改採固定高度彈窗呈現（更新紀錄預設顯示最新 3 筆，可一鍵展開全部）；排行榜支援顯示「🎯 我的目前排名」。"
      ]
    },
    {
      version: "2026-12-23-b",
      date: "2026/12/23",
      title: "詳解參考來源全面加上「可點擊外部連結」",
      items: [
        "作答查看四選項解說後，可點擊參考來源按鈕直接前往經實測可用的官方與權威網站（全國法規資料庫、司法院、教育部辭典、金馬／奧斯卡／葛萊美、MDN、NASA 等）。",
        "僅連結官方機構、法規資料庫、學術與標準組織等權威來源，不引用共同編輯之百科網站，確保查證準確性。"
      ]
    },
    {
      version: "2026-12-23-a",
      date: "2026/12/23",
      title: "新增「忘記密碼」重設信功能 ＋ 開發者即時監控支援",
      items: [
        "首頁與結算頁登入表單新增「🔑 忘記密碼」按鈕，可透過信箱連結安全重設新密碼。",
        "支援即時在線狀態與題庫答錯率統計（配合獨立開發者頁面與 Cloudflare 城市級別偵測，不存精確座標或原始 IP）。"
      ]
    },
    {
      version: "2026-12-22-o",
      date: "2026/12/22",
      title: "🏅 保留「賽季 1 歷史榜」＋ 開啟「賽季 2 全新公平計分榜」！",
      items: [
        "保留舊計分制的雲端紀錄為「🏅 賽季 1 歷史榜」，讓早期玩家的心血依然完整留存、隨時可切換回顧。",
        "開啟全新「🏆 賽季 2 雲端榜」（統一 15 秒計時、理論滿分 2,900 分），已登入帳號與記住的暱稱會自動帶入，歡迎用新規則重新衝榜！"
      ]
    },
    {
      version: "2026-12-22-l",
      date: "2026/12/22",
      title: "統一 15 秒計時 ＋ 大幅降低「簡單」題庫入門門檻",
      items: [
        "簡單／普通／困難改為統一每題限時 15 秒，難度完全以題目知識門檻區分，不再用縮短秒數卡關。",
        "徹底重寫電腦程式、公民與台灣政治等分類共 149 題「簡單」入門題，將艱澀法條與程式語法換成貼近日常的生活數位與公民常識。"
      ]
    },
    {
      version: "2026-12-22-k",
      date: "2026/12/22",
      title: "新增「玩家意見箱」與答題「回報此題」功能",
      items: [
        "首頁新增可收合「📬 玩家意見箱」，支援許願新題目、冷笑話投稿、玩法建議與題目勘誤。",
        "答題詳解下方新增「🚩 回報此題」快捷鈕，可自動帶入該題題幹立即回報，無需離開挑戰。"
      ]
    },
    {
      version: "2026-12-22-j",
      date: "2026/12/22",
      title: "修正計分公平性：改依花費秒數與難度計分",
      items: [
        "將原本「剩餘秒數 × 10」修正為依實際「花費時間」計算速度分（100 − 花費秒數 × 10，最低 0 分），消除開簡單模式靠總秒數多刷分的漏洞。",
        "依難度給予不同答對底分（簡單 100 分／普通與綜合 120 分／困難 150 分），保留第 3 題起連勝 +50 分。"
      ]
    },
    {
      version: "2026-12-22-i",
      date: "2026/12/22",
      title: "雲端帳號自動記憶暱稱 ＋ 排行榜即時改名同步",
      items: [
        "登入帳號後只需設定一次暱稱，之後重新開啟網頁、重玩或跨裝置重新登入都會自動帶入，不需每次重填。",
        "修改暱稱按「套用暱稱並同步榜單」或直接開局都會即時更新榜上名稱，且排行榜在回到分頁時也會自動同步別人最新改名。"
      ]
    },
    {
      version: "2026-12-22-g",
      date: "2026/12/22",
      title: "「冷笑話」活字謎、傳統精簡謎目與誤導冷笑話大升級",
      items: [
        "將字謎、台灣地名謎與成語謎改採傳統燈謎精簡謎目（「打一字／射一字／猜一字」、「打一台灣地名」、「射一成語」等），去除冗餘字詞。",
        "全面汰換純相對位置拆字謎與制式填空題，改以減筆、換算、擬人動作與典故會意讓燈謎更生動。",
        "將 20 題歇後語改寫為情境式謎面並強化字面誤導誘答選項，另新增 40 題誤導思路、諧音跳轉與荒謬神展開冷笑話。"
      ]
    },
    {
      version: "2026-12-22-d",
      date: "2026/12/22",
      title: "「冷笑話」台灣燈謎大升級（共 11 類 2,200 題）＋ 更新日誌",
      items: [
        "依《臺灣燈謎》《燈謎菁華》等公開來源補入 150 題台灣地名、會意拆字、雙關成語與台語諧音燈謎，並移出純科學題。",
        "首頁新增可收合更新紀錄膠囊與 NEW 提示，以後改版一眼就知道新內容。"
      ]
    },
    {
      version: "2026-12-22-a",
      date: "2026/12/22",
      title: "拆分「自然」與「電腦程式」分類",
      items: [
        "將原本科學分類獨立拆為自然（200 題）與電腦程式（200 題），含前後端、演算法、網路與資安題目。"
      ]
    },
    {
      version: "2026-12-20-j",
      date: "2026/12/20",
      title: "四選項逐一解說 ＋ 公開參考來源標註",
      items: [
        "作答後不只顯示正解，A–D 四個選項各自都有詳細解說，並附上法規／辭典／官方典藏參考來源。",
        "徹底重寫最早 40 題起步題庫，確保全數原創且無版權疑慮。"
      ]
    },
    {
      version: "2026-12-20-i",
      date: "2026/12/20",
      title: "Supabase 雲端共享排行榜上線",
      items: [
        "不登入即可免費試玩並即時比對全班雲端排名落點；登入帳號後 1 人限 1 席次，防止開無痕與換名霸榜。"
      ]
    }
  ];

  const els = {
    homeScreen: document.getElementById("home-screen"),
    quizScreen: document.getElementById("quiz-screen"),
    resultScreen: document.getElementById("result-screen"),
    passwordRecoveryBox: document.getElementById("password-recovery-box"),
    recoveryForm: document.getElementById("recovery-form"),
    recoveryPassword: document.getElementById("recovery-password"),
    recoveryPasswordConfirm: document.getElementById("recovery-password-confirm"),
    recoverySubmitBtn: document.getElementById("recovery-submit-btn"),
    recoveryCancelBtn: document.getElementById("recovery-cancel-btn"),
    recoveryMessage: document.getElementById("recovery-message"),
    changelogToggleBtn: document.getElementById("changelog-toggle-btn"),
    changelogNewBadge: document.getElementById("changelog-new-badge"),
    changelogLatestText: document.getElementById("changelog-latest-text"),
    changelogArrow: document.getElementById("changelog-arrow"),
    changelogPanel: document.getElementById("changelog-panel"),
    changelogList: document.getElementById("changelog-list"),
    cloudAuthStatus: document.getElementById("cloud-auth-status"),
    toggleAuthBtn: document.getElementById("toggle-auth-btn"),
    logoutBtn: document.getElementById("logout-btn"),
    cloudAuthForm: document.getElementById("cloud-auth-form"),
    authEmail: document.getElementById("auth-email"),
    authPassword: document.getElementById("auth-password"),
    authLoginBtn: document.getElementById("auth-login-btn"),
    authSignupBtn: document.getElementById("auth-signup-btn"),
    authForgotBtn: document.getElementById("auth-forgot-btn"),
    authCancelBtn: document.getElementById("auth-cancel-btn"),
    authMessage: document.getElementById("auth-message"),
    startForm: document.getElementById("start-form"),
    playerName: document.getElementById("player-name"),
    guestPreview: document.getElementById("guest-preview"),
    switchGuestBtn: document.getElementById("switch-guest-btn"),
    syncCloudNameBtn: document.getElementById("sync-cloud-name-btn"),
    cloudNameFeedback: document.getElementById("cloud-name-feedback"),
    categorySelect: document.getElementById("category-select"),
    difficultySelect: document.getElementById("difficulty-select"),
    previewStyleDesc: document.getElementById("preview-style-desc"),
    previewBtn1: document.getElementById("preview-btn-1"),
    previewBtn2: document.getElementById("preview-btn-2"),
    catAllBtn: document.getElementById("cat-all-btn"),
    catSelectAllBtn: document.getElementById("cat-select-all-btn"),
    catClearBtn: document.getElementById("cat-clear-btn"),
    catPillsSummary: document.getElementById("cat-pills-summary"),
    catPillsGrid: document.getElementById("cat-pills-grid"),
    catDropdownBtn: document.getElementById("cat-dropdown-btn"),
    catDropdownLabel: document.getElementById("cat-dropdown-label"),
    catDropdownArrow: document.getElementById("cat-dropdown-arrow"),
    catDropdownPanel: document.getElementById("cat-dropdown-panel"),
    catDdAllBtn: document.getElementById("cat-dd-all-btn"),
    catDdSelectAllBtn: document.getElementById("cat-dd-select-all-btn"),
    catDdClearBtn: document.getElementById("cat-dd-clear-btn"),
    catDdList: document.getElementById("cat-dd-list"),
    catPickerError: document.getElementById("cat-picker-error"),
    homeModePlayBtn: document.getElementById("home-mode-play-btn"),
    homeModeBoardBtn: document.getElementById("home-mode-board-btn"),
    homeSetupPane: document.getElementById("home-setup-pane"),
    homeBoardPane: document.getElementById("home-board-pane"),
    rulesToggleBtn: document.getElementById("rules-toggle-btn"),
    rulesArrow: document.getElementById("rules-arrow"),
    rulesPanel: document.getElementById("rules-panel"),
    seenProgress: document.getElementById("seen-progress"),
    homeLeaderboardTitle: document.getElementById("home-leaderboard-title"),
    homeTabCloud: document.getElementById("home-tab-cloud"),
    homeTabS1: document.getElementById("home-tab-s1"),
    homeTabLocal: document.getElementById("home-tab-local"),
    refreshCloudBtn: document.getElementById("refresh-cloud-btn"),
    homeLeaderboardNote: document.getElementById("home-leaderboard-note"),
    clearLeaderboardBtn: document.getElementById("clear-leaderboard-btn"),
    homeLeaderboardList: document.getElementById("home-leaderboard-list"),
    homeLeaderboardEmpty: document.getElementById("home-leaderboard-empty"),
    myCloudRankBar: document.getElementById("my-cloud-rank-bar"),
    changelogCloseBtn: document.getElementById("changelog-close-btn"),
    changelogShowAllBtn: document.getElementById("changelog-show-all-btn"),
    suggestionCloseBtn: document.getElementById("suggestion-close-btn"),
    suggestionToggleBtn: document.getElementById("suggestion-toggle-btn"),
    suggestionArrow: document.getElementById("suggestion-arrow"),
    suggestionPanel: document.getElementById("suggestion-panel"),
    suggestionForm: document.getElementById("suggestion-form"),
    suggestionType: document.getElementById("suggestion-type"),
    suggestionAuthor: document.getElementById("suggestion-author"),
    suggestionQuestionRef: document.getElementById("suggestion-question-ref"),
    suggestionContent: document.getElementById("suggestion-content"),
    suggestionCount: document.getElementById("suggestion-count"),
    suggestionSubmitBtn: document.getElementById("suggestion-submit-btn"),
    suggestionStatus: document.getElementById("suggestion-status"),
    suggestionHistory: document.getElementById("suggestion-history"),
    suggestionHistoryList: document.getElementById("suggestion-history-list"),
    questionProgress: document.getElementById("question-progress"),
    currentScore: document.getElementById("current-score"),
    currentStreak: document.getElementById("current-streak"),
    timerBox: document.querySelector(".timer-box"),
    timerText: document.getElementById("timer-text"),
    progressBar: document.getElementById("progress-bar"),
    timerBar: document.getElementById("timer-bar"),
    quizPlayerBadge: document.getElementById("quiz-player-badge"),
    questionCategory: document.getElementById("question-category"),
    questionDifficulty: document.getElementById("question-difficulty"),
    questionText: document.getElementById("question-text"),
    optionsContainer: document.getElementById("options-container"),
    feedbackBox: document.getElementById("feedback-box"),
    feedbackTitle: document.getElementById("feedback-title"),
    feedbackExplanation: document.getElementById("feedback-explanation"),
    feedbackOptionList: document.getElementById("feedback-option-list"),
    feedbackSourceWrap: document.getElementById("feedback-source-wrap"),
    feedbackSource: document.getElementById("feedback-source"),
    feedbackSourceLinks: document.getElementById("feedback-source-links"),
    nextBtn: document.getElementById("next-btn"),
    reportQuestionBtn: document.getElementById("report-question-btn"),
    quizReportForm: document.getElementById("quiz-report-form"),
    quizReportInput: document.getElementById("quiz-report-input"),
    quizReportSubmitBtn: document.getElementById("quiz-report-submit-btn"),
    quizReportCancelBtn: document.getElementById("quiz-report-cancel-btn"),
    quizReportStatus: document.getElementById("quiz-report-status"),
    resultPlayer: document.getElementById("result-player"),
    resultTitleBadge: document.getElementById("result-title-badge"),
    resultScore: document.getElementById("result-score"),
    resultCorrect: document.getElementById("result-correct"),
    resultAccuracy: document.getElementById("result-accuracy"),
    resultMaxStreak: document.getElementById("result-max-streak"),
    cloudCompareBox: document.getElementById("cloud-compare-box"),
    cloudCompareText: document.getElementById("cloud-compare-text"),
    resultAuthCta: document.getElementById("result-auth-cta"),
    resultOpenAuthBtn: document.getElementById("result-open-auth-btn"),
    resultAuthForm: document.getElementById("result-auth-form"),
    resultAuthEmail: document.getElementById("result-auth-email"),
    resultAuthPassword: document.getElementById("result-auth-password"),
    resultAuthLoginBtn: document.getElementById("result-auth-login-btn"),
    resultAuthSignupBtn: document.getElementById("result-auth-signup-btn"),
    resultAuthForgotBtn: document.getElementById("result-auth-forgot-btn"),
    resultAuthCancelBtn: document.getElementById("result-auth-cancel-btn"),
    resultAuthMessage: document.getElementById("result-auth-message"),
    resultLeaderboardTitle: document.getElementById("result-leaderboard-title"),
    resultTabCloud: document.getElementById("result-tab-cloud"),
    resultTabS1: document.getElementById("result-tab-s1"),
    resultTabLocal: document.getElementById("result-tab-local"),
    resultLeaderboardNote: document.getElementById("result-leaderboard-note"),
    resultLeaderboardList: document.getElementById("result-leaderboard-list"),
    playAgainBtn: document.getElementById("play-again-btn"),
    switchPlayerResultBtn: document.getElementById("switch-player-result-btn")
  };

  let state = createInitialState();
  let guestSeqFallback = 0;
  let currentGuestFallback = "";
  let seenFallback = new Set();
  let lastRoundFallback = new Set();
  let cloudEntries = [];
  let cloudLoadError = "";
  let cloudLoading = false;
  let season1Entries = [];
  let season1LoadError = "";
  let season1Loading = false;
  let homeBoardMode = "cloud";
  let resultBoardMode = "cloud";
  let lastCloudRoundEntry = null;
  let pendingCloudUpload = false;
  let authSessionFallback = null;
  let accountNamesFallback = {};
  let hasUserEditedPlayerName = false;
  let presenceSessionIdFallback = "";
  let presenceMeta = { country: "", region: "", city: "", device: detectLocalDeviceType() };
  let presenceMetaLoaded = false;
  let presenceTableMissing = false;
  let answerEventsTableMissing = false;
  let lastPresenceScreen = "home";
  let lastPresenceStatus = "首頁大廳";
  let recoveryAccessToken = "";
  let categoryAllMode = true;
  let selectedCategorySet = new Set();
  let lastSyncedSelectValue = "綜合";
  const categoryPillButtons = new Map();
  const categoryCheckboxes = new Map();

  function detectLocalDeviceType() {
    const ua = typeof navigator !== "undefined" && navigator.userAgent ? navigator.userAgent : "";
    if (/iPad|Tablet|PlayBook|Silk|(android(?!.*mobile))/i.test(ua)) return "平板";
    if (/Mobi|Android|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua)) return "手機";
    return "電腦";
  }

  function getPresenceSessionId() {
    if (presenceSessionIdFallback) return presenceSessionIdFallback;
    try {
      const existing = sessionStorage.getItem(PRESENCE_SID_KEY);
      if (existing) {
        presenceSessionIdFallback = existing;
        return existing;
      }
      const generated =
        typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
          ? crypto.randomUUID()
          : `s-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
      presenceSessionIdFallback = generated;
      sessionStorage.setItem(PRESENCE_SID_KEY, generated);
      return generated;
    } catch (err) {
      presenceSessionIdFallback = `s-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
      return presenceSessionIdFallback;
    }
  }

  function getPresenceMetaEndpoint() {
    if (
      typeof window !== "undefined" &&
      window.location &&
      typeof window.location.hostname === "string" &&
      window.location.hostname.endsWith(".workers.dev")
    ) {
      return "/api/presence-meta";
    }
    return "https://quiz-king.kneeeee.workers.dev/api/presence-meta";
  }

  async function fetchPresenceMetaOnce() {
    if (presenceMetaLoaded || !canUseFetch()) return presenceMeta;
    presenceMetaLoaded = true;
    try {
      const resp = await fetch(getPresenceMetaEndpoint(), { method: "GET" });
      if (resp && resp.ok) {
        const data = await resp.json();
        if (data && typeof data === "object") {
          presenceMeta = {
            country: String(data.country || "").slice(0, 16),
            region: String(data.region || "").slice(0, 60),
            city: String(data.city || "").slice(0, 60),
            device: String(data.device || detectLocalDeviceType()).slice(0, 16)
          };
        }
      }
    } catch (err) {}
    return presenceMeta;
  }

  function getActiveTelemetryIdentity() {
    const session = readAuthSession();
    if (session) {
      return {
        user_id: session.user.id,
        player_name: getResolvedAccountName(session),
        is_logged_in: true,
        accessToken: session.access_token
      };
    }
    const typed = els.playerName ? els.playerName.value.trim() : "";
    const guest = readSessionGuest() || (state && state.playerName) || "訪客";
    return {
      user_id: null,
      player_name: (typed || guest).slice(0, 20),
      is_logged_in: false,
      accessToken: undefined
    };
  }

  async function sendPresenceHeartbeat(screenName, statusText) {
    if (screenName) lastPresenceScreen = screenName;
    if (statusText) lastPresenceStatus = statusText;
    if (!canUseFetch() || presenceTableMissing) return;
    if (!presenceMetaLoaded) await fetchPresenceMetaOnce();
    const id = getActiveTelemetryIdentity();
    const payload = {
      session_id: getPresenceSessionId(),
      user_id: id.user_id,
      player_name: id.player_name,
      is_logged_in: id.is_logged_in,
      country: presenceMeta.country || "",
      region: presenceMeta.region || "",
      city: presenceMeta.city || "",
      device: presenceMeta.device || detectLocalDeviceType(),
      screen: String(lastPresenceScreen || "home").slice(0, 20),
      status_text: String(lastPresenceStatus || "首頁大廳").slice(0, 80),
      last_seen_at: new Date().toISOString()
    };
    try {
      await supabaseRequest("/rest/v1/quiz_presence?on_conflict=session_id", {
        method: "POST",
        accessToken: id.accessToken,
        headers: {
          "Content-Type": "application/json",
          Prefer: "resolution=merge-duplicates,return=minimal"
        },
        body: payload
      });
    } catch (err) {
      const msg = String((err && err.message) || "");
      if ((err && err.status === 404) || /quiz_presence|PGRST205|does not exist/i.test(msg)) {
        presenceTableMissing = true;
      }
    }
  }

  async function recordAnswerEvent(info) {
    if (!canUseFetch() || answerEventsTableMissing || !info || !info.current) return;
    const id = getActiveTelemetryIdentity();
    const payload = {
      session_id: getPresenceSessionId(),
      user_id: id.user_id,
      player_name: (state && state.playerName ? state.playerName : id.player_name).slice(0, 20),
      is_logged_in: id.is_logged_in,
      country: presenceMeta.country || "",
      city: presenceMeta.city || "",
      device: presenceMeta.device || detectLocalDeviceType(),
      category: String(info.current.category || "").slice(0, 30),
      difficulty: String(info.current.difficulty || "").slice(0, 20),
      question_text: String(info.current.question || "").slice(0, 300),
      is_correct: Boolean(info.isCorrect),
      is_timeout: Boolean(info.isTimeout),
      chosen_option: String(info.chosenOption || "").slice(0, 120),
      elapsed_seconds: Math.max(0, Math.round(Number(info.elapsedSeconds) || 0))
    };
    try {
      await supabaseRequest("/rest/v1/quiz_answer_events", {
        method: "POST",
        accessToken: id.accessToken,
        headers: {
          "Content-Type": "application/json",
          Prefer: "return=minimal"
        },
        body: payload
      });
    } catch (err) {
      const msg = String((err && err.message) || "");
      if ((err && err.status === 404) || /quiz_answer_events|PGRST205|does not exist/i.test(msg)) {
        answerEventsTableMissing = true;
      }
    }
  }

  function canUseFetch() {
    return typeof fetch === "function";
  }

  function readAuthSession() {
    try {
      const raw = localStorage.getItem(SUPABASE_AUTH_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.access_token && parsed.user && parsed.user.id) {
          authSessionFallback = parsed;
          return parsed;
        }
      }
    } catch (err) {}
    return authSessionFallback;
  }

  function saveAuthSession(data) {
    if (!data || !data.access_token || !data.user || !data.user.id) {
      authSessionFallback = null;
      try {
        localStorage.removeItem(SUPABASE_AUTH_KEY);
      } catch (err) {}
      return null;
    }
    const expiresAt =
      typeof data.expires_at === "number"
        ? data.expires_at
        : Math.floor(Date.now() / 1000) + (Number(data.expires_in) || 3600);
    const metaName =
      data.user.user_metadata && typeof data.user.user_metadata.display_name === "string"
        ? data.user.user_metadata.display_name.trim()
        : "";
    const existing = readAuthSession();
    const fallbackName =
      existing && existing.user && existing.user.id === data.user.id
        ? existing.user.displayName || ""
        : "";
    const session = {
      access_token: data.access_token,
      refresh_token: data.refresh_token || "",
      expires_at: expiresAt,
      user: {
        id: data.user.id,
        email: data.user.email || "",
        displayName: (metaName || data.user.displayName || fallbackName).slice(0, 20)
      }
    };
    authSessionFallback = session;
    try {
      localStorage.setItem(SUPABASE_AUTH_KEY, JSON.stringify(session));
    } catch (err) {}
    return session;
  }

  function clearAuthSession() {
    saveAuthSession(null);
  }

  function getDefaultAccountDisplayName(email) {
    const prefix = String(email || "").split("@")[0].trim();
    return (prefix || "雲端玩家").slice(0, 20);
  }

  function readAccountNameCache(userId) {
    if (!userId) return "";
    try {
      const raw = localStorage.getItem(ACCOUNT_NAMES_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          accountNamesFallback = parsed;
        }
      }
    } catch (err) {}
    return String(accountNamesFallback[userId] || "").trim().slice(0, 20);
  }

  function saveAccountNameCache(userId, name) {
    const clean = String(name || "").trim().slice(0, 20);
    if (!userId || !clean) return;
    accountNamesFallback[userId] = clean;
    try {
      const raw = localStorage.getItem(ACCOUNT_NAMES_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      const nextMap = parsed && typeof parsed === "object" ? parsed : {};
      nextMap[userId] = clean;
      accountNamesFallback = nextMap;
      localStorage.setItem(ACCOUNT_NAMES_KEY, JSON.stringify(nextMap));
    } catch (err) {}
  }

  function getResolvedAccountName(session) {
    if (!session || !session.user) return "玩家";
    const row = cloudEntries.find((item) => item.user_id === session.user.id);
    if (row && row.name) return String(row.name).trim().slice(0, 20);
    const saved = String(session.user.displayName || "").trim();
    if (saved) return saved.slice(0, 20);
    const cached = readAccountNameCache(session.user.id);
    if (cached) return cached;
    const s1Row = season1Entries.find((item) => item.user_id === session.user.id);
    if (s1Row && s1Row.name) return String(s1Row.name).trim().slice(0, 20);
    return getDefaultAccountDisplayName(session.user.email);
  }

  function prefillLoggedInPlayerName(force) {
    const session = readAuthSession();
    if (!session || !els.playerName) return;
    if (force || !hasUserEditedPlayerName || !els.playerName.value.trim()) {
      els.playerName.value = getResolvedAccountName(session);
      if (force) hasUserEditedPlayerName = false;
    }
  }

  function translateAuthError(message) {
    const msg = String(message || "");
    if (/Invalid login credentials/i.test(msg)) return "Email 或密碼錯誤，請再確認一次。";
    if (/Email not confirmed/i.test(msg)) return "此帳號尚未完成信箱驗證，請先到信箱點擊確認信。";
    if (/User already registered|already been registered/i.test(msg)) return "這個 Email 已經註冊過，請直接按「登入」。";
    if (/Password should be at least/i.test(msg)) return "密碼長度至少需要 6 個字元。";
    if (/Unable to validate email address|invalid format/i.test(msg)) return "Email 格式不正確，請重新輸入。";
    if (/rate limit|too many requests/i.test(msg)) return "操作太頻繁，請稍候再試一次。";
    return msg || "連線失敗，請檢查網路後重試。";
  }

  async function supabaseRequest(path, options) {
    if (!canUseFetch()) throw new Error("fetch unavailable");
    const opts = options || {};
    const headers = Object.assign({ apikey: SUPABASE_PUBLISHABLE_KEY }, opts.headers || {});
    if (opts.accessToken) {
      headers.Authorization = `Bearer ${opts.accessToken}`;
    }
    const resp = await fetch(`${SUPABASE_URL}${path}`, {
      method: opts.method || "GET",
      headers,
      body: opts.body ? JSON.stringify(opts.body) : undefined
    });
    const text = await resp.text();
    let json = null;
    try {
      json = text ? JSON.parse(text) : null;
    } catch (err) {}
    if (!resp.ok) {
      const errMsg = (json && (json.msg || json.error_description || json.message || json.error)) || `HTTP ${resp.status}`;
      const err = new Error(errMsg);
      err.status = resp.status;
      err.payload = json;
      throw err;
    }
    return json;
  }

  async function ensureValidSession() {
    const session = readAuthSession();
    if (!session) return null;
    const nowSec = Math.floor(Date.now() / 1000);
    if (session.expires_at && session.expires_at - nowSec > 60) {
      return session;
    }
    if (!session.refresh_token || !canUseFetch()) {
      return session;
    }
    try {
      const refreshed = await supabaseRequest("/auth/v1/token?grant_type=refresh_token", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: { refresh_token: session.refresh_token }
      });
      return saveAuthSession(refreshed) || null;
    } catch (err) {
      clearAuthSession();
      updateAuthUI();
      return null;
    }
  }

  async function signInWithEmail(email, password) {
    const data = await supabaseRequest("/auth/v1/token?grant_type=password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: { email, password }
    });
    return saveAuthSession(data);
  }

  async function signUpWithEmail(email, password) {
    const data = await supabaseRequest("/auth/v1/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: { email, password }
    });
    if (data && data.access_token) {
      return { session: saveAuthSession(data), needsEmailConfirm: false };
    }
    return { session: null, needsEmailConfirm: true };
  }

  async function requestPasswordReset(email, msgEl) {
    const cleanEmail = String(email || "").trim();
    if (!cleanEmail || !cleanEmail.includes("@")) {
      showAuthFeedback(msgEl, "請先在上方輸入註冊時的 Email，再按「忘記密碼」。", true);
      return false;
    }
    showAuthFeedback(msgEl, "正在寄出重設密碼信...", false);
    const redirectTo =
      typeof window !== "undefined" && window.location && window.location.origin && window.location.origin !== "null"
        ? `${window.location.origin}${window.location.pathname || "/"}`
        : undefined;
    try {
      await supabaseRequest("/auth/v1/recover", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: redirectTo ? { email: cleanEmail, redirect_to: redirectTo } : { email: cleanEmail }
      });
      showAuthFeedback(
        msgEl,
        `📧 已寄出重設密碼信至「${cleanEmail}」，請到信箱點擊連結設定新密碼（找不到請檢查垃圾信件匣）。`,
        false
      );
      return true;
    } catch (err) {
      showAuthFeedback(msgEl, translateAuthError(err && err.message), true);
      return false;
    }
  }

  function checkPasswordRecoveryHash() {
    if (typeof window === "undefined" || !window.location || !window.location.hash) return false;
    const rawHash = window.location.hash.replace(/^#/, "");
    if (!rawHash) return false;
    const params = new URLSearchParams(rawHash);
    const type = params.get("type");
    const token = params.get("access_token");
    if (type === "recovery" && token) {
      recoveryAccessToken = token;
      if (els.passwordRecoveryBox) els.passwordRecoveryBox.hidden = false;
      showAuthFeedback(els.recoveryMessage, "", false);
      try {
        if (window.history && typeof window.history.replaceState === "function") {
          window.history.replaceState(null, "", window.location.pathname + window.location.search);
        }
      } catch (err) {}
      return true;
    }
    return false;
  }

  async function logoutCloudAccount() {
    const session = readAuthSession();
    clearAuthSession();
    if (session && session.access_token && canUseFetch()) {
      try {
        await supabaseRequest("/auth/v1/logout", {
          method: "POST",
          accessToken: session.access_token
        });
      } catch (err) {}
    }
    if (els.playerName) els.playerName.value = "";
    hasUserEditedPlayerName = false;
    showAuthFeedback(els.cloudNameFeedback, "", false);
    updateAuthUI();
    updateGuestPreview();
    renderAllLeaderboards();
    if (els.resultScreen && !els.resultScreen.hidden && lastCloudRoundEntry) {
      updateCloudComparisonUI(lastCloudRoundEntry, null);
    }
  }

  async function fetchCloudLeaderboard(options) {
    if (!canUseFetch()) return cloudEntries;
    const silent = Boolean(options && options.silent);
    if (!silent) {
      cloudLoading = true;
      cloudLoadError = "";
      renderAllLeaderboards();
    }
    try {
      const rows = await supabaseRequest(
        `/rest/v1/quiz_leaderboard_s2?select=user_id,player_name,score,category,difficulty,updated_at&order=score.desc,updated_at.asc&limit=${CLOUD_FETCH_LIMIT}`
      );
      cloudEntries = Array.isArray(rows)
        ? rows.map((row) => ({
            user_id: row.user_id,
            name: String(row.player_name || "玩家").trim() || "玩家",
            score: Number(row.score) || 0,
            category: row.category || "綜合",
            difficulty: row.difficulty || "普通",
            updated_at: row.updated_at || ""
          }))
        : [];
      cloudLoadError = "";
      const session = readAuthSession();
      if (session) {
        const myRow = cloudEntries.find((item) => item.user_id === session.user.id);
        if (myRow && myRow.name) {
          saveAccountNameCache(session.user.id, myRow.name);
          if (session.user.displayName !== myRow.name.slice(0, 20)) {
            session.user.displayName = myRow.name.slice(0, 20);
            saveAuthSession(session);
          }
        }
        prefillLoggedInPlayerName(false);
        updateAuthUI();
        updateGuestPreview();
      }
    } catch (err) {
      if (!silent) {
        const msg = err && err.message ? err.message : "無法連線賽季 2 雲端排行榜";
        cloudLoadError =
          (err && err.status === 404) || /quiz_leaderboard_s2|PGRST205|does not exist/i.test(msg)
            ? "賽季 2 資料表尚未建立（可先切換查看「🏅 賽季 1 歷史榜」）"
            : msg;
      }
    } finally {
      cloudLoading = false;
      renderAllLeaderboards();
    }
    return cloudEntries;
  }

  async function fetchSeason1Leaderboard(options) {
    if (!canUseFetch()) return season1Entries;
    const silent = Boolean(options && options.silent);
    if (!silent) {
      season1Loading = true;
      season1LoadError = "";
      renderAllLeaderboards();
    }
    try {
      const rows = await supabaseRequest(
        `/rest/v1/quiz_leaderboard?select=user_id,player_name,score,category,difficulty,updated_at&order=score.desc,updated_at.asc&limit=${CLOUD_FETCH_LIMIT}`
      );
      season1Entries = Array.isArray(rows)
        ? rows.map((row) => ({
            user_id: row.user_id,
            name: String(row.player_name || "玩家").trim() || "玩家",
            score: Number(row.score) || 0,
            category: row.category || "綜合",
            difficulty: row.difficulty || "普通",
            updated_at: row.updated_at || ""
          }))
        : [];
      season1LoadError = "";
      const session = readAuthSession();
      if (session) {
        prefillLoggedInPlayerName(false);
        updateAuthUI();
        updateGuestPreview();
      }
    } catch (err) {
      if (!silent) {
        season1LoadError = err && err.message ? err.message : "無法讀取賽季 1 歷史榜";
      }
    } finally {
      season1Loading = false;
      renderAllLeaderboards();
    }
    return season1Entries;
  }

  async function syncCloudPlayerName(rawName, options) {
    const silent = Boolean(options && options.silent);
    const nextName = String(rawName || "").trim().slice(0, 20);
    if (!nextName) {
      if (!silent) showAuthFeedback(els.cloudNameFeedback, "請先輸入 1–20 字的暱稱再套用。", true);
      return { synced: false, reason: "empty" };
    }
    let session = await ensureValidSession();
    if (!session) {
      if (!silent) showAuthFeedback(els.cloudNameFeedback, "請先登入雲端帳號再修改榜上暱稱。", true);
      return { synced: false, reason: "unauthenticated" };
    }

    if (!silent) {
      showAuthFeedback(els.cloudNameFeedback, "正在同步更新帳號與排行榜暱稱...", false);
      if (els.syncCloudNameBtn) els.syncCloudNameBtn.disabled = true;
    }

    try {
      const updateMeta = (token) =>
        supabaseRequest("/auth/v1/user", {
          method: "PUT",
          accessToken: token,
          headers: { "Content-Type": "application/json" },
          body: { data: { display_name: nextName } }
        });

      const patchBoard = (token) =>
        supabaseRequest(
          `/rest/v1/quiz_leaderboard_s2?user_id=eq.${encodeURIComponent(session.user.id)}`,
          {
            method: "PATCH",
            accessToken: token,
            headers: {
              "Content-Type": "application/json",
              Prefer: "return=representation"
            },
            body: { player_name: nextName }
          }
        );

      let patchedRows;
      try {
        try {
          await updateMeta(session.access_token);
        } catch (metaErr) {
          if (metaErr && metaErr.status === 401) throw metaErr;
        }
        patchedRows = await patchBoard(session.access_token);
      } catch (err) {
        if (err && err.status === 401) {
          session = await ensureValidSession();
          if (!session) throw err;
          try {
            await updateMeta(session.access_token);
          } catch (metaErr) {}
          patchedRows = await patchBoard(session.access_token);
        } else {
          throw err;
        }
      }

      session.user.displayName = nextName;
      saveAuthSession(session);
      saveAccountNameCache(session.user.id, nextName);
      hasUserEditedPlayerName = false;
      if (els.playerName) els.playerName.value = nextName;
      renameLocalLeaderboardUser(session.user.id, nextName);
      if (lastCloudRoundEntry) {
        lastCloudRoundEntry.name = nextName;
      }
      if (state && state.playerName) {
        state.playerName = nextName;
      }

      await fetchCloudLeaderboard({ silent: true });
      const onBoard =
        (Array.isArray(patchedRows) && patchedRows.length > 0) ||
        cloudEntries.some((item) => item.user_id === session.user.id);
      if (!silent) {
        showAuthFeedback(
          els.cloudNameFeedback,
          onBoard
            ? `✅ 暱稱已改為「${nextName}」，全班雲端排行榜已同步更新！`
            : `✅ 已設為「${nextName}」，完成一局後即會以此名稱上榜！`,
          false
        );
      }
      updateAuthUI();
      updateGuestPreview();
      return { synced: true, name: nextName, onBoard };
    } catch (err) {
      if (!silent) {
        showAuthFeedback(
          els.cloudNameFeedback,
          `⚠️ 同步失敗：${translateAuthError(err && err.message)}`,
          true
        );
      }
      return { synced: false, error: err };
    } finally {
      if (els.syncCloudNameBtn) els.syncCloudNameBtn.disabled = false;
    }
  }

  async function uploadScoreToCloud(entry) {
    let session = await ensureValidSession();
    if (!session) return { uploaded: false, reason: "unauthenticated" };

    const rawName = String(entry.name || "").trim();
    const uploadName = (
      !rawName || /^玩家\s*\d+$/.test(rawName)
        ? getResolvedAccountName(session)
        : rawName
    ).slice(0, 20);

    const payload = {
      user_id: session.user.id,
      player_name: uploadName,
      score: Math.max(0, Math.min(2900, Math.round(Number(entry.score) || 0))),
      category: entry.category || "綜合",
      difficulty: entry.difficulty || "普通"
    };

    const doUpsert = (token) =>
      supabaseRequest("/rest/v1/quiz_leaderboard_s2?on_conflict=user_id", {
        method: "POST",
        accessToken: token,
        headers: {
          "Content-Type": "application/json",
          Prefer: "resolution=merge-duplicates,return=representation"
        },
        body: payload
      });

    let rows;
    try {
      rows = await doUpsert(session.access_token);
    } catch (err) {
      if (err && err.status === 401) {
        session = await ensureValidSession();
        if (session) {
          rows = await doUpsert(session.access_token);
        } else {
          throw err;
        }
      } else {
        throw err;
      }
    }

    session.user.displayName = uploadName;
    saveAuthSession(session);
    saveAccountNameCache(session.user.id, uploadName);
    hasUserEditedPlayerName = false;
    try {
      await supabaseRequest("/auth/v1/user", {
        method: "PUT",
        accessToken: session.access_token,
        headers: { "Content-Type": "application/json" },
        body: { data: { display_name: uploadName } }
      });
    } catch (metaErr) {}
    const savedRow = Array.isArray(rows) && rows[0] ? rows[0] : payload;
    await fetchCloudLeaderboard({ silent: true });
    return { uploaded: true, session, savedRow };
  }

  function showAuthFeedback(el, msg, isError) {
    if (!el) return;
    el.textContent = msg || "";
    el.hidden = !msg;
    if (el.classList) {
      el.classList.toggle("is-error", Boolean(isError));
    }
  }

  function updateAuthUI() {
    const session = readAuthSession();
    if (els.cloudAuthStatus) {
      els.cloudAuthStatus.textContent = session
        ? `✅ 已登入雲端帳號：${session.user.email || session.user.id}（榜上暱稱：${getResolvedAccountName(session)}）`
        : "🌐 試玩模式：免登入即可開玩並比對雲端榜（登入帳號後才會寫入全班雲端榜）";
    }
    if (els.toggleAuthBtn) els.toggleAuthBtn.hidden = Boolean(session);
    if (els.logoutBtn) els.logoutBtn.hidden = !session;
    if (session && els.cloudAuthForm) els.cloudAuthForm.hidden = true;
  }

  function readLastRoundQuestions() {
    try {
      const raw = localStorage.getItem(LAST_ROUND_KEY);
      const parsed = JSON.parse(raw || "[]");
      if (Array.isArray(parsed)) {
        lastRoundFallback = new Set(parsed);
        return new Set(parsed);
      }
      return new Set();
    } catch (err) {
      return new Set(lastRoundFallback);
    }
  }

  function saveLastRoundQuestions(questions) {
    const list = questions.map((q) => q.question);
    lastRoundFallback = new Set(list);
    try {
      localStorage.setItem(LAST_ROUND_KEY, JSON.stringify(list));
    } catch (err) {}
  }

  function updateSeenProgress() {
    if (!els.seenProgress) return;
    const seenCount = readSeenQuestions().size;
    els.seenProgress.textContent = `已練 ${seenCount} / ${QUESTIONS.length} 題`;
  }

  function readSeenQuestions() {
    try {
      const raw = localStorage.getItem(SEEN_QUESTIONS_KEY);
      const parsed = JSON.parse(raw || "[]");
      if (Array.isArray(parsed)) {
        seenFallback = new Set(parsed);
        return new Set(parsed);
      }
      return new Set();
    } catch (err) {
      return new Set(seenFallback);
    }
  }

  function saveSeenQuestions(seenSet) {
    seenFallback = new Set(seenSet);
    try {
      localStorage.setItem(SEEN_QUESTIONS_KEY, JSON.stringify(Array.from(seenSet)));
    } catch (err) {}
  }

  function drawFromPool(pool, count, seenSet, alreadyChosenSet, lastRoundSet) {
    const candidates = pool.filter((q) => !alreadyChosenSet.has(q));
    const unseen = shuffle(
      candidates.filter((q) => !seenSet.has(q.question) && !lastRoundSet.has(q.question))
    );
    const unseenFallback =
      unseen.length >= count
        ? unseen
        : unseen.concat(shuffle(candidates.filter((q) => !seenSet.has(q.question) && lastRoundSet.has(q.question))));

    if (unseenFallback.length >= count) {
      const picked = unseenFallback.slice(0, count);
      for (const q of picked) {
        seenSet.add(q.question);
        alreadyChosenSet.add(q);
      }
      return picked;
    }

    // 未出過題目不足時，先取完剩餘未出過的，再重置此題池（優先避開上一局才剛出過的題目）
    const picked = unseenFallback.slice();
    for (const q of picked) {
      alreadyChosenSet.add(q);
    }
    for (const q of pool) {
      seenSet.delete(q.question);
    }

    const notLastRound = shuffle(pool.filter((q) => !alreadyChosenSet.has(q) && !lastRoundSet.has(q.question)));
    const fromLastRound = shuffle(pool.filter((q) => !alreadyChosenSet.has(q) && lastRoundSet.has(q.question)));
    const remaining = notLastRound.concat(fromLastRound);
    const extra = remaining.slice(0, count - picked.length);
    for (const q of extra) {
      alreadyChosenSet.add(q);
    }
    const allPicked = picked.concat(extra);
    for (const q of allPicked) {
      seenSet.add(q.question);
    }
    return allPicked;
  }

  function readSessionGuest() {
    if (currentGuestFallback) return currentGuestFallback;
    try {
      const saved = sessionStorage.getItem(SESSION_GUEST_KEY) || "";
      if (saved) currentGuestFallback = saved;
      return saved;
    } catch (err) {
      return "";
    }
  }

  function setSessionGuest(name) {
    currentGuestFallback = name || "";
    try {
      if (name) {
        sessionStorage.setItem(SESSION_GUEST_KEY, name);
      } else {
        sessionStorage.removeItem(SESSION_GUEST_KEY);
      }
    } catch (err) {}
  }

  // 計算下一個可用的預設玩家編號（不寫入儲存）
  function peekNextGuestNumber() {
    const entries = readLeaderboard();
    const usedNames = new Set(entries.map((item) => item.name));
    let maxExisting = 0;
    for (const item of entries) {
      const m = /^玩家\s*(\d+)$/.exec(item.name);
      if (m) {
        maxExisting = Math.max(maxExisting, Number(m[1]) || 0);
      }
    }

    let storedSeq = 0;
    try {
      storedSeq = parseInt(localStorage.getItem(GUEST_SEQ_KEY) || "0", 10) || 0;
    } catch (err) {}

    let next = Math.max(maxExisting, storedSeq, guestSeqFallback) + 1;
    while (usedNames.has(`玩家 ${next}`)) {
      next += 1;
    }
    return next;
  }

  // 取得或配發當前訪客編號：同一位玩家連玩不跳號，避免霸榜
  function getOrAssignGuestName() {
    const existing = readSessionGuest();
    if (existing) return existing;
    return allocateNewGuestName();
  }

  // 主動配發下一位新訪客編號（用於「換人玩」）
  function allocateNewGuestName() {
    const next = peekNextGuestNumber();
    guestSeqFallback = next;
    try {
      localStorage.setItem(GUEST_SEQ_KEY, String(next));
    } catch (err) {}
    const name = `玩家 ${next}`;
    setSessionGuest(name);
    return name;
  }

  function switchToNextGuest() {
    els.playerName.value = "";
    allocateNewGuestName();
    updateGuestPreview();
  }

  function updateGuestPreview() {
    if (!els.guestPreview) return;
    const raw = els.playerName.value.trim();
    const session = readAuthSession();
    const activeGuest = readSessionGuest();

    if (session) {
      const currentSaved = getResolvedAccountName(session);
      const display = raw || currentSaved;
      const changed = Boolean(raw && raw !== currentSaved);
      els.guestPreview.textContent = changed
        ? `輸入新暱稱「${display}」後可按右方按鈕立即同步排行榜`
        : `目前帳號暱稱為「${display}」（改名後按右方按鈕或開局即可同步雲端榜）`;
      if (els.switchGuestBtn) els.switchGuestBtn.hidden = true;
      if (els.syncCloudNameBtn) els.syncCloudNameBtn.hidden = false;
      return;
    }

    if (els.syncCloudNameBtn) els.syncCloudNameBtn.hidden = true;
    showAuthFeedback(els.cloudNameFeedback, "", false);

    if (raw) {
      els.guestPreview.textContent = `將以「${raw}」身分在本機試玩（同名只保留最高分，不上傳雲端榜）`;
      if (els.switchGuestBtn) els.switchGuestBtn.hidden = true;
    } else if (activeGuest) {
      els.guestPreview.textContent = `未填名稱將沿用「${activeGuest}」在本機試玩（可比對雲端榜）`;
      if (els.switchGuestBtn) els.switchGuestBtn.hidden = false;
    } else {
      els.guestPreview.textContent = `未填名稱將以「玩家 ${peekNextGuestNumber()}」身分在本機試玩`;
      if (els.switchGuestBtn) els.switchGuestBtn.hidden = true;
    }
  }

  function createInitialState() {
    return {
      playerName: "玩家",
      category: "綜合",
      difficulty: "普通",
      timeLimit: DIFFICULTY_SECONDS["普通"],
      questions: [],
      currentIndex: 0,
      score: 0,
      streak: 0,
      maxStreak: 0,
      correctCount: 0,
      timeLeft: DIFFICULTY_SECONDS["普通"],
      timerId: null,
      answered: false,
      savedThisRound: false
    };
  }

  function shuffle(array) {
    const copy = array.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function showScreen(target) {
    els.homeScreen.hidden = target !== "home";
    els.quizScreen.hidden = target !== "quiz";
    els.resultScreen.hidden = target !== "result";
    if (target === "home") {
      sendPresenceHeartbeat("home", "首頁大廳");
    }
  }

  // 依類別（支援單一字串或複選類別陣列）抽 10 題，優先抽取跨局未出過的題目；選「綜合難度」時確保簡單（4）、普通（4）、困難（2）都有出到
  function normalizeCategoryList(categoryInput) {
    if (Array.isArray(categoryInput)) {
      const valid = categoryInput.filter((c) => ALL_CATEGORIES.includes(c));
      return valid.length > 0 ? valid : ALL_CATEGORIES.slice();
    }
    if (!categoryInput || categoryInput === "綜合") {
      return ALL_CATEGORIES.slice();
    }
    return [categoryInput];
  }

  function formatCategorySummary(categories) {
    if (!Array.isArray(categories) || categories.length === 0 || categories.length >= ALL_CATEGORIES.length) {
      return "綜合";
    }
    if (categories.length === 1) return categories[0];
    if (categories.length === 2) return `${categories[0]}+${categories[1]}`;
    return `${categories[0]}+${categories[1]} 等${categories.length}類`;
  }

  function getActiveCategoryList() {
    if (els.categorySelect && els.categorySelect.value !== lastSyncedSelectValue) {
      const v = els.categorySelect.value || "綜合";
      return v === "綜合" ? ALL_CATEGORIES.slice() : [v];
    }
    if (categoryAllMode) return ALL_CATEGORIES.slice();
    return ALL_CATEGORIES.filter((cat) => selectedCategorySet.has(cat));
  }

  function syncCategoryUI() {
    const selectedList = ALL_CATEGORIES.filter((cat) => selectedCategorySet.has(cat));
    const isAll = categoryAllMode || selectedList.length >= ALL_CATEGORIES.length;
    const isFullExplicit = !categoryAllMode && selectedList.length === ALL_CATEGORIES.length;
    const count = isAll ? ALL_CATEGORIES.length : selectedList.length;
    const qTotal = count * 200;

    if (els.catAllBtn && els.catAllBtn.classList) {
      els.catAllBtn.classList.toggle("is-active", Boolean(categoryAllMode));
    }
    if (els.catDdAllBtn && els.catDdAllBtn.classList) {
      els.catDdAllBtn.classList.toggle("is-active", Boolean(categoryAllMode));
    }
    if (els.catSelectAllBtn && els.catSelectAllBtn.classList) {
      els.catSelectAllBtn.classList.toggle("is-active", isFullExplicit);
    }
    if (els.catDdSelectAllBtn && els.catDdSelectAllBtn.classList) {
      els.catDdSelectAllBtn.classList.toggle("is-active", isFullExplicit);
    }
    if (els.catClearBtn && els.catClearBtn.classList) {
      els.catClearBtn.classList.toggle("is-active", !categoryAllMode && selectedList.length === 0);
    }
    if (els.catDdClearBtn && els.catDdClearBtn.classList) {
      els.catDdClearBtn.classList.toggle("is-active", !categoryAllMode && selectedList.length === 0);
    }

    ALL_CATEGORIES.forEach((cat) => {
      const active = !categoryAllMode && selectedCategorySet.has(cat);
      const pill = categoryPillButtons.get(cat);
      if (pill && pill.classList) {
        pill.classList.toggle("is-selected", active);
      }
      if (pill && pill.setAttribute) {
        pill.setAttribute("aria-pressed", active ? "true" : "false");
      }
      const cb = categoryCheckboxes.get(cat);
      if (cb) cb.checked = active;
    });

    if (els.catPillsSummary) {
      if (categoryAllMode) {
        els.catPillsSummary.textContent = "全部綜合・2,200 題";
      } else if (selectedList.length === 0) {
        els.catPillsSummary.textContent = "尚未選擇類別（請選 1 類以上）";
      } else {
        els.catPillsSummary.textContent = `已選 ${selectedList.length} 類・${qTotal} 題`;
      }
    }

    if (els.catDropdownLabel) {
      if (categoryAllMode) {
        els.catDropdownLabel.textContent = "✨ 全部綜合（2,200 題隨機抽 10 題）";
      } else if (selectedList.length === 0) {
        els.catDropdownLabel.textContent = "⚠️ 尚未選擇類別（請勾選 1 類以上）";
      } else if (selectedList.length <= 3) {
        els.catDropdownLabel.textContent = `已選 ${selectedList.length} 類：${selectedList.join("、")}（${qTotal} 題）`;
      } else {
        els.catDropdownLabel.textContent = `已選 ${selectedList.length} 類：${selectedList.slice(0, 2).join("、")} 等（${qTotal} 題）`;
      }
    }

    if (els.catPickerError && (categoryAllMode || selectedList.length > 0)) {
      els.catPickerError.hidden = true;
    }

    const syncedVal = categoryAllMode
      ? "綜合"
      : selectedList.length === 1
      ? selectedList[0]
      : "綜合";
    lastSyncedSelectValue = syncedVal;
    if (els.categorySelect) {
      els.categorySelect.value = syncedVal;
    }
  }

  function setCategoryAllMode() {
    categoryAllMode = true;
    selectedCategorySet.clear();
    syncCategoryUI();
  }

  function selectAllCategoriesExplicit() {
    categoryAllMode = false;
    selectedCategorySet = new Set(ALL_CATEGORIES);
    syncCategoryUI();
  }

  function clearSelectedCategories() {
    categoryAllMode = false;
    selectedCategorySet.clear();
    syncCategoryUI();
  }

  function toggleCategoryChoice(cat, forcedChecked) {
    if (categoryAllMode) {
      categoryAllMode = false;
      selectedCategorySet = new Set(forcedChecked === false ? [] : [cat]);
    } else {
      const next = forcedChecked === undefined ? !selectedCategorySet.has(cat) : Boolean(forcedChecked);
      if (next) {
        selectedCategorySet.add(cat);
      } else {
        selectedCategorySet.delete(cat);
      }
    }
    syncCategoryUI();
  }

  function buildCategoryPickers() {
    if (typeof document === "undefined" || typeof document.createElement !== "function") return;
    if (els.catPillsGrid) {
      els.catPillsGrid.replaceChildren();
      ALL_CATEGORIES.forEach((cat) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "cat-pill-btn";
        btn.textContent = cat;
        btn.addEventListener("click", () => toggleCategoryChoice(cat));
        categoryPillButtons.set(cat, btn);
        els.catPillsGrid.appendChild(btn);
      });
    }
    if (els.catDdList) {
      els.catDdList.replaceChildren();
      ALL_CATEGORIES.forEach((cat) => {
        const label = document.createElement("label");
        label.className = "cat-check-item";
        const cb = document.createElement("input");
        cb.type = "checkbox";
        cb.value = cat;
        cb.addEventListener("change", () => toggleCategoryChoice(cat, cb.checked));
        const span = document.createElement("span");
        span.textContent = cat;
        label.append(cb, span);
        categoryCheckboxes.set(cat, cb);
        els.catDdList.appendChild(label);
      });
    }
    syncCategoryUI();
  }

  function pickQuestions(category, difficulty) {
    const catList = normalizeCategoryList(category);
    const allowedSet = new Set(catList);
    const source =
      allowedSet.size >= ALL_CATEGORIES.length
        ? QUESTIONS
        : QUESTIONS.filter((q) => allowedSet.has(q.category));

    const seenSet = readSeenQuestions();
    const lastRoundSet = readLastRoundQuestions();
    const chosenSet = new Set();
    let selected;

    if (difficulty === "綜合難度") {
      const quotas = [
        { level: "簡單", count: 4 },
        { level: "普通", count: 4 },
        { level: "困難", count: 2 }
      ];
      const chosen = [];

      for (const { level, count } of quotas) {
        const subPool = source.filter((q) => q.difficulty === level);
        chosen.push(...drawFromPool(subPool, count, seenSet, chosenSet, lastRoundSet));
      }

      if (chosen.length < QUESTIONS_PER_ROUND) {
        chosen.push(...drawFromPool(source, QUESTIONS_PER_ROUND - chosen.length, seenSet, chosenSet, lastRoundSet));
      }
      selected = shuffle(chosen);
    } else {
      selected = drawFromPool(source, QUESTIONS_PER_ROUND, seenSet, chosenSet, lastRoundSet);
    }

    saveSeenQuestions(seenSet);
    saveLastRoundQuestions(selected);

    return selected.map((q) => {
      const optExps = Array.isArray(q.optionExplanations) ? q.optionExplanations : [];
      const taggedOptions = q.options.map((text, idx) => ({
        text,
        exp: optExps[idx] || "",
        isCorrect: idx === q.answer
      }));
      const shuffledOptions = shuffle(taggedOptions);
      return {
        category: q.category,
        difficulty: q.difficulty,
        question: q.question,
        explanation: q.explanation,
        source: q.source || "",
        options: shuffledOptions.map((item) => item.text),
        optionExplanations: shuffledOptions.map((item) => item.exp),
        answer: shuffledOptions.findIndex((item) => item.isCorrect)
      };
    });
  }

  function startRound(event) {
    if (event) event.preventDefault();
    stopTimer();

    const session = readAuthSession();
    const rawName = els.playerName.value.trim();
    const playerName =
      rawName || (session ? getResolvedAccountName(session) : getOrAssignGuestName());
    if (session && rawName && rawName !== getResolvedAccountName(session) && canUseFetch()) {
      syncCloudPlayerName(rawName, { silent: true });
    }
    const selectedCategories = getActiveCategoryList();
    if (selectedCategories.length === 0) {
      if (els.catPickerError) els.catPickerError.hidden = false;
      return;
    }
    const category = formatCategorySummary(selectedCategories);
    const difficulty = els.difficultySelect.value;
    const timeLimit = DIFFICULTY_SECONDS[difficulty] || DIFFICULTY_SECONDS["普通"];

    state = {
      playerName,
      category,
      categories: selectedCategories,
      difficulty,
      timeLimit,
      questions: pickQuestions(selectedCategories, difficulty),
      currentIndex: 0,
      score: 0,
      streak: 0,
      maxStreak: 0,
      correctCount: 0,
      timeLeft: timeLimit,
      timerId: null,
      answered: false,
      savedThisRound: false
    };

    els.currentScore.textContent = "0";
    els.currentStreak.textContent = "0 🔥";
    els.quizPlayerBadge.textContent = `👤 ${playerName}`;
    els.questionProgress.textContent = `1 / ${QUESTIONS_PER_ROUND}`;
    els.progressBar.style.width = `${(1 / QUESTIONS_PER_ROUND) * 100}%`;
    els.resultScore.textContent = "0";
    els.resultCorrect.textContent = `0 / ${QUESTIONS_PER_ROUND}`;
    els.resultAccuracy.textContent = "0%";
    els.resultMaxStreak.textContent = "0 題";

    showScreen("quiz");
    renderQuestion();
  }

  function renderQuestion() {
    stopTimer();
    state.answered = false;
    state.timeLeft = state.timeLimit;

    const current = state.questions[state.currentIndex];
    const total = state.questions.length;

    els.questionProgress.textContent = `${state.currentIndex + 1} / ${total}`;
    els.currentScore.textContent = state.score;
    els.currentStreak.textContent = `${state.streak} 🔥`;
    els.progressBar.style.width = `${((state.currentIndex + 1) / total) * 100}%`;

    els.questionCategory.textContent = current.category;
    els.questionDifficulty.textContent =
      state.difficulty === "綜合難度"
        ? `綜合難度・本題${current.difficulty}（限時 ${state.timeLimit} 秒）`
        : `難度：${state.difficulty}（限時 ${state.timeLimit} 秒）`;
    els.questionText.textContent = current.question;
    sendPresenceHeartbeat("quiz", `答題中：${current.category}（第 ${state.currentIndex + 1}/${total} 題）`);

    els.feedbackBox.hidden = true;
    els.feedbackBox.className = "feedback-box";
    if (els.feedbackOptionList) {
      els.feedbackOptionList.replaceChildren();
      els.feedbackOptionList.hidden = true;
    }
    if (els.feedbackSourceWrap) els.feedbackSourceWrap.hidden = true;
    if (els.feedbackSource) els.feedbackSource.textContent = "";
    if (els.feedbackSourceLinks) els.feedbackSourceLinks.replaceChildren();
    if (els.quizReportForm) els.quizReportForm.hidden = true;
    if (els.quizReportInput) els.quizReportInput.value = "";
    showAuthFeedback(els.quizReportStatus, "", false);
    els.optionsContainer.replaceChildren();

    current.options.forEach((optionText, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";

      const tag = document.createElement("span");
      tag.className = "option-tag";
      tag.textContent = OPTION_LABELS[index];

      const label = document.createElement("span");
      label.textContent = optionText;

      btn.append(tag, label);
      btn.addEventListener("click", () => handleAnswer(index));
      els.optionsContainer.appendChild(btn);
    });

    updateTimerUI();
    state.timerId = setInterval(() => {
      state.timeLeft -= 1;
      updateTimerUI();
      if (state.timeLeft <= 0) {
        stopTimer();
        handleAnswer(-1);
      }
    }, 1000);
  }

  function updateTimerUI() {
    els.timerText.textContent = `${state.timeLeft}s`;
    els.timerBar.style.width = `${(state.timeLeft / state.timeLimit) * 100}%`;
    els.timerBox.classList.toggle("urgent", state.timeLeft <= 5);
  }

  function stopTimer() {
    if (state.timerId !== null) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  // 所有網址均已逐一實測可正常連線，僅連結確實可用的公開權威站點
  const VERIFIED_SOURCE_RULES = [
    [/全國法規資料庫|《(?:民法|刑法|中華民國憲法|憲法增修條文|勞動基準法|消費者保護法|地方制度法|公職人員選舉罷免法|公民投票法|個人資料保護法|著作權法|政治獻金法)/, "全國法規資料庫", "https://law.moj.gov.tw/"],
    [/司法院|憲法法庭|釋字第/, "司法院憲法法庭", "https://cons.judicial.gov.tw/"],
    [/中央選舉委員會|中選會/, "中央選舉委員會", "https://www.cec.gov.tw/"],
    [/國土測繪中心/, "國土測繪中心", "https://www.nlsc.gov.tw/"],
    [/內政部/, "內政部", "https://www.moi.gov.tw/"],
    [/行政院/, "行政院", "https://www.ey.gov.tw/"],
    [/立法院/, "立法院", "https://www.ly.gov.tw/"],
    [/總統府/, "總統府", "https://www.president.gov.tw/"],
    [/國史館/, "國史館", "https://www.drnh.gov.tw/"],
    [/國防部/, "國防部", "https://www.mnd.gov.tw/"],
    [/外交部/, "外交部", "https://www.mofa.gov.tw/"],
    [/衛生福利部|衛福部|國民健康署/, "衛生福利部", "https://www.mohw.gov.tw/"],
    [/勞動部/, "勞動部", "https://www.mol.gov.tw/"],
    [/財政部/, "財政部", "https://www.mof.gov.tw/"],
    [/標準檢驗局|CNS 8148/, "經濟部標準檢驗局", "https://www.bsmi.gov.tw/"],
    [/交通部/, "交通部", "https://www.motc.gov.tw/"],
    [/資通安全研究院/, "國家資通安全研究院", "https://www.nics.nat.gov.tw/"],
    [/數位發展部/, "數位發展部", "https://moda.gov.tw/"],
    [/金融監督管理委員會|金管會/, "金管會", "https://www.fsc.gov.tw/"],
    [/公平交易委員會/, "公平交易委員會", "https://www.ftc.gov.tw/"],
    [/中央銀行/, "中央銀行", "https://www.cbc.gov.tw/"],
    [/中央氣象署/, "中央氣象署", "https://www.cwa.gov.tw/"],
    [/原住民族委員會/, "原住民族委員會", "https://www.cip.gov.tw/"],
    [/農業部/, "農業部", "https://www.moa.gov.tw/"],
    [/重編國語辭典|教育部辭典/, "教育部重編國語辭典", "https://dict.revised.moe.edu.tw/"],
    [/本土語言資源網/, "教育部本土語言資源網", "https://language.moe.gov.tw/"],
    [/教育部/, "教育部", "https://www.edu.tw/"],
    [/國立[臺台]灣文學館/, "國立臺灣文學館", "https://www.nmtl.gov.tw/"],
    [/國家文化記憶庫/, "國家文化記憶庫", "https://tcmb.culture.tw/"],
    [/臺灣華文電子書庫|國家圖書館/, "國家圖書館電子書庫", "https://taiwanebook.ncl.edu.tw/"],
    [/臺北市立圖書館/, "臺北市立圖書館", "https://tpml.gov.taipei/"],
    [/影視及流行音樂產業局|金曲獎/, "文化部影視及流行音樂局", "https://www.bamid.gov.tw/"],
    [/文化部/, "文化部", "https://www.moc.gov.tw/"],
    [/金馬/, "台北金馬影展", "https://www.goldenhorse.org.tw/"],
    [/奧斯卡|美國影藝學院|美國電影藝術與科學學院/, "奧斯卡官方網站", "https://www.oscars.org/"],
    [/香港電影金像獎/, "香港電影金像獎", "https://www.hkfaa.com/"],
    [/葛萊美|Recording Academy/, "葛萊美獎官網", "https://www.grammy.com/"],
    [/Billboard|告示牌/, "Billboard 榜單", "https://www.billboard.com/"],
    [/諾貝爾/, "諾貝爾獎官網", "https://www.nobelprize.org/"],
    [/聯合國/, "聯合國官網", "https://www.un.org/"],
    [/NASA/, "NASA 官網", "https://www.nasa.gov/"],
    [/IUPAC/, "IUPAC 化學聯合會", "https://iupac.org/"],
    [/國際度量衡局|BIPM/, "BIPM 國際度量衡局", "https://www.bipm.org/"],
    [/MDN/, "MDN Web Docs", "https://developer.mozilla.org/zh-TW/"],
    [/W3C/, "W3C 網頁標準", "https://www.w3.org/"],
    [/OWASP/, "OWASP 資安指南", "https://owasp.org/"],
    [/IETF|RFC/, "IETF RFC 標準庫", "https://www.rfc-editor.org/"],
    [/Git 官方/, "Git 官方文件", "https://git-scm.com/doc"],
    [/Python 官方/, "Python 官方文件", "https://docs.python.org/zh-tw/3/"],
    [/PostgreSQL/, "PostgreSQL 官方文件", "https://www.postgresql.org/docs/"]
  ];

  function resolveSourceLinks(current) {
    const src = String((current && current.source) || "");
    const links = [];
    const seenUrls = new Set();

    for (const [pattern, label, url] of VERIFIED_SOURCE_RULES) {
      if (pattern.test(src) && !seenUrls.has(url)) {
        seenUrls.add(url);
        links.push({ label: `🔗 前往${label} ↗`, url });
        if (links.length >= 2) break;
      }
    }

    return links;
  }

  function handleAnswer(selectedIndex) {
    if (state.answered) return;
    state.answered = true;
    stopTimer();

    const current = state.questions[state.currentIndex];
    const isCorrect = selectedIndex === current.answer;
    const elapsedSeconds = Math.max(0, state.timeLimit - state.timeLeft);
    const buttons = els.optionsContainer.querySelectorAll(".option-btn");

    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === current.answer) {
        btn.classList.add("correct");
      } else if (idx === selectedIndex) {
        btn.classList.add("wrong");
      }
    });

    if (isCorrect) {
      state.correctCount += 1;
      state.streak += 1;
      state.maxStreak = Math.max(state.maxStreak, state.streak);

      const basePoints = DIFFICULTY_BASE_POINTS[state.difficulty] || 100;
      const speedPoints = Math.max(0, SPEED_BONUS_MAX - elapsedSeconds * SPEED_PENALTY_PER_SEC);
      const streakPoints = state.streak >= STREAK_THRESHOLD ? STREAK_BONUS : 0;
      const earned = basePoints + speedPoints + streakPoints;
      state.score += earned;

      const bonusNote = streakPoints > 0 ? `，連勝 +${streakPoints}` : "";
      els.feedbackBox.classList.add("correct");
      els.feedbackTitle.textContent = `✅ 答對了！獲得 +${earned} 分（底分 ${basePoints}，速度 +${speedPoints}${bonusNote}）`;
    } else {
      state.streak = 0;
      const correctText = `${OPTION_LABELS[current.answer]}. ${current.options[current.answer]}`;
      els.feedbackBox.classList.add("wrong");
      els.feedbackTitle.textContent =
        selectedIndex === -1
          ? `⏰ 時間到！正確答案是 ${correctText}`
          : `❌ 答錯了！正確答案是 ${correctText}`;
    }

    recordAnswerEvent({
      current,
      isCorrect,
      isTimeout: selectedIndex === -1,
      chosenOption: selectedIndex >= 0 ? current.options[selectedIndex] : "超時未作答",
      elapsedSeconds
    });

    els.currentScore.textContent = state.score;
    els.currentStreak.textContent = `${state.streak} 🔥`;
    els.feedbackExplanation.textContent = `總結解說：${current.explanation}`;

    if (els.feedbackOptionList) {
      els.feedbackOptionList.replaceChildren();
      const optExps = Array.isArray(current.optionExplanations) ? current.optionExplanations : [];
      current.options.forEach((optText, idx) => {
        const li = document.createElement("li");
        const isAns = idx === current.answer;
        const isChosenWrong = !isAns && idx === selectedIndex;
        li.className = isAns
          ? "feedback-option-item is-correct"
          : isChosenWrong
          ? "feedback-option-item is-chosen-wrong"
          : "feedback-option-item";

        const head = document.createElement("div");
        head.className = "feedback-option-head";

        const titleSpan = document.createElement("span");
        titleSpan.textContent = `${OPTION_LABELS[idx]}. ${optText}`;
        head.appendChild(titleSpan);

        if (isAns) {
          const badge = document.createElement("span");
          badge.className = "feedback-option-badge correct";
          badge.textContent = "正解";
          head.appendChild(badge);
        } else if (isChosenWrong) {
          const badge = document.createElement("span");
          badge.className = "feedback-option-badge wrong";
          badge.textContent = "你的選擇";
          head.appendChild(badge);
        }

        const expP = document.createElement("p");
        expP.className = "feedback-option-exp";
        expP.textContent = optExps[idx] || (isAns ? current.explanation : "此選項非本題正確答案。");

        li.append(head, expP);
        els.feedbackOptionList.appendChild(li);
      });
      els.feedbackOptionList.hidden = false;
    }

    if (els.feedbackSourceWrap || els.feedbackSource) {
      if (current.source) {
        if (els.feedbackSource) els.feedbackSource.textContent = `📚 參考來源：${current.source}`;
        if (els.feedbackSourceLinks) {
          els.feedbackSourceLinks.replaceChildren();
          const links = resolveSourceLinks(current);
          links.forEach((link) => {
            const a = document.createElement("a");
            a.className = "source-link-btn";
            a.href = link.url;
            a.target = "_blank";
            a.rel = "noopener noreferrer";
            a.textContent = link.label;
            els.feedbackSourceLinks.appendChild(a);
          });
          els.feedbackSourceLinks.hidden = links.length === 0;
        }
        if (els.feedbackSourceWrap) els.feedbackSourceWrap.hidden = false;
      } else {
        if (els.feedbackSourceWrap) els.feedbackSourceWrap.hidden = true;
      }
    }

    els.nextBtn.textContent =
      state.currentIndex + 1 < state.questions.length ? "下一題 ➡️" : "查看成績 🏆";
    els.feedbackBox.hidden = false;
  }

  function nextQuestion() {
    state.currentIndex += 1;
    if (state.currentIndex < state.questions.length) {
      renderQuestion();
    } else {
      finishRound();
    }
  }

  // 稱號依答對題數判定：8-10 金腦袋、5-7 有腦袋、0-4 膝蓋
  function getTitleByCorrectCount(correctCount) {
    if (correctCount >= 8) return "👑 金腦袋";
    if (correctCount >= 5) return "🧠 有腦袋";
    return "🦵 膝蓋";
  }

  // 每位玩家僅保留最高分的一筆紀錄，依分數由高到低取前 10 名
  function dedupeLeaderboard(entries) {
    const byPlayer = new Map();
    for (const item of entries) {
      if (!item || typeof item !== "object") continue;
      const name = String(item.name || "玩家").trim() || "玩家";
      const score = Number(item.score) || 0;
      const userId = item.userId ? String(item.userId) : "";
      const normalized = {
        name,
        score,
        category: item.category || "綜合",
        difficulty: item.difficulty || "普通"
      };
      if (userId) normalized.userId = userId;
      const key = userId ? `uid:${userId}` : `name:${name}`;
      const prev = byPlayer.get(key);
      if (!prev || normalized.score > prev.score) {
        byPlayer.set(key, normalized);
      }
    }
    return Array.from(byPlayer.values())
      .sort((a, b) => b.score - a.score)
      .slice(0, MAX_LEADERBOARD);
  }

  function readLeaderboard() {
    try {
      const raw = localStorage.getItem(LEADERBOARD_KEY);
      const parsed = JSON.parse(raw || "[]");
      return Array.isArray(parsed) ? dedupeLeaderboard(parsed) : [];
    } catch (err) {
      return [];
    }
  }

  function renameLocalLeaderboardUser(userId, newName) {
    if (!userId || !newName) return;
    const list = readLeaderboard();
    let changed = false;
    list.forEach((item) => {
      if (item.userId === userId && item.name !== newName) {
        item.name = newName;
        changed = true;
      }
    });
    if (!changed) return;
    const top10 = dedupeLeaderboard(list);
    try {
      localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(top10));
    } catch (err) {}
  }

  function saveLeaderboardEntry(entry) {
    const list = readLeaderboard();
    list.push(entry);
    const top10 = dedupeLeaderboard(list);
    try {
      localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(top10));
    } catch (err) {}
    return top10;
  }

  function renderLeaderboard(listEl, emptyEl, entries, highlightName, highlightUserId, tagLabel) {
    if (!listEl) return;
    listEl.replaceChildren();
    if (emptyEl) emptyEl.hidden = entries.length > 0;

    entries.forEach((entry, idx) => {
      const isCurrent = highlightUserId
        ? entry.user_id === highlightUserId
        : Boolean(highlightName && entry.name === highlightName);
      const li = document.createElement("li");
      li.className = isCurrent ? "leaderboard-item is-current" : "leaderboard-item";

      const rank = document.createElement("span");
      rank.className = "leaderboard-rank";
      rank.textContent = `#${idx + 1}`;

      const info = document.createElement("div");
      info.className = "leaderboard-info";

      const name = document.createElement("span");
      name.className = "leaderboard-name";
      name.textContent = entry.name;
      if (isCurrent) {
        const badge = document.createElement("span");
        badge.className = "current-tag";
        badge.textContent = tagLabel || "本局";
        name.appendChild(badge);
      }

      const meta = document.createElement("span");
      meta.className = "leaderboard-meta";
      meta.textContent = `${entry.category}・${entry.difficulty}`;

      info.append(name, meta);

      const score = document.createElement("span");
      score.className = "leaderboard-score";
      score.textContent = `${entry.score} 分`;

      li.append(rank, info, score);
      listEl.appendChild(li);
    });
  }

  function renderBoardView(opts) {
    const {
      mode,
      tabCloud,
      tabS1,
      tabLocal,
      titleEl,
      noteEl,
      listEl,
      emptyEl,
      highlightLocalName,
      session
    } = opts;
    if (tabCloud && tabCloud.classList) tabCloud.classList.toggle("is-active", mode === "cloud");
    if (tabS1 && tabS1.classList) tabS1.classList.toggle("is-active", mode === "s1");
    if (tabLocal && tabLocal.classList) tabLocal.classList.toggle("is-active", mode === "local");

    if (mode === "cloud" && canUseFetch()) {
      if (titleEl) titleEl.textContent = "🏆 賽季 2 雲端共享排行榜（前 10 名）";
      if (noteEl) {
        if (cloudLoading && cloudEntries.length === 0) {
          noteEl.textContent = "正在載入賽季 2 雲端排行榜...";
        } else if (cloudLoadError) {
          noteEl.textContent = `⚠️ ${cloudLoadError}`;
        } else if (cloudEntries.length > 0) {
          noteEl.textContent = `目前賽季 2 共 ${cloudEntries.length} 位帳號上榜（每人限 1 席次，統一 20 秒公平計分）`;
        } else {
          noteEl.textContent = "賽季 2 新榜已開跑（統一 20 秒計時、理論滿分 2,900 分），快來搶下首榜！";
        }
      }
      renderLeaderboard(
        listEl,
        emptyEl,
        cloudEntries.slice(0, MAX_LEADERBOARD),
        null,
        session ? session.user.id : "__none__",
        "你"
      );
      return;
    }

    if (mode === "s1" && canUseFetch()) {
      if (titleEl) titleEl.textContent = "🏅 賽季 1 雲端歷史榜（舊制封存，前 10 名）";
      if (noteEl) {
        if (season1Loading && season1Entries.length === 0) {
          noteEl.textContent = "正在載入賽季 1 歷史封存榜...";
        } else if (season1LoadError) {
          noteEl.textContent = `⚠️ 暫時無法讀取賽季 1 歷史榜（${season1LoadError}）`;
        } else if (season1Entries.length > 0) {
          noteEl.textContent = `賽季 1 歷史封存共 ${season1Entries.length} 筆紀錄（舊 20/15/10 秒制，最高 3,400 分；僅供回顧，新挑戰請看賽季 2）`;
        } else {
          noteEl.textContent = "賽季 1 尚無歷史紀錄。";
        }
      }
      renderLeaderboard(
        listEl,
        emptyEl,
        season1Entries.slice(0, MAX_LEADERBOARD),
        null,
        session ? session.user.id : "__none__",
        "你"
      );
      return;
    }

    if (titleEl) {
      titleEl.textContent = canUseFetch()
        ? "🏆 本機試玩排行榜（前 10 名，僅此裝置）"
        : "🏆 排行榜前 10 名";
    }
    if (noteEl) {
      noteEl.textContent = canUseFetch() ? "僅記錄目前瀏覽器的試玩與挑戰分數，不會上傳雲端。" : "";
    }
    renderLeaderboard(listEl, emptyEl, readLeaderboard(), highlightLocalName, null, "本局");
  }

  function renderAllLeaderboards() {
    const session = readAuthSession();
    const useCloudHome = (homeBoardMode === "cloud" || homeBoardMode === "s1") && canUseFetch();
    if (els.refreshCloudBtn) els.refreshCloudBtn.hidden = !useCloudHome;
    if (els.clearLeaderboardBtn) els.clearLeaderboardBtn.hidden = homeBoardMode !== "local" && canUseFetch();

    renderBoardView({
      mode: homeBoardMode,
      tabCloud: els.homeTabCloud,
      tabS1: els.homeTabS1,
      tabLocal: els.homeTabLocal,
      titleEl: els.homeLeaderboardTitle,
      noteEl: els.homeLeaderboardNote,
      listEl: els.homeLeaderboardList,
      emptyEl: els.homeLeaderboardEmpty,
      highlightLocalName: null,
      session
    });

    if (els.myCloudRankBar) {
      if (homeBoardMode === "cloud" && canUseFetch() && session && !cloudLoading && !cloudLoadError) {
        const myIndex = cloudEntries.findIndex((item) => item.user_id === session.user.id);
        if (myIndex >= 0) {
          els.myCloudRankBar.textContent = `🎯 我的目前排名：第 ${myIndex + 1} 名（${cloudEntries[myIndex].score} 分）`;
        } else {
          els.myCloudRankBar.textContent = "🎯 尚未進入賽季 2 雲端榜，完成一局挑戰即可上榜！";
        }
        els.myCloudRankBar.hidden = false;
      } else {
        els.myCloudRankBar.hidden = true;
      }
    }

    if (els.resultLeaderboardList) {
      renderBoardView({
        mode: resultBoardMode,
        tabCloud: els.resultTabCloud,
        tabS1: els.resultTabS1,
        tabLocal: els.resultTabLocal,
        titleEl: els.resultLeaderboardTitle,
        noteEl: els.resultLeaderboardNote,
        listEl: els.resultLeaderboardList,
        emptyEl: null,
        highlightLocalName: state.playerName,
        session
      });
    }
  }

  function computeVirtualCloudRank(score, entries) {
    return entries.filter((item) => item.score > score).length + 1;
  }

  function updateCloudComparisonUI(roundEntry, uploadResult, uploadError) {
    if (!els.cloudCompareBox || !els.cloudCompareText) return;
    if (!canUseFetch()) {
      els.cloudCompareBox.hidden = true;
      return;
    }
    els.cloudCompareBox.hidden = false;
    const session = readAuthSession();

    if (session) {
      if (els.cloudCompareBox.classList) els.cloudCompareBox.classList.remove("is-trial");
      if (els.resultAuthCta) els.resultAuthCta.hidden = true;
      if (els.resultAuthForm) els.resultAuthForm.hidden = true;

      if (uploadError) {
        els.cloudCompareText.textContent = `⚠️ 本局得分 ${roundEntry.score} 分（已存本機），但雲端上傳失敗：${uploadError}`;
        return;
      }
      if (cloudLoadError) {
        els.cloudCompareText.textContent = `⚠️ 已登入帳號，暫時無法讀取雲端榜（${cloudLoadError}）。`;
        return;
      }
      const myIdx = cloudEntries.findIndex((item) => item.user_id === session.user.id);
      if (myIdx >= 0) {
        const myRow = cloudEntries[myIdx];
        if (myRow.score > roundEntry.score) {
          els.cloudCompareText.textContent = `☁️ 本局 ${roundEntry.score} 分；你的雲端最高紀錄維持 ${myRow.score} 分（全班第 ${myIdx + 1} / ${cloudEntries.length} 名）。`;
        } else {
          els.cloudCompareText.textContent = `🎉 已同步至全班雲端榜！你以 ${myRow.score} 分暫居第 ${myIdx + 1} / ${cloudEntries.length} 名（1 帳號只留最高分）。`;
        }
      } else if (uploadResult && uploadResult.uploaded) {
        els.cloudCompareText.textContent = `🎉 本局 ${roundEntry.score} 分已登錄雲端共享排行榜！`;
      } else {
        els.cloudCompareText.textContent = "☁️ 正在將本局成績同步至全班雲端榜...";
      }
      return;
    }

    if (els.cloudCompareBox.classList) els.cloudCompareBox.classList.add("is-trial");
    if (els.resultAuthCta) els.resultAuthCta.hidden = false;

    if (cloudLoading && cloudEntries.length === 0) {
      els.cloudCompareText.textContent = `📊 你本局獲得 ${roundEntry.score} 分，正在比對全班雲端排行榜...`;
      return;
    }
    if (cloudLoadError) {
      els.cloudCompareText.textContent = `📊 你本局獲得 ${roundEntry.score} 分（僅存本機、未上雲端榜）；目前無法連線雲端榜：${cloudLoadError}`;
      return;
    }
    if (cloudEntries.length === 0) {
      els.cloudCompareText.textContent = `📊 你本局獲得 ${roundEntry.score} 分（試玩未上雲端榜）；雲端榜目前還沒有人上榜，登入即可搶下第 1 名！`;
      return;
    }

    const virtualRank = computeVirtualCloudRank(roundEntry.score, cloudEntries);
    const top = cloudEntries[0];
    if (virtualRank === 1) {
      els.cloudCompareText.textContent = `📊 雲端排行榜比對（試玩未上榜）：你這局 ${roundEntry.score} 分超越現任第 1 名「${top.name}」（${top.score} 分），若登入可排第 1 名！`;
    } else if (virtualRank <= MAX_LEADERBOARD) {
      const gapTop = top.score - roundEntry.score;
      els.cloudCompareText.textContent = `📊 雲端排行榜比對（試玩未上榜）：你這局 ${roundEntry.score} 分可排第 ${virtualRank} / ${cloudEntries.length + 1} 名，距離第 1 名還差 ${gapTop} 分！`;
    } else {
      const tenthScore = cloudEntries[MAX_LEADERBOARD - 1].score;
      const gapTop10 = Math.max(1, tenthScore - roundEntry.score + 1);
      els.cloudCompareText.textContent = `📊 雲端排行榜比對（試玩未上榜）：你這局 ${roundEntry.score} 分約在全班第 ${virtualRank} / ${cloudEntries.length + 1} 名，距離前 10 名（${tenthScore} 分）還差 ${gapTop10} 分。`;
    }
  }

  async function syncResultWithCloud(roundEntry) {
    if (!canUseFetch()) return;
    const session = await ensureValidSession();
    if (session) {
      try {
        const res = await uploadScoreToCloud(roundEntry);
        updateCloudComparisonUI(roundEntry, res, "");
      } catch (err) {
        updateCloudComparisonUI(roundEntry, null, err && err.message ? err.message : "同步失敗");
      }
      return;
    }
    updateCloudComparisonUI(roundEntry, null, "");
    await fetchCloudLeaderboard();
    updateCloudComparisonUI(roundEntry, null, "");
  }

  function finishRound() {
    stopTimer();
    const total = state.questions.length;
    const accuracy = Math.round((state.correctCount / total) * 100);
    const title = getTitleByCorrectCount(state.correctCount);

    els.resultPlayer.textContent = state.playerName;
    els.resultTitleBadge.textContent = title;
    els.resultScore.textContent = state.score;
    els.resultCorrect.textContent = `${state.correctCount} / ${total}`;
    els.resultAccuracy.textContent = `${accuracy}%`;
    els.resultMaxStreak.textContent = `${state.maxStreak} 題`;

    const activeSession = readAuthSession();
    const roundEntry = {
      name: state.playerName,
      score: state.score,
      category: state.category,
      difficulty: state.difficulty
    };
    if (activeSession) {
      roundEntry.userId = activeSession.user.id;
    }
    lastCloudRoundEntry = roundEntry;

    if (!state.savedThisRound) {
      state.savedThisRound = true;
      saveLeaderboardEntry(roundEntry);
    }

    renderAllLeaderboards();
    showScreen("result");
    sendPresenceHeartbeat("result", `查看成績：${state.score} 分（${state.category}）`);
    if (canUseFetch()) {
      updateCloudComparisonUI(roundEntry, null, "");
      syncResultWithCloud(roundEntry);
    } else if (els.cloudCompareBox) {
      els.cloudCompareBox.hidden = true;
    }
  }

  function clearLeaderboard() {
    if (!window.confirm("確定要清除本機的所有排行榜紀錄嗎？（不會影響雲端排行榜）")) return;
    guestSeqFallback = 0;
    setSessionGuest("");
    try {
      localStorage.removeItem(LEADERBOARD_KEY);
      localStorage.removeItem(GUEST_SEQ_KEY);
    } catch (err) {}
    renderAllLeaderboards();
    updateGuestPreview();
  }

  // 「再玩一次」：回到首頁重新開始，分數和連勝歸零；switchPlayer=true 時才切換下一個訪客編號
  function playAgain(switchPlayer) {
    stopTimer();
    const selectedCategory = state.category;
    const selectedCategories = Array.isArray(state.categories) ? state.categories.slice() : null;
    const selectedDifficulty = state.difficulty;
    state = createInitialState();
    state.category = selectedCategory;
    if (selectedCategories) state.categories = selectedCategories;
    state.difficulty = selectedDifficulty;
    state.timeLimit = DIFFICULTY_SECONDS[selectedDifficulty] || DIFFICULTY_SECONDS["普通"];
    pendingCloudUpload = false;

    if (switchPlayer && !readAuthSession()) {
      els.playerName.value = "";
      allocateNewGuestName();
    }

    els.currentScore.textContent = "0";
    els.currentStreak.textContent = "0 🔥";
    els.resultScore.textContent = "0";
    els.resultCorrect.textContent = `0 / ${QUESTIONS_PER_ROUND}`;
    els.resultAccuracy.textContent = "0%";
    els.resultMaxStreak.textContent = "0 題";
    if (els.resultAuthForm) els.resultAuthForm.hidden = true;
    hasUserEditedPlayerName = false;
    prefillLoggedInPlayerName(true);
    renderAllLeaderboards();
    updateAuthUI();
    updateGuestPreview();
    updateSeenProgress();
    showScreen("home");
    if (canUseFetch()) {
      fetchCloudLeaderboard({ silent: true });
    }
  }

  function bindAuthForm(cfg) {
    if (!cfg.form) return;
    async function handleAuth(isSignup) {
      const email = cfg.emailInput.value.trim();
      const password = cfg.passwordInput.value;
      if (!email || !password) {
        showAuthFeedback(cfg.msgEl, "請輸入 Email 與至少 6 碼密碼。", true);
        return;
      }
      if (password.length < 6) {
        showAuthFeedback(cfg.msgEl, "密碼長度至少需要 6 個字元。", true);
        return;
      }
      showAuthFeedback(cfg.msgEl, isSignup ? "正在建立帳號..." : "正在登入驗證...", false);
      try {
        let session = null;
        if (isSignup) {
          const res = await signUpWithEmail(email, password);
          if (res.needsEmailConfirm) {
            showAuthFeedback(
              cfg.msgEl,
              "註冊成功！請到信箱點擊確認信完成驗證，再按「登入帳號」。",
              false
            );
            return;
          }
          session = res.session;
        } else {
          session = await signInWithEmail(email, password);
        }
        if (session) {
          cfg.passwordInput.value = "";
          showAuthFeedback(cfg.msgEl, "", false);
          cfg.form.hidden = true;
          updateAuthUI();
          updateGuestPreview();
          if (cfg.uploadOnSuccess && lastCloudRoundEntry) {
            pendingCloudUpload = false;
            try {
              const res = await uploadScoreToCloud(lastCloudRoundEntry);
              updateCloudComparisonUI(lastCloudRoundEntry, res, "");
            } catch (err) {
              updateCloudComparisonUI(
                lastCloudRoundEntry,
                null,
                err && err.message ? err.message : "同步失敗"
              );
            }
          } else {
            const typedBeforeLogin = els.playerName ? els.playerName.value.trim() : "";
            if (hasUserEditedPlayerName && typedBeforeLogin && !/^玩家\s*\d+$/.test(typedBeforeLogin)) {
              await syncCloudPlayerName(typedBeforeLogin, { silent: false });
            } else {
              await fetchCloudLeaderboard();
              prefillLoggedInPlayerName(true);
              updateAuthUI();
              updateGuestPreview();
            }
          }
        }
      } catch (err) {
        showAuthFeedback(cfg.msgEl, translateAuthError(err && err.message), true);
      }
    }

    cfg.form.addEventListener("submit", (e) => {
      e.preventDefault();
      handleAuth(false);
    });
    if (cfg.signupBtn) {
      cfg.signupBtn.addEventListener("click", () => handleAuth(true));
    }
    if (cfg.forgotBtn) {
      cfg.forgotBtn.addEventListener("click", () => {
        requestPasswordReset(cfg.emailInput ? cfg.emailInput.value : "", cfg.msgEl);
      });
    }
    if (cfg.cancelBtn) {
      cfg.cancelBtn.addEventListener("click", () => {
        cfg.form.hidden = true;
        showAuthFeedback(cfg.msgEl, "", false);
      });
    }
  }

  bindAuthForm({
    form: els.cloudAuthForm,
    emailInput: els.authEmail,
    passwordInput: els.authPassword,
    signupBtn: els.authSignupBtn,
    forgotBtn: els.authForgotBtn,
    cancelBtn: els.authCancelBtn,
    msgEl: els.authMessage,
    uploadOnSuccess: false
  });

  bindAuthForm({
    form: els.resultAuthForm,
    emailInput: els.resultAuthEmail,
    passwordInput: els.resultAuthPassword,
    signupBtn: els.resultAuthSignupBtn,
    forgotBtn: els.resultAuthForgotBtn,
    cancelBtn: els.resultAuthCancelBtn,
    msgEl: els.resultAuthMessage,
    uploadOnSuccess: true
  });

  if (els.recoveryForm) {
    els.recoveryForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const pw = els.recoveryPassword ? els.recoveryPassword.value : "";
      const confirmPw = els.recoveryPasswordConfirm ? els.recoveryPasswordConfirm.value : "";
      if (pw.length < 6) {
        showAuthFeedback(els.recoveryMessage, "新密碼長度至少需要 6 個字元。", true);
        return;
      }
      if (pw !== confirmPw) {
        showAuthFeedback(els.recoveryMessage, "兩次輸入的新密碼不一致，請重新確認。", true);
        return;
      }
      if (!recoveryAccessToken) {
        showAuthFeedback(els.recoveryMessage, "重設連結已失效，請重新申請忘記密碼信。", true);
        return;
      }
      if (els.recoverySubmitBtn) els.recoverySubmitBtn.disabled = true;
      showAuthFeedback(els.recoveryMessage, "正在更新密碼...", false);
      try {
        await supabaseRequest("/auth/v1/user", {
          method: "PUT",
          accessToken: recoveryAccessToken,
          headers: { "Content-Type": "application/json" },
          body: { password: pw }
        });
        recoveryAccessToken = "";
        if (els.recoveryPassword) els.recoveryPassword.value = "";
        if (els.recoveryPasswordConfirm) els.recoveryPasswordConfirm.value = "";
        showAuthFeedback(
          els.recoveryMessage,
          "✅ 新密碼設定成功！你現在可以直接使用新密碼登入帳號。",
          false
        );
      } catch (err) {
        showAuthFeedback(els.recoveryMessage, translateAuthError(err && err.message), true);
      } finally {
        if (els.recoverySubmitBtn) els.recoverySubmitBtn.disabled = false;
      }
    });
  }
  if (els.recoveryCancelBtn && els.passwordRecoveryBox) {
    els.recoveryCancelBtn.addEventListener("click", () => {
      recoveryAccessToken = "";
      els.passwordRecoveryBox.hidden = true;
      showAuthFeedback(els.recoveryMessage, "", false);
    });
  }

  if (els.toggleAuthBtn) {
    els.toggleAuthBtn.addEventListener("click", () => {
      els.cloudAuthForm.hidden = !els.cloudAuthForm.hidden;
      showAuthFeedback(els.authMessage, "", false);
    });
  }
  if (els.logoutBtn) {
    els.logoutBtn.addEventListener("click", logoutCloudAccount);
  }
  if (els.resultOpenAuthBtn) {
    els.resultOpenAuthBtn.addEventListener("click", () => {
      pendingCloudUpload = true;
      els.resultAuthForm.hidden = !els.resultAuthForm.hidden;
      showAuthFeedback(els.resultAuthMessage, "", false);
    });
  }

  if (els.homeTabCloud) {
    els.homeTabCloud.addEventListener("click", () => {
      homeBoardMode = "cloud";
      renderAllLeaderboards();
      fetchCloudLeaderboard();
    });
  }
  if (els.homeTabS1) {
    els.homeTabS1.addEventListener("click", () => {
      homeBoardMode = "s1";
      renderAllLeaderboards();
      fetchSeason1Leaderboard();
    });
  }
  if (els.homeTabLocal) {
    els.homeTabLocal.addEventListener("click", () => {
      homeBoardMode = "local";
      renderAllLeaderboards();
    });
  }
  if (els.resultTabCloud) {
    els.resultTabCloud.addEventListener("click", () => {
      resultBoardMode = "cloud";
      renderAllLeaderboards();
      fetchCloudLeaderboard();
    });
  }
  if (els.resultTabS1) {
    els.resultTabS1.addEventListener("click", () => {
      resultBoardMode = "s1";
      renderAllLeaderboards();
      fetchSeason1Leaderboard();
    });
  }
  if (els.resultTabLocal) {
    els.resultTabLocal.addEventListener("click", () => {
      resultBoardMode = "local";
      renderAllLeaderboards();
    });
  }
  if (els.refreshCloudBtn) {
    els.refreshCloudBtn.addEventListener("click", () => {
      if (homeBoardMode === "s1") {
        fetchSeason1Leaderboard();
      } else {
        fetchCloudLeaderboard();
      }
    });
  }
  if (els.syncCloudNameBtn) {
    els.syncCloudNameBtn.addEventListener("click", () => {
      syncCloudPlayerName(els.playerName ? els.playerName.value : "", { silent: false });
    });
  }

  function hasSeenLatestChangelog() {
    try {
      return localStorage.getItem(SEEN_CHANGELOG_VERSION_KEY) === APP_VERSION;
    } catch (err) {
      return false;
    }
  }

  function markChangelogSeen() {
    try {
      localStorage.setItem(SEEN_CHANGELOG_VERSION_KEY, APP_VERSION);
    } catch (err) {}
    if (els.changelogNewBadge) els.changelogNewBadge.hidden = true;
  }

  let showingAllChangelog = false;

  function renderChangelog() {
    if (!els.changelogList || CHANGELOG_ENTRIES.length === 0) return;
    if (els.changelogPanel) els.changelogPanel.hidden = true;
    const latest = CHANGELOG_ENTRIES[0];
    if (els.changelogLatestText) {
      els.changelogLatestText.textContent = `🆕 ${latest.date} 更新：${latest.title}`;
    }
    if (els.changelogNewBadge) {
      els.changelogNewBadge.hidden = hasSeenLatestChangelog();
    }
    els.changelogList.replaceChildren();
    CHANGELOG_ENTRIES.forEach((entry, idx) => {
      const li = document.createElement("li");
      li.className = idx >= 3 ? "changelog-item is-older-hidden" : "changelog-item";

      const head = document.createElement("div");
      head.className = "changelog-item-head";

      const dateSpan = document.createElement("span");
      dateSpan.className = "changelog-date";
      dateSpan.textContent = entry.date;

      const titleSpan = document.createElement("span");
      titleSpan.className = "changelog-item-title";
      titleSpan.textContent = entry.title;

      head.append(dateSpan, titleSpan);

      const subList = document.createElement("ul");
      subList.className = "changelog-sublist";
      entry.items.forEach((text) => {
        const sub = document.createElement("li");
        sub.textContent = text;
        subList.appendChild(sub);
      });

      li.append(head, subList);
      els.changelogList.appendChild(li);
    });
    if (els.changelogShowAllBtn) {
      const hasMore = CHANGELOG_ENTRIES.length > 3;
      els.changelogShowAllBtn.hidden = !hasMore;
      els.changelogShowAllBtn.textContent = showingAllChangelog
        ? "只看最新 3 筆"
        : `顯示全部 ${CHANGELOG_ENTRIES.length} 筆紀錄`;
    }
  }

  function closeChangelogModal() {
    if (!els.changelogPanel || els.changelogPanel.hidden) return;
    els.changelogPanel.hidden = true;
    if (els.changelogToggleBtn && els.changelogToggleBtn.setAttribute) {
      els.changelogToggleBtn.setAttribute("aria-expanded", "false");
    }
    if (els.changelogArrow) els.changelogArrow.textContent = "展開 ▾";
  }

  function closeSuggestionModal() {
    if (!els.suggestionPanel || els.suggestionPanel.hidden) return;
    els.suggestionPanel.hidden = true;
    if (els.suggestionToggleBtn && els.suggestionToggleBtn.setAttribute) {
      els.suggestionToggleBtn.setAttribute("aria-expanded", "false");
    }
    if (els.suggestionArrow) els.suggestionArrow.textContent = "填寫 ▾";
  }

  function toggleChangelog() {
    if (!els.changelogPanel || !els.changelogToggleBtn) return;
    const opening = els.changelogPanel.hidden;
    if (opening) closeSuggestionModal();
    els.changelogPanel.hidden = !opening;
    if (els.changelogToggleBtn.setAttribute) {
      els.changelogToggleBtn.setAttribute("aria-expanded", opening ? "true" : "false");
    }
    if (els.changelogArrow) {
      els.changelogArrow.textContent = opening ? "收起 ▴" : "展開 ▾";
    }
    if (opening) {
      markChangelogSeen();
    }
  }

  if (els.changelogToggleBtn) {
    els.changelogToggleBtn.addEventListener("click", toggleChangelog);
  }
  if (els.changelogCloseBtn) {
    els.changelogCloseBtn.addEventListener("click", closeChangelogModal);
  }
  if (els.changelogPanel) {
    els.changelogPanel.addEventListener("click", (e) => {
      if (e && e.target === els.changelogPanel) closeChangelogModal();
    });
  }
  if (els.changelogShowAllBtn && els.changelogList) {
    els.changelogShowAllBtn.addEventListener("click", () => {
      showingAllChangelog = !showingAllChangelog;
      if (els.changelogList.classList) {
        els.changelogList.classList.toggle("show-all", showingAllChangelog);
      }
      els.changelogShowAllBtn.textContent = showingAllChangelog
        ? "只看最新 3 筆"
        : `顯示全部 ${CHANGELOG_ENTRIES.length} 筆紀錄`;
    });
  }

  function switchHomePane(pane) {
    const showBoard = pane === "board";
    if (els.homeModePlayBtn && els.homeModePlayBtn.classList) {
      els.homeModePlayBtn.classList.toggle("is-active", !showBoard);
    }
    if (els.homeModeBoardBtn && els.homeModeBoardBtn.classList) {
      els.homeModeBoardBtn.classList.toggle("is-active", showBoard);
    }
    if (els.homeSetupPane && els.homeSetupPane.classList) {
      els.homeSetupPane.classList.toggle("is-active", !showBoard);
    }
    if (els.homeBoardPane && els.homeBoardPane.classList) {
      els.homeBoardPane.classList.toggle("is-active", showBoard);
    }
  }

  if (els.homeModePlayBtn) {
    els.homeModePlayBtn.addEventListener("click", () => switchHomePane("play"));
  }
  if (els.homeModeBoardBtn) {
    els.homeModeBoardBtn.addEventListener("click", () => {
      switchHomePane("board");
      if (canUseFetch() && homeBoardMode === "cloud" && !cloudLoading) {
        fetchCloudLeaderboard({ silent: true });
      }
    });
  }
  if (els.rulesToggleBtn && els.rulesPanel) {
    els.rulesToggleBtn.addEventListener("click", () => {
      const opening = els.rulesPanel.hidden;
      els.rulesPanel.hidden = !opening;
      if (els.rulesToggleBtn.setAttribute) {
        els.rulesToggleBtn.setAttribute("aria-expanded", opening ? "true" : "false");
      }
      if (els.rulesArrow) {
        els.rulesArrow.textContent = opening ? "收起 ▴" : "查看 ▾";
      }
    });
  }

  function applyCategoryPreviewStyle(styleName) {
    const useDropdown = styleName === "dropdown";
    if (typeof document !== "undefined" && document.body && document.body.classList) {
      document.body.classList.toggle("cat-ui-pills", !useDropdown);
      document.body.classList.toggle("cat-ui-dropdown", useDropdown);
    }
    if (els.previewBtn1 && els.previewBtn1.classList) {
      els.previewBtn1.classList.toggle("is-active", !useDropdown);
    }
    if (els.previewBtn2 && els.previewBtn2.classList) {
      els.previewBtn2.classList.toggle("is-active", useDropdown);
    }
    if (els.previewStyleDesc) {
      els.previewStyleDesc.textContent = useDropdown
        ? "樣式 2：下拉展開勾選清單"
        : "樣式 1：小藥丸直接點選";
    }
    try {
      localStorage.setItem("quiz_king_cat_preview_v1", useDropdown ? "dropdown" : "pills");
    } catch (err) {}
  }

  if (els.previewBtn1) {
    els.previewBtn1.addEventListener("click", () => applyCategoryPreviewStyle("pills"));
  }
  if (els.previewBtn2) {
    els.previewBtn2.addEventListener("click", () => applyCategoryPreviewStyle("dropdown"));
  }
  if (els.catAllBtn) els.catAllBtn.addEventListener("click", setCategoryAllMode);
  if (els.catDdAllBtn) els.catDdAllBtn.addEventListener("click", setCategoryAllMode);
  if (els.catSelectAllBtn) els.catSelectAllBtn.addEventListener("click", selectAllCategoriesExplicit);
  if (els.catDdSelectAllBtn) els.catDdSelectAllBtn.addEventListener("click", selectAllCategoriesExplicit);
  if (els.catClearBtn) els.catClearBtn.addEventListener("click", clearSelectedCategories);
  if (els.catDdClearBtn) els.catDdClearBtn.addEventListener("click", clearSelectedCategories);
  if (els.catDropdownBtn && els.catDropdownPanel) {
    els.catDropdownBtn.addEventListener("click", () => {
      const opening = els.catDropdownPanel.hidden;
      els.catDropdownPanel.hidden = !opening;
      if (els.catDropdownBtn.setAttribute) {
        els.catDropdownBtn.setAttribute("aria-expanded", opening ? "true" : "false");
      }
      if (els.catDropdownArrow) {
        els.catDropdownArrow.textContent = opening ? "收起 ▴" : "展開勾選 ▾";
      }
    });
  }
  try {
    const savedCatPreview = localStorage.getItem("quiz_king_cat_preview_v1");
    if (savedCatPreview === "dropdown" || savedCatPreview === "pills") {
      applyCategoryPreviewStyle(savedCatPreview);
    }
  } catch (err) {}

  let feedbackHistoryFallback = [];
  let lastFeedbackSubmitAt = 0;

  function readFeedbackHistory() {
    try {
      const raw = localStorage.getItem(FEEDBACK_STORAGE_KEY);
      const parsed = JSON.parse(raw || "[]");
      if (Array.isArray(parsed)) {
        feedbackHistoryFallback = parsed;
        return parsed;
      }
    } catch (err) {}
    return feedbackHistoryFallback;
  }

  function saveFeedbackHistoryItem(item) {
    const list = readFeedbackHistory().slice(0, 4);
    list.unshift(item);
    feedbackHistoryFallback = list;
    try {
      localStorage.setItem(FEEDBACK_STORAGE_KEY, JSON.stringify(list));
    } catch (err) {}
    renderFeedbackHistory();
  }

  function renderFeedbackHistory() {
    if (!els.suggestionHistory || !els.suggestionHistoryList) return;
    const list = readFeedbackHistory();
    els.suggestionHistory.hidden = list.length === 0;
    els.suggestionHistoryList.replaceChildren();
    list.forEach((item) => {
      const li = document.createElement("li");
      li.className = "suggestion-history-item";

      const meta = document.createElement("div");
      meta.className = "suggestion-history-meta";

      const left = document.createElement("span");
      left.textContent = `${item.type}・${item.author}`;

      const right = document.createElement("span");
      right.textContent = item.synced ? "☁️ 已送出" : "💾 本機暫存";

      meta.append(left, right);

      const body = document.createElement("div");
      body.textContent = item.questionRef ? `[${item.questionRef}] ${item.content}` : item.content;

      li.append(meta, body);
      els.suggestionHistoryList.appendChild(li);
    });
  }

  function updateSuggestionCharCount() {
    if (!els.suggestionCount || !els.suggestionContent) return;
    const len = els.suggestionContent.value.length;
    els.suggestionCount.textContent = `${len} / 500 字`;
  }

  function prefillFeedbackAuthor() {
    if (!els.suggestionAuthor || els.suggestionAuthor.value.trim()) return;
    const session = readAuthSession();
    if (session) {
      els.suggestionAuthor.value = getResolvedAccountName(session);
    } else if (els.playerName && els.playerName.value.trim()) {
      els.suggestionAuthor.value = els.playerName.value.trim().slice(0, 20);
    }
  }

  function toggleSuggestionBox() {
    if (!els.suggestionPanel || !els.suggestionToggleBtn) return;
    const opening = els.suggestionPanel.hidden;
    if (opening) closeChangelogModal();
    els.suggestionPanel.hidden = !opening;
    if (els.suggestionToggleBtn.setAttribute) {
      els.suggestionToggleBtn.setAttribute("aria-expanded", opening ? "true" : "false");
    }
    if (els.suggestionArrow) {
      els.suggestionArrow.textContent = opening ? "收起 ▴" : "填寫 ▾";
    }
    if (opening) {
      prefillFeedbackAuthor();
      renderFeedbackHistory();
      updateSuggestionCharCount();
    }
  }

  if (els.suggestionCloseBtn) {
    els.suggestionCloseBtn.addEventListener("click", closeSuggestionModal);
  }
  if (els.suggestionPanel) {
    els.suggestionPanel.addEventListener("click", (e) => {
      if (e && e.target === els.suggestionPanel) closeSuggestionModal();
    });
  }
  if (typeof document !== "undefined" && typeof document.addEventListener === "function") {
    document.addEventListener("keydown", (e) => {
      if (e && e.key === "Escape") {
        closeChangelogModal();
        closeSuggestionModal();
      }
    });
  }

  async function submitFeedbackEntry(opts) {
    const content = String(opts.content || "").trim();
    const type = String(opts.type || "許願新題目").trim();
    const questionRef = String(opts.questionRef || "").trim().slice(0, 200);
    const statusEl = opts.statusEl;
    const submitBtn = opts.submitBtn;

    if (content.length < 2) {
      showAuthFeedback(statusEl, "請至少輸入 2 個字的意見內容。", true);
      return false;
    }

    const now = Date.now();
    if (now - lastFeedbackSubmitAt < FEEDBACK_COOLDOWN_MS) {
      showAuthFeedback(statusEl, "送出太快囉，請稍候 10 秒再送下一則。", true);
      return false;
    }

    const session = await ensureValidSession();
    const fallbackAuthor = session
      ? getResolvedAccountName(session)
      : (els.playerName && els.playerName.value.trim()) || "匿名玩家";
    const authorName = (String(opts.author || "").trim() || fallbackAuthor).slice(0, 20);

    if (submitBtn) submitBtn.disabled = true;
    showAuthFeedback(statusEl, "正在送出你的意見...", false);

    const payload = {
      user_id: session ? session.user.id : null,
      author_name: authorName,
      feedback_type: type,
      question_ref: questionRef,
      content: content.slice(0, 500),
      app_version: APP_VERSION
    };

    let cloudSaved = false;
    let tableMissing = false;
    if (canUseFetch()) {
      try {
        await supabaseRequest("/rest/v1/quiz_feedback", {
          method: "POST",
          accessToken: session ? session.access_token : undefined,
          headers: {
            "Content-Type": "application/json",
            Prefer: "return=minimal"
          },
          body: payload
        });
        cloudSaved = true;
      } catch (err) {
        const msg = String((err && err.message) || "");
        if ((err && err.status === 404) || /quiz_feedback|PGRST205|does not exist/i.test(msg)) {
          tableMissing = true;
        } else {
          if (submitBtn) submitBtn.disabled = false;
          showAuthFeedback(statusEl, `⚠️ 送出失敗：${translateAuthError(msg)}`, true);
          return false;
        }
      }
    }

    lastFeedbackSubmitAt = Date.now();
    saveFeedbackHistoryItem({
      type,
      author: authorName,
      questionRef,
      content: payload.content,
      synced: cloudSaved,
      createdAt: new Date().toISOString()
    });

    if (submitBtn) submitBtn.disabled = false;
    if (typeof opts.onSuccess === "function") opts.onSuccess();

    if (cloudSaved) {
      showAuthFeedback(statusEl, "✅ 已送出至雲端意見箱，感謝你的回饋！", false);
    } else if (tableMissing) {
      showAuthFeedback(
        statusEl,
        "💾 已先儲存於此裝置紀錄（請於 Supabase 建立 quiz_feedback 資料表以開啟雲端收集）。",
        false
      );
    } else {
      showAuthFeedback(statusEl, "💾 已保存你的意見紀錄，感謝回饋！", false);
    }
    return true;
  }

  if (els.suggestionToggleBtn) {
    els.suggestionToggleBtn.addEventListener("click", toggleSuggestionBox);
  }
  if (els.suggestionContent) {
    els.suggestionContent.addEventListener("input", updateSuggestionCharCount);
  }
  if (els.suggestionForm) {
    els.suggestionForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      await submitFeedbackEntry({
        type: els.suggestionType ? els.suggestionType.value : "許願新題目",
        author: els.suggestionAuthor ? els.suggestionAuthor.value : "",
        questionRef: els.suggestionQuestionRef ? els.suggestionQuestionRef.value : "",
        content: els.suggestionContent ? els.suggestionContent.value : "",
        statusEl: els.suggestionStatus,
        submitBtn: els.suggestionSubmitBtn,
        onSuccess: () => {
          if (els.suggestionContent) els.suggestionContent.value = "";
          if (els.suggestionQuestionRef) els.suggestionQuestionRef.value = "";
          updateSuggestionCharCount();
        }
      });
    });
  }
  if (els.reportQuestionBtn && els.quizReportForm) {
    els.reportQuestionBtn.addEventListener("click", () => {
      els.quizReportForm.hidden = !els.quizReportForm.hidden;
      showAuthFeedback(els.quizReportStatus, "", false);
    });
  }
  if (els.quizReportCancelBtn && els.quizReportForm) {
    els.quizReportCancelBtn.addEventListener("click", () => {
      els.quizReportForm.hidden = true;
      showAuthFeedback(els.quizReportStatus, "", false);
    });
  }
  if (els.quizReportForm) {
    els.quizReportForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const current = state.questions && state.questions[state.currentIndex];
      const qRef = current ? `${current.category}/${current.difficulty}: ${current.question}` : "";
      const session = readAuthSession();
      const author = session ? getResolvedAccountName(session) : state.playerName;
      await submitFeedbackEntry({
        type: "題目有誤 / 建議修正",
        author,
        questionRef: qRef,
        content: els.quizReportInput ? els.quizReportInput.value : "",
        statusEl: els.quizReportStatus,
        submitBtn: els.quizReportSubmitBtn,
        onSuccess: () => {
          if (els.quizReportInput) els.quizReportInput.value = "";
        }
      });
    });
  }

  els.startForm.addEventListener("submit", startRound);
  els.playerName.addEventListener("input", () => {
    hasUserEditedPlayerName = true;
    showAuthFeedback(els.cloudNameFeedback, "", false);
    updateGuestPreview();
  });
  els.switchGuestBtn.addEventListener("click", switchToNextGuest);
  els.nextBtn.addEventListener("click", nextQuestion);
  els.playAgainBtn.addEventListener("click", () => playAgain(false));
  els.switchPlayerResultBtn.addEventListener("click", () => playAgain(true));
  els.clearLeaderboardBtn.addEventListener("click", clearLeaderboard);

  if (typeof document !== "undefined" && typeof document.addEventListener === "function") {
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && canUseFetch()) {
        fetchCloudLeaderboard({ silent: true });
        sendPresenceHeartbeat();
      }
    });
  }

  if (canUseFetch() && typeof setInterval === "function") {
    setInterval(() => {
      const hidden = typeof document !== "undefined" && Boolean(document.hidden);
      const viewingBoard =
        (els.homeScreen && !els.homeScreen.hidden && homeBoardMode === "cloud") ||
        (els.resultScreen && !els.resultScreen.hidden && resultBoardMode === "cloud");
      if (!hidden && viewingBoard && !cloudLoading) {
        fetchCloudLeaderboard({ silent: true });
      }
    }, 30000);
    setInterval(() => {
      const hidden = typeof document !== "undefined" && Boolean(document.hidden);
      if (!hidden) {
        sendPresenceHeartbeat();
      }
    }, PRESENCE_INTERVAL_MS);
  }

  buildCategoryPickers();
  renderChangelog();
  renderFeedbackHistory();
  updateSuggestionCharCount();
  checkPasswordRecoveryHash();
  updateAuthUI();
  prefillLoggedInPlayerName(false);
  updateGuestPreview();
  updateSeenProgress();
  renderAllLeaderboards();
  if (canUseFetch()) {
    ensureValidSession().then(() => {
      updateAuthUI();
      prefillLoggedInPlayerName(false);
      updateGuestPreview();
      fetchCloudLeaderboard();
      fetchSeason1Leaderboard({ silent: true });
      sendPresenceHeartbeat("home", "首頁大廳");
    });
  }
  showScreen("home");
})();
