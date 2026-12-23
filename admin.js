(function () {
  "use strict";

  const SUPABASE_URL = "https://uwixdqmzvwghllccmnjl.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_1EFu8LrWP0aAvZQpkI7dGg_rUHXVXPx";
  const SUPABASE_AUTH_KEY = "quiz_king_supabase_auth_v1";
  const ONLINE_WINDOW_MS = 65000;
  const AUTO_REFRESH_MS = 10000;

  const els = {
    recoveryBox: document.getElementById("admin-recovery-box"),
    recoveryForm: document.getElementById("admin-recovery-form"),
    recoveryPw: document.getElementById("admin-recovery-pw"),
    recoveryPw2: document.getElementById("admin-recovery-pw2"),
    recoverySubmit: document.getElementById("admin-recovery-submit"),
    recoveryCancel: document.getElementById("admin-recovery-cancel"),
    recoveryMsg: document.getElementById("admin-recovery-msg"),
    authStatus: document.getElementById("admin-auth-status"),
    logoutBtn: document.getElementById("admin-logout-btn"),
    loginForm: document.getElementById("admin-login-form"),
    emailInput: document.getElementById("admin-email"),
    passwordInput: document.getElementById("admin-password"),
    forgotBtn: document.getElementById("admin-forgot-btn"),
    authMsg: document.getElementById("admin-auth-msg"),
    mfaSetupBox: document.getElementById("admin-mfa-setup-box"),
    mfaQrImg: document.getElementById("admin-mfa-qr"),
    mfaSecretText: document.getElementById("admin-mfa-secret"),
    mfaRefreshQrBtn: document.getElementById("admin-mfa-refresh-qr-btn"),
    mfaSetupForm: document.getElementById("admin-mfa-setup-form"),
    mfaSetupCode: document.getElementById("admin-mfa-setup-code"),
    mfaSetupBtn: document.getElementById("admin-mfa-setup-btn"),
    mfaSetupMsg: document.getElementById("admin-mfa-setup-msg"),
    mfaVerifyBox: document.getElementById("admin-mfa-verify-box"),
    mfaVerifyForm: document.getElementById("admin-mfa-verify-form"),
    mfaVerifyCode: document.getElementById("admin-mfa-verify-code"),
    mfaVerifyBtn: document.getElementById("admin-mfa-verify-btn"),
    mfaVerifyMsg: document.getElementById("admin-mfa-verify-msg"),
    authDbWarning: document.getElementById("admin-auth-db-warning"),
    dashboard: document.getElementById("admin-dashboard"),
    lastUpdated: document.getElementById("admin-last-updated"),
    autoRefreshToggle: document.getElementById("admin-autorefresh-toggle"),
    refreshBtn: document.getElementById("admin-refresh-btn"),
    dbWarning: document.getElementById("admin-db-warning"),
    kpiOnline: document.getElementById("admin-kpi-online"),
    kpiOnlineSub: document.getElementById("admin-kpi-online-sub"),
    kpi24h: document.getElementById("admin-kpi-24h"),
    kpi24hSub: document.getElementById("admin-kpi-24h-sub"),
    kpiAnswers: document.getElementById("admin-kpi-answers"),
    kpiAccuracy: document.getElementById("admin-kpi-accuracy"),
    kpiFeedback: document.getElementById("admin-kpi-feedback"),
    kpiFeedbackSub: document.getElementById("admin-kpi-feedback-sub"),
    onlineList: document.getElementById("admin-online-list"),
    answerCat: document.getElementById("admin-answer-cat"),
    answerResult: document.getElementById("admin-answer-result"),
    answersList: document.getElementById("admin-answers-list"),
    geoList: document.getElementById("admin-geo-list"),
    topicList: document.getElementById("admin-topic-list"),
    hardestList: document.getElementById("admin-hardest-list"),
    feedbackFilter: document.getElementById("admin-feedback-filter"),
    feedbackList: document.getElementById("admin-feedback-list"),
    boardSeason: document.getElementById("admin-board-season"),
    boardList: document.getElementById("admin-board-list")
  };

  let authSessionFallback = null;
  let recoveryAccessToken = "";
  let presenceRows = [];
  let answerRows = [];
  let feedbackRows = [];
  let boardRowsS2 = [];
  let boardRowsS1 = [];
  let isLoading = false;
  let adminAccessState = {
    checkedToken: "",
    checking: false,
    isAdminAccount: false,
    is2faReady: false,
    verifiedFactorId: "",
    setupFactor: null,
    sqlMissing: false
  };

  function canUseFetch() {
    return typeof fetch === "function";
  }

  function showMessage(el, msg, isError) {
    if (!el) return;
    el.textContent = msg || "";
    el.hidden = !msg;
    if (el.classList) {
      el.classList.toggle("is-error", Boolean(isError));
    }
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
    const session = {
      access_token: data.access_token,
      refresh_token: data.refresh_token || "",
      expires_at: expiresAt,
      user: {
        id: data.user.id,
        email: data.user.email || "",
        displayName:
          (data.user.user_metadata && data.user.user_metadata.display_name) ||
          data.user.displayName ||
          ""
      }
    };
    authSessionFallback = session;
    try {
      localStorage.setItem(SUPABASE_AUTH_KEY, JSON.stringify(session));
    } catch (err) {}
    return session;
  }

  function getTokenAal(token) {
    try {
      const parts = String(token || "").split(".");
      if (parts.length < 2 || typeof atob !== "function") return "";
      const b64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
      const pad = b64.length % 4 === 0 ? b64 : b64 + "=".repeat(4 - (b64.length % 4));
      const payload = JSON.parse(atob(pad));
      return String((payload && payload.aal) || "");
    } catch (err) {
      return "";
    }
  }

  function resetAdminAccessState() {
    adminAccessState = {
      checkedToken: "",
      checking: false,
      isAdminAccount: false,
      is2faReady: false,
      verifiedFactorId: "",
      setupFactor: null,
      sqlMissing: false
    };
  }

  function isAdminSession(session) {
    return Boolean(
      session &&
        session.access_token &&
        adminAccessState.checkedToken === session.access_token &&
        adminAccessState.isAdminAccount &&
        adminAccessState.is2faReady
    );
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
      const msg = (json && (json.msg || json.error_description || json.message || json.error)) || `HTTP ${resp.status}`;
      const err = new Error(msg);
      err.status = resp.status;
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
      saveAuthSession(null);
      return null;
    }
  }

  function formatLocation(row) {
    const country = String(row.country || "").trim();
    const city = String(row.city || "").trim();
    if (country && city) return `${country}・${city}`;
    if (city) return city;
    if (country) return country;
    return "未知地區";
  }

  function formatRelativeTime(iso) {
    const ts = Date.parse(iso || "");
    if (!Number.isFinite(ts)) return "--";
    const diffSec = Math.max(0, Math.round((Date.now() - ts) / 1000));
    if (diffSec < 60) return `${diffSec} 秒前`;
    const mins = Math.floor(diffSec / 60);
    if (mins < 60) return `${mins} 分鐘前`;
    const hrs = Math.floor(mins / 60);
    return `${hrs} 小時前`;
  }

  function renderEmptyRow(listEl, text) {
    if (!listEl) return;
    const li = document.createElement("li");
    li.className = "admin-row";
    li.textContent = text;
    listEl.replaceChildren(li);
  }

  function renderOnlineSection() {
    const now = Date.now();
    const online = presenceRows.filter((row) => {
      const ts = Date.parse(row.last_seen_at || "");
      return Number.isFinite(ts) && now - ts <= ONLINE_WINDOW_MS;
    });
    const loggedCount = online.filter((r) => r.is_logged_in).length;
    const guestCount = online.length - loggedCount;

    if (els.kpiOnline) els.kpiOnline.textContent = String(online.length);
    if (els.kpiOnlineSub) {
      els.kpiOnlineSub.textContent = `已登入 ${loggedCount}｜訪客 ${guestCount}`;
    }

    const since24h = presenceRows.filter((row) => {
      const ts = Date.parse(row.last_seen_at || "");
      return Number.isFinite(ts) && now - ts <= 86400000;
    });
    const geo24 = new Set(since24h.map(formatLocation));
    if (els.kpi24h) els.kpi24h.textContent = String(since24h.length);
    if (els.kpi24hSub) els.kpi24hSub.textContent = `涵蓋 ${geo24.size} 個地區`;

    if (!els.onlineList) return;
    if (online.length === 0) {
      renderEmptyRow(els.onlineList, "目前沒有正在線上的玩家（最近 65 秒無活動心跳）。");
      return;
    }

    els.onlineList.replaceChildren();
    online.forEach((row) => {
      const li = document.createElement("li");
      li.className = "admin-row";

      const head = document.createElement("div");
      head.className = "admin-row-head";

      const name = document.createElement("span");
      name.textContent = `${row.is_logged_in ? "🔐" : "👤"} ${row.player_name || "訪客"}`;

      const badge = document.createElement("span");
      badge.className = "admin-badge is-online";
      badge.textContent = `${formatLocation(row)}・${row.device || "電腦"}・${formatRelativeTime(row.last_seen_at)}`;

      head.append(name, badge);

      const meta = document.createElement("div");
      meta.className = "admin-row-meta";
      meta.textContent = `狀態：${row.status_text || row.screen || "瀏覽中"}`;

      li.append(head, meta);
      els.onlineList.appendChild(li);
    });
  }

  function renderAnswersSection() {
    const total = answerRows.length;
    const correctTotal = answerRows.filter((r) => r.is_correct).length;
    const acc = total > 0 ? Math.round((correctTotal / total) * 100) : 0;
    if (els.kpiAnswers) els.kpiAnswers.textContent = String(total);
    if (els.kpiAccuracy) {
      els.kpiAccuracy.textContent = total > 0 ? `整體答對率 ${acc}%` : "整體答對率 --%";
    }

    if (!els.answersList) return;
    const catFilter = els.answerCat ? els.answerCat.value : "全部";
    const resultFilter = els.answerResult ? els.answerResult.value : "all";

    const filtered = answerRows.filter((row) => {
      if (catFilter !== "全部" && row.category !== catFilter) return false;
      if (resultFilter === "wrong" && row.is_correct) return false;
      if (resultFilter === "correct" && !row.is_correct) return false;
      return true;
    });

    if (filtered.length === 0) {
      renderEmptyRow(els.answersList, "目前篩選條件下尚無答題動態紀錄。");
      return;
    }

    els.answersList.replaceChildren();
    filtered.slice(0, 60).forEach((row) => {
      const li = document.createElement("li");
      li.className = "admin-row";

      const head = document.createElement("div");
      head.className = "admin-row-head";

      const left = document.createElement("span");
      left.textContent = `${row.player_name || "訪客"}（${formatLocation(row)}）｜[${row.category}・${row.difficulty}]`;

      const statusBadge = document.createElement("span");
      statusBadge.className = `admin-badge ${row.is_correct ? "is-online" : "is-wrong"}`;
      statusBadge.textContent = row.is_correct
        ? `✅ 答對 (${row.elapsed_seconds}s)`
        : row.is_timeout
          ? "⏰ 超時"
          : `❌ 答錯 (${row.elapsed_seconds}s)`;

      head.append(left, statusBadge);

      const qBody = document.createElement("div");
      qBody.textContent = row.question_text || "";

      const meta = document.createElement("div");
      meta.className = "admin-row-meta";
      meta.textContent = `作答選擇：${row.chosen_option || "超時未作答"}・${formatRelativeTime(row.created_at)}`;

      li.append(head, qBody, meta);
      els.answersList.appendChild(li);
    });
  }

  function renderStatsSections() {
    const geoMap = new Map();
    const now = Date.now();
    presenceRows.forEach((row) => {
      const ts = Date.parse(row.last_seen_at || "");
      if (!Number.isFinite(ts) || now - ts > 86400000) return;
      const loc = formatLocation(row);
      geoMap.set(loc, (geoMap.get(loc) || 0) + 1);
    });
    const geoSorted = Array.from(geoMap.entries()).sort((a, b) => b[1] - a[1]);

    if (els.geoList) {
      if (geoSorted.length === 0) {
        renderEmptyRow(els.geoList, "近 24 小時尚無地區紀錄。");
      } else {
        els.geoList.replaceChildren();
        geoSorted.slice(0, 10).forEach(([loc, count]) => {
          const li = document.createElement("li");
          li.className = "admin-row";
          const head = document.createElement("div");
          head.className = "admin-row-head";
          const l = document.createElement("span");
          l.textContent = loc;
          const r = document.createElement("span");
          r.className = "admin-badge";
          r.textContent = `${count} 人次`;
          head.append(l, r);
          li.appendChild(head);
          els.geoList.appendChild(li);
        });
      }
    }

    const topicMap = new Map();
    answerRows.forEach((row) => {
      const key = `${row.category}・${row.difficulty}`;
      const stat = topicMap.get(key) || { count: 0, correct: 0 };
      stat.count += 1;
      if (row.is_correct) stat.correct += 1;
      topicMap.set(key, stat);
    });
    const topicSorted = Array.from(topicMap.entries()).sort((a, b) => b[1].count - a[1].count);

    if (els.topicList) {
      if (topicSorted.length === 0) {
        renderEmptyRow(els.topicList, "尚無題目類別統計紀錄。");
      } else {
        els.topicList.replaceChildren();
        topicSorted.slice(0, 10).forEach(([topic, stat]) => {
          const li = document.createElement("li");
          li.className = "admin-row";
          const head = document.createElement("div");
          head.className = "admin-row-head";
          const l = document.createElement("span");
          l.textContent = topic;
          const r = document.createElement("span");
          r.className = "admin-badge";
          const pct = Math.round((stat.correct / stat.count) * 100);
          r.textContent = `${stat.count} 題次（對 ${pct}%）`;
          head.append(l, r);
          li.appendChild(head);
          els.topicList.appendChild(li);
        });
      }
    }

    const qStats = new Map();
    answerRows.forEach((row) => {
      const key = row.question_text;
      if (!key) return;
      const prev = qStats.get(key) || {
        question: key,
        category: row.category,
        difficulty: row.difficulty,
        total: 0,
        wrong: 0
      };
      prev.total += 1;
      if (!row.is_correct) prev.wrong += 1;
      qStats.set(key, prev);
    });

    const hardest = Array.from(qStats.values())
      .filter((item) => item.wrong > 0)
      .sort((a, b) => {
        const rateA = a.wrong / a.total;
        const rateB = b.wrong / b.total;
        if (rateB !== rateA) return rateB - rateA;
        return b.wrong - a.wrong;
      })
      .slice(0, 15);

    if (els.hardestList) {
      if (hardest.length === 0) {
        renderEmptyRow(els.hardestList, "目前還沒有答錯紀錄可供健檢。");
      } else {
        els.hardestList.replaceChildren();
        hardest.forEach((item, idx) => {
          const li = document.createElement("li");
          li.className = "admin-row";
          const head = document.createElement("div");
          head.className = "admin-row-head";
          const left = document.createElement("span");
          left.textContent = `#${idx + 1} [${item.category}・${item.difficulty}]`;
          const badge = document.createElement("span");
          badge.className = "admin-badge is-wrong";
          const wrongPct = Math.round((item.wrong / item.total) * 100);
          badge.textContent = `錯誤率 ${wrongPct}%（${item.wrong} / ${item.total}）`;
          head.append(left, badge);

          const body = document.createElement("div");
          body.textContent = item.question;
          li.append(head, body);
          els.hardestList.appendChild(li);
        });
      }
    }
  }

  async function updateFeedbackStatus(row, nextStatus, noteText, btnEl) {
    const session = await ensureValidSession();
    if (!isAdminSession(session)) return;
    if (btnEl) btnEl.disabled = true;
    try {
      await supabaseRequest(`/rest/v1/quiz_feedback?id=eq.${encodeURIComponent(row.id)}`, {
        method: "PATCH",
        accessToken: session.access_token,
        headers: {
          "Content-Type": "application/json",
          Prefer: "return=minimal"
        },
        body: {
          status: nextStatus,
          admin_note: String(noteText || "").slice(0, 200)
        }
      });
      row.status = nextStatus;
      row.admin_note = noteText;
      renderFeedbackSection();
    } catch (err) {
      showMessage(els.dbWarning, `⚠️ 更新意見狀態失敗：${err && err.message ? err.message : "未知錯誤"}`, true);
    } finally {
      if (btnEl) btnEl.disabled = false;
    }
  }

  function renderFeedbackSection() {
    const pendingCount = feedbackRows.filter((r) => (r.status || "待處理") !== "已處理").length;
    if (els.kpiFeedback) els.kpiFeedback.textContent = String(pendingCount);
    if (els.kpiFeedbackSub) els.kpiFeedbackSub.textContent = `共 ${feedbackRows.length} 則意見`;

    if (!els.feedbackList) return;
    const filterVal = els.feedbackFilter ? els.feedbackFilter.value : "all";
    const list = feedbackRows.filter((r) => {
      const st = r.status || "待處理";
      if (filterVal === "all") return true;
      return st === filterVal;
    });

    if (list.length === 0) {
      renderEmptyRow(els.feedbackList, "目前沒有符合篩選的意見箱紀錄。");
      return;
    }

    els.feedbackList.replaceChildren();
    list.forEach((row) => {
      const status = row.status || "待處理";
      const li = document.createElement("li");
      li.className = "admin-row";

      const head = document.createElement("div");
      head.className = "admin-row-head";
      const left = document.createElement("span");
      left.textContent = `${row.feedback_type || "意見"}・${row.author_name || "匿名"}`;

      const badge = document.createElement("span");
      badge.className = `admin-badge ${status === "已處理" ? "is-online" : "is-pending"}`;
      badge.textContent = `${status}・${formatRelativeTime(row.created_at)}`;
      head.append(left, badge);

      const body = document.createElement("div");
      body.textContent = row.question_ref ? `[${row.question_ref}] ${row.content}` : row.content;

      const controls = document.createElement("div");
      controls.className = "admin-feedback-controls";

      const noteInput = document.createElement("input");
      noteInput.type = "text";
      noteInput.className = "admin-note-input";
      noteInput.maxLength = 200;
      noteInput.placeholder = "管理員處理備註（選填）";
      noteInput.value = row.admin_note || "";

      const toggleBtn = document.createElement("button");
      toggleBtn.type = "button";
      toggleBtn.className = "btn btn-secondary btn-sm";
      const nextStatus = status === "已處理" ? "待處理" : "已處理";
      toggleBtn.textContent = status === "已處理" ? "重開待處理" : "✅ 標記已處理";
      toggleBtn.addEventListener("click", () =>
        updateFeedbackStatus(row, nextStatus, noteInput.value, toggleBtn)
      );

      controls.append(noteInput, toggleBtn);
      li.append(head, body, controls);
      els.feedbackList.appendChild(li);
    });
  }

  async function deleteLeaderboardRow(season, row) {
    const table = season === "s1" ? "quiz_leaderboard" : "quiz_leaderboard_s2";
    const ok = typeof window !== "undefined" && typeof window.confirm === "function"
      ? window.confirm(`確定要移除「${row.player_name}（${row.score} 分）」的榜單紀錄嗎？`)
      : true;
    if (!ok) return;
    const session = await ensureValidSession();
    if (!isAdminSession(session)) return;
    try {
      await supabaseRequest(`/rest/v1/${table}?user_id=eq.${encodeURIComponent(row.user_id)}`, {
        method: "DELETE",
        accessToken: session.access_token
      });
      await loadAllAdminData();
    } catch (err) {
      showMessage(els.dbWarning, `⚠️ 移除失敗：${err && err.message ? err.message : "未知錯誤"}`, true);
    }
  }

  function renderBoardSection() {
    if (!els.boardList) return;
    const season = els.boardSeason ? els.boardSeason.value : "s2";
    const list = season === "s1" ? boardRowsS1 : boardRowsS2;
    if (list.length === 0) {
      renderEmptyRow(els.boardList, `賽季 ${season === "s1" ? "1" : "2"} 目前沒有紀錄。`);
      return;
    }

    els.boardList.replaceChildren();
    list.forEach((row, idx) => {
      const li = document.createElement("li");
      li.className = "admin-row";
      const head = document.createElement("div");
      head.className = "admin-row-head";

      const left = document.createElement("span");
      left.textContent = `#${idx + 1} ${row.player_name}（${row.score} 分・${row.category}/${row.difficulty}）`;

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "btn btn-ghost btn-sm";
      delBtn.textContent = "🗑️ 移除紀錄";
      delBtn.addEventListener("click", () => deleteLeaderboardRow(season, row));

      head.append(left, delBtn);
      li.appendChild(head);
      els.boardList.appendChild(li);
    });
  }

  async function safeFetchTable(path, token, missingLabels, label) {
    try {
      const rows = await supabaseRequest(path, { accessToken: token });
      return Array.isArray(rows) ? rows : [];
    } catch (err) {
      const msg = String((err && err.message) || "");
      if ((err && err.status === 404) || /PGRST205|does not exist/i.test(msg)) {
        missingLabels.push(label);
      } else {
        missingLabels.push(`${label}（${msg}）`);
      }
      return [];
    }
  }

  async function loadAllAdminData() {
    if (isLoading) return;
    const session = await ensureValidSession();
    if (!isAdminSession(session)) return;
    isLoading = true;
    const missing = [];
    try {
      const [p, a, f, s2, s1] = await Promise.all([
        safeFetchTable(
          "/rest/v1/quiz_presence?select=*&order=last_seen_at.desc&limit=200",
          session.access_token,
          missing,
          "quiz_presence"
        ),
        safeFetchTable(
          "/rest/v1/quiz_answer_events?select=*&order=created_at.desc&limit=200",
          session.access_token,
          missing,
          "quiz_answer_events"
        ),
        safeFetchTable(
          "/rest/v1/quiz_feedback?select=*&order=created_at.desc&limit=100",
          session.access_token,
          missing,
          "quiz_feedback"
        ),
        safeFetchTable(
          "/rest/v1/quiz_leaderboard_s2?select=*&order=score.desc,updated_at.asc&limit=50",
          session.access_token,
          missing,
          "quiz_leaderboard_s2"
        ),
        safeFetchTable(
          "/rest/v1/quiz_leaderboard?select=*&order=score.desc,updated_at.asc&limit=50",
          session.access_token,
          missing,
          "quiz_leaderboard"
        )
      ]);
      presenceRows = p;
      answerRows = a;
      feedbackRows = f;
      boardRowsS2 = s2;
      boardRowsS1 = s1;

      if (missing.length > 0) {
        showMessage(
          els.dbWarning,
          `⚠️ 部分資料表尚未完成 SQL 設定或無法讀取：${missing.join("、")}。請確認已在 Supabase SQL Editor 執行最新開發者後台 SQL。`,
          false
        );
      } else {
        showMessage(els.dbWarning, "", false);
      }

      renderOnlineSection();
      renderAnswersSection();
      renderStatsSections();
      renderFeedbackSection();
      renderBoardSection();

      if (els.lastUpdated) {
        const now = new Date();
        els.lastUpdated.textContent = `最後更新時間：${now.toLocaleTimeString("zh-TW", { hour12: false })}`;
      }
    } finally {
      isLoading = false;
    }
  }

  async function startTotpEnrollment(session) {
    if (!session || !session.access_token) return;
    try {
      const userData = await supabaseRequest("/auth/v1/user", {
        method: "GET",
        accessToken: session.access_token
      });
      const existing = Array.isArray(userData && userData.factors) ? userData.factors : [];
      for (const f of existing) {
        if (f && f.factor_type === "totp" && f.status !== "verified" && f.id) {
          try {
            await supabaseRequest(`/auth/v1/factors/${encodeURIComponent(f.id)}`, {
              method: "DELETE",
              accessToken: session.access_token
            });
          } catch (delErr) {}
        }
      }
      const enrolled = await supabaseRequest("/auth/v1/factors", {
        method: "POST",
        accessToken: session.access_token,
        headers: { "Content-Type": "application/json" },
        body: {
          factor_type: "totp",
          friendly_name: "Google Authenticator",
          issuer: "聰明大挑戰後台"
        }
      });
      adminAccessState.setupFactor = enrolled;
      renderMfaEnrollmentQr(enrolled);
    } catch (err) {
      showMessage(
        els.mfaSetupMsg,
        `產生 QR Code 失敗：${err && err.message ? err.message : "請稍後重試"}`,
        true
      );
    }
  }

  function renderMfaEnrollmentQr(factor) {
    const totp = (factor && factor.totp) || {};
    const qrRaw = String(totp.qr_code || "").trim();
    if (els.mfaQrImg) {
      if (qrRaw) {
        els.mfaQrImg.src = qrRaw.startsWith("data:")
          ? qrRaw
          : `data:image/svg+xml;utf8,${encodeURIComponent(qrRaw)}`;
        els.mfaQrImg.hidden = false;
      } else {
        els.mfaQrImg.hidden = true;
      }
    }
    if (els.mfaSecretText) {
      els.mfaSecretText.textContent = totp.secret || "（請掃描左側 QR Code）";
    }
  }

  async function verifyTotpCode(session, factorId, code, msgEl, submitBtn) {
    const cleanCode = String(code || "").replace(/\s+/g, "");
    if (!/^\d{6}$/.test(cleanCode)) {
      showMessage(msgEl, "請輸入 Google Authenticator 上的 6 位數數字驗證碼。", true);
      return null;
    }
    if (submitBtn) submitBtn.disabled = true;
    showMessage(msgEl, "正在驗證 6 位數動態代碼...", false);
    try {
      const challenge = await supabaseRequest(
        `/auth/v1/factors/${encodeURIComponent(factorId)}/challenge`,
        {
          method: "POST",
          accessToken: session.access_token,
          headers: { "Content-Type": "application/json" },
          body: {}
        }
      );
      const verified = await supabaseRequest(
        `/auth/v1/factors/${encodeURIComponent(factorId)}/verify`,
        {
          method: "POST",
          accessToken: session.access_token,
          headers: { "Content-Type": "application/json" },
          body: {
            challenge_id: challenge && challenge.id,
            code: cleanCode
          }
        }
      );
      const nextSession = saveAuthSession(verified);
      showMessage(msgEl, "", false);
      return nextSession;
    } catch (err) {
      showMessage(msgEl, `驗證失敗：${err && err.message ? err.message : "請確認最新 6 位數代碼"}`, true);
      return null;
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  }

  async function inspectAdminAndMfa(session, opts) {
    const force = Boolean(opts && opts.force);
    if (!session || !session.access_token || !canUseFetch()) {
      resetAdminAccessState();
      updateAdminView();
      return false;
    }
    if (!force && adminAccessState.checkedToken === session.access_token) {
      updateAdminView();
      return isAdminSession(session);
    }

    adminAccessState.checking = true;
    updateAdminView();
    try {
      let isAdmin = false;
      let sqlMissing = false;
      try {
        const res = await supabaseRequest("/rest/v1/rpc/is_quiz_admin_account", {
          method: "POST",
          accessToken: session.access_token,
          headers: { "Content-Type": "application/json" },
          body: {}
        });
        isAdmin = res === true;
      } catch (err) {
        const msg = String((err && err.message) || "");
        if ((err && err.status === 404) || /is_quiz_admin_account|PGRST202|does not exist/i.test(msg)) {
          sqlMissing = true;
        }
        isAdmin = false;
      }

      adminAccessState.checkedToken = session.access_token;
      adminAccessState.isAdminAccount = isAdmin;
      adminAccessState.sqlMissing = sqlMissing;
      adminAccessState.is2faReady = false;
      adminAccessState.verifiedFactorId = "";

      if (!isAdmin) {
        adminAccessState.setupFactor = null;
        return false;
      }

      const userData = await supabaseRequest("/auth/v1/user", {
        method: "GET",
        accessToken: session.access_token
      });
      const factors = Array.isArray(userData && userData.factors) ? userData.factors : [];
      const verifiedTotp = factors.filter((f) => f && f.factor_type === "totp" && f.status === "verified");
      const aal = getTokenAal(session.access_token);

      if (verifiedTotp.length > 0) {
        adminAccessState.verifiedFactorId = verifiedTotp[0].id;
        adminAccessState.setupFactor = null;
        adminAccessState.is2faReady = aal === "aal2";
      } else {
        adminAccessState.is2faReady = false;
        if (!adminAccessState.setupFactor) {
          await startTotpEnrollment(session);
        }
      }
      return adminAccessState.is2faReady;
    } catch (err) {
      adminAccessState.checkedToken = session.access_token;
      adminAccessState.isAdminAccount = false;
      adminAccessState.is2faReady = false;
      return false;
    } finally {
      adminAccessState.checking = false;
      updateAdminView();
    }
  }

  function updateAdminView() {
    const session = readAuthSession();
    const checked = Boolean(session && adminAccessState.checkedToken === session.access_token);
    const isAdmin = checked && adminAccessState.isAdminAccount;
    const is2faReady = isAdmin && adminAccessState.is2faReady;
    const needsSetup = isAdmin && !is2faReady && !adminAccessState.verifiedFactorId;
    const needsVerify = isAdmin && !is2faReady && Boolean(adminAccessState.verifiedFactorId);

    if (els.logoutBtn) els.logoutBtn.hidden = !session;
    if (els.loginForm) els.loginForm.hidden = Boolean(session);
    if (els.mfaSetupBox) els.mfaSetupBox.hidden = !needsSetup;
    if (els.mfaVerifyBox) els.mfaVerifyBox.hidden = !needsVerify;
    if (els.dashboard) els.dashboard.hidden = !is2faReady;
    if (els.authDbWarning) {
      if (session && checked && adminAccessState.sqlMissing) {
        els.authDbWarning.textContent =
          "⚠️ 尚未在 Supabase 執行最新「管理員 2FA 權限 SQL」（找不到 is_quiz_admin_account），請先於 Supabase SQL Editor 執行後重新整理。";
        els.authDbWarning.hidden = false;
      } else {
        els.authDbWarning.hidden = true;
      }
    }

    if (!session) {
      if (els.authStatus) {
        els.authStatus.textContent = "請使用管理員帳號登入，並完成 Google Authenticator 雙重驗證（2FA）。";
      }
      return;
    }
    if (adminAccessState.checking || !checked) {
      if (els.authStatus) {
        els.authStatus.textContent = "⏳ 正在確認管理員權限與 2FA 驗證狀態...";
      }
      return;
    }
    if (!isAdmin) {
      if (els.authStatus) {
        els.authStatus.textContent = "⚠️ 目前登入帳號無開發者權限；請登出後改用管理員帳號登入。";
      }
      return;
    }
    if (needsSetup) {
      if (els.authStatus) {
        els.authStatus.textContent = `🔐 已登入管理員（${session.user.email}），請先綁定 Google Authenticator（2FA）以啟用後台。`;
      }
      return;
    }
    if (needsVerify) {
      if (els.authStatus) {
        els.authStatus.textContent = `🔒 已通過密碼登入（${session.user.email}），請輸入 Google Authenticator 6 位數驗證碼。`;
      }
      return;
    }
    if (els.authStatus) {
      els.authStatus.textContent = `✅ 已通過管理員與 Google Authenticator 2FA 雙重驗證：${session.user.email}`;
    }
  }

  function checkRecoveryHash() {
    if (typeof window === "undefined" || !window.location || !window.location.hash) return;
    const params = new URLSearchParams(window.location.hash.replace(/^#/, ""));
    if (params.get("type") === "recovery" && params.get("access_token")) {
      recoveryAccessToken = params.get("access_token");
      if (els.recoveryBox) els.recoveryBox.hidden = false;
      try {
        if (window.history && typeof window.history.replaceState === "function") {
          window.history.replaceState(null, "", window.location.pathname + window.location.search);
        }
      } catch (err) {}
    }
  }

  if (els.loginForm) {
    els.loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = els.emailInput ? els.emailInput.value.trim() : "";
      const password = els.passwordInput ? els.passwordInput.value : "";
      if (!email || password.length < 6) {
        showMessage(els.authMsg, "請輸入有效的 Email 與至少 6 碼密碼。", true);
        return;
      }
      showMessage(els.authMsg, "正在驗證管理員帳號...", false);
      try {
        const data = await supabaseRequest("/auth/v1/token?grant_type=password", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: { email, password }
        });
        const session = saveAuthSession(data);
        if (els.passwordInput) els.passwordInput.value = "";
        showMessage(els.authMsg, "", false);
        const ready = await inspectAdminAndMfa(session, { force: true });
        if (ready) {
          await loadAllAdminData();
        }
      } catch (err) {
        showMessage(els.authMsg, `登入失敗：${err && err.message ? err.message : "請檢查帳密"}`, true);
      }
    });
  }

  if (els.mfaRefreshQrBtn) {
    els.mfaRefreshQrBtn.addEventListener("click", async () => {
      const session = await ensureValidSession();
      if (session) {
        await startTotpEnrollment(session);
      }
    });
  }

  if (els.mfaSetupForm) {
    els.mfaSetupForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const session = await ensureValidSession();
      const factor = adminAccessState.setupFactor;
      if (!session || !factor || !factor.id) {
        showMessage(els.mfaSetupMsg, "尚未取得綁定金鑰，請點「重新產生 QR Code」。", true);
        return;
      }
      const nextSession = await verifyTotpCode(
        session,
        factor.id,
        els.mfaSetupCode ? els.mfaSetupCode.value : "",
        els.mfaSetupMsg,
        els.mfaSetupBtn
      );
      if (nextSession) {
        if (els.mfaSetupCode) els.mfaSetupCode.value = "";
        adminAccessState.setupFactor = null;
        const ready = await inspectAdminAndMfa(nextSession, { force: true });
        if (ready) {
          await loadAllAdminData();
        }
      }
    });
  }

  if (els.mfaVerifyForm) {
    els.mfaVerifyForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const session = await ensureValidSession();
      const factorId = adminAccessState.verifiedFactorId;
      if (!session || !factorId) {
        showMessage(els.mfaVerifyMsg, "找不到已綁定的驗證裝置，請重新登入後再試。", true);
        return;
      }
      const nextSession = await verifyTotpCode(
        session,
        factorId,
        els.mfaVerifyCode ? els.mfaVerifyCode.value : "",
        els.mfaVerifyMsg,
        els.mfaVerifyBtn
      );
      if (nextSession) {
        if (els.mfaVerifyCode) els.mfaVerifyCode.value = "";
        const ready = await inspectAdminAndMfa(nextSession, { force: true });
        if (ready) {
          await loadAllAdminData();
        }
      }
    });
  }

  if (els.forgotBtn) {
    els.forgotBtn.addEventListener("click", async () => {
      const email = els.emailInput ? els.emailInput.value.trim() : "";
      if (!email || !email.includes("@")) {
        showMessage(els.authMsg, "請先輸入管理員 Email 再按忘記密碼。", true);
        return;
      }
      const redirectTo =
        typeof window !== "undefined" && window.location && window.location.origin && window.location.origin !== "null"
          ? `${window.location.origin}${window.location.pathname || "/admin.html"}`
          : undefined;
      try {
        await supabaseRequest("/auth/v1/recover", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: redirectTo ? { email, redirect_to: redirectTo } : { email }
        });
        showMessage(els.authMsg, `📧 已寄出重設密碼信至「${email}」。`, false);
      } catch (err) {
        showMessage(els.authMsg, `寄送失敗：${err && err.message ? err.message : "請稍後重試"}`, true);
      }
    });
  }

  if (els.recoveryForm) {
    els.recoveryForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const pw = els.recoveryPw ? els.recoveryPw.value : "";
      const pw2 = els.recoveryPw2 ? els.recoveryPw2.value : "";
      if (pw.length < 6 || pw !== pw2) {
        showMessage(els.recoveryMsg, "請輸入兩次相符且至少 6 碼的新密碼。", true);
        return;
      }
      try {
        await supabaseRequest("/auth/v1/user", {
          method: "PUT",
          accessToken: recoveryAccessToken,
          headers: { "Content-Type": "application/json" },
          body: { password: pw }
        });
        recoveryAccessToken = "";
        if (els.recoveryPw) els.recoveryPw.value = "";
        if (els.recoveryPw2) els.recoveryPw2.value = "";
        showMessage(els.recoveryMsg, "✅ 管理員密碼重設完成！請使用新密碼登入。", false);
      } catch (err) {
        showMessage(els.recoveryMsg, `重設失敗：${err && err.message ? err.message : "請重新申請連結"}`, true);
      }
    });
  }

  if (els.recoveryCancel && els.recoveryBox) {
    els.recoveryCancel.addEventListener("click", () => {
      recoveryAccessToken = "";
      els.recoveryBox.hidden = true;
    });
  }

  if (els.logoutBtn) {
    els.logoutBtn.addEventListener("click", async () => {
      const session = readAuthSession();
      saveAuthSession(null);
      resetAdminAccessState();
      if (session && session.access_token && canUseFetch()) {
        try {
          await supabaseRequest("/auth/v1/logout", {
            method: "POST",
            accessToken: session.access_token
          });
        } catch (err) {}
      }
      updateAdminView();
    });
  }

  if (els.refreshBtn) els.refreshBtn.addEventListener("click", loadAllAdminData);
  if (els.answerCat) els.answerCat.addEventListener("change", renderAnswersSection);
  if (els.answerResult) els.answerResult.addEventListener("change", renderAnswersSection);
  if (els.feedbackFilter) els.feedbackFilter.addEventListener("change", renderFeedbackSection);
  if (els.boardSeason) els.boardSeason.addEventListener("change", renderBoardSection);

  if (canUseFetch() && typeof setInterval === "function") {
    setInterval(() => {
      const auto = !els.autoRefreshToggle || els.autoRefreshToggle.checked;
      const hidden = typeof document !== "undefined" && Boolean(document.hidden);
      if (auto && !hidden && isAdminSession(readAuthSession())) {
        loadAllAdminData();
      }
    }, AUTO_REFRESH_MS);
  }

  checkRecoveryHash();
  updateAdminView();
  if (canUseFetch()) {
    ensureValidSession().then(async (session) => {
      const ready = await inspectAdminAndMfa(session, { force: true });
      if (ready) {
        loadAllAdminData();
      }
    });
  }
})();
