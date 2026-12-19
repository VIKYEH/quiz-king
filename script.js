(function () {
  "use strict";

  const QUESTIONS = Array.isArray(window.QUIZ_QUESTIONS) ? window.QUIZ_QUESTIONS : [];

  const QUESTIONS_PER_ROUND = 10;
  const DIFFICULTY_SECONDS = {
    "簡單": 20,
    "普通": 15,
    "困難": 10,
    "綜合難度": 15
  };
  const BASE_POINTS = 100;
  const SPEED_MULTIPLIER = 10;
  const STREAK_THRESHOLD = 3;
  const STREAK_BONUS = 50;
  const LEADERBOARD_KEY = "quiz_king_leaderboard_v1";
  const GUEST_SEQ_KEY = "quiz_king_guest_seq_v1";
  const SESSION_GUEST_KEY = "quiz_king_session_guest_v1";
  const SEEN_QUESTIONS_KEY = "quiz_king_seen_questions_v1";
  const LAST_ROUND_KEY = "quiz_king_last_round_v1";
  const MAX_LEADERBOARD = 10;
  const OPTION_LABELS = ["A", "B", "C", "D"];

  const els = {
    homeScreen: document.getElementById("home-screen"),
    quizScreen: document.getElementById("quiz-screen"),
    resultScreen: document.getElementById("result-screen"),
    startForm: document.getElementById("start-form"),
    playerName: document.getElementById("player-name"),
    guestPreview: document.getElementById("guest-preview"),
    switchGuestBtn: document.getElementById("switch-guest-btn"),
    categorySelect: document.getElementById("category-select"),
    difficultySelect: document.getElementById("difficulty-select"),
    seenProgress: document.getElementById("seen-progress"),
    clearLeaderboardBtn: document.getElementById("clear-leaderboard-btn"),
    homeLeaderboardList: document.getElementById("home-leaderboard-list"),
    homeLeaderboardEmpty: document.getElementById("home-leaderboard-empty"),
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
    nextBtn: document.getElementById("next-btn"),
    resultPlayer: document.getElementById("result-player"),
    resultTitleBadge: document.getElementById("result-title-badge"),
    resultScore: document.getElementById("result-score"),
    resultCorrect: document.getElementById("result-correct"),
    resultAccuracy: document.getElementById("result-accuracy"),
    resultMaxStreak: document.getElementById("result-max-streak"),
    resultLeaderboardList: document.getElementById("result-leaderboard-list"),
    playAgainBtn: document.getElementById("play-again-btn"),
    switchPlayerResultBtn: document.getElementById("switch-player-result-btn")
  };

  let state = createInitialState();
  let guestSeqFallback = 0;
  let currentGuestFallback = "";
  let seenFallback = new Set();
  let lastRoundFallback = new Set();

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
    els.seenProgress.textContent = `已挑戰進度：${seenCount} / ${QUESTIONS.length} 題（優先出未作答過的新題）`;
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
    const activeGuest = readSessionGuest();

    if (raw) {
      els.guestPreview.textContent = `將以「${raw}」身分開始（同名只保留最高分）`;
      if (els.switchGuestBtn) els.switchGuestBtn.hidden = true;
    } else if (activeGuest) {
      els.guestPreview.textContent = `未填名稱將沿用「${activeGuest}」繼續挑戰（連玩不霸榜）`;
      if (els.switchGuestBtn) els.switchGuestBtn.hidden = false;
    } else {
      els.guestPreview.textContent = `未填名稱將以「玩家 ${peekNextGuestNumber()}」身分開始`;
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
  }

  // 依類別抽 10 題，優先抽取跨局未出過的題目；選「綜合難度」時確保簡單（4）、普通（4）、困難（2）都有出到
  function pickQuestions(category, difficulty) {
    const source =
      category === "綜合"
        ? QUESTIONS
        : QUESTIONS.filter((q) => q.category === category);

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
      const taggedOptions = q.options.map((text, idx) => ({
        text,
        isCorrect: idx === q.answer
      }));
      const shuffledOptions = shuffle(taggedOptions);
      return {
        category: q.category,
        difficulty: q.difficulty,
        question: q.question,
        explanation: q.explanation,
        options: shuffledOptions.map((item) => item.text),
        answer: shuffledOptions.findIndex((item) => item.isCorrect)
      };
    });
  }

  function startRound(event) {
    if (event) event.preventDefault();
    stopTimer();

    const rawName = els.playerName.value.trim();
    const playerName = rawName || getOrAssignGuestName();
    const category = els.categorySelect.value;
    const difficulty = els.difficultySelect.value;
    const timeLimit = DIFFICULTY_SECONDS[difficulty] || DIFFICULTY_SECONDS["普通"];

    state = {
      playerName,
      category,
      difficulty,
      timeLimit,
      questions: pickQuestions(category, difficulty),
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

    els.feedbackBox.hidden = true;
    els.feedbackBox.className = "feedback-box";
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

  function handleAnswer(selectedIndex) {
    if (state.answered) return;
    state.answered = true;
    stopTimer();

    const current = state.questions[state.currentIndex];
    const isCorrect = selectedIndex === current.answer;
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

      const speedPoints = state.timeLeft * SPEED_MULTIPLIER;
      const streakPoints = state.streak >= STREAK_THRESHOLD ? STREAK_BONUS : 0;
      const earned = BASE_POINTS + speedPoints + streakPoints;
      state.score += earned;

      const bonusNote = streakPoints > 0 ? `（含連勝加成 +${streakPoints}）` : "";
      els.feedbackBox.classList.add("correct");
      els.feedbackTitle.textContent = `✅ 答對了！獲得 +${earned} 分 ${bonusNote}`;
    } else {
      state.streak = 0;
      const correctText = `${OPTION_LABELS[current.answer]}. ${current.options[current.answer]}`;
      els.feedbackBox.classList.add("wrong");
      els.feedbackTitle.textContent =
        selectedIndex === -1
          ? `⏰ 時間到！正確答案是 ${correctText}`
          : `❌ 答錯了！正確答案是 ${correctText}`;
    }

    els.currentScore.textContent = state.score;
    els.currentStreak.textContent = `${state.streak} 🔥`;
    els.feedbackExplanation.textContent = `解說：${current.explanation}`;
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

  // 稱號依答對題數判定：8-10 聰明大師、5-7 知識達人、0-4 知識新手
  function getTitleByCorrectCount(correctCount) {
    if (correctCount >= 8) return "👑 聰明大師";
    if (correctCount >= 5) return "🌟 知識達人";
    return "🌱 知識新手";
  }

  // 每位玩家僅保留最高分的一筆紀錄，依分數由高到低取前 10 名
  function dedupeLeaderboard(entries) {
    const byPlayer = new Map();
    for (const item of entries) {
      if (!item || typeof item !== "object") continue;
      const name = String(item.name || "玩家").trim() || "玩家";
      const score = Number(item.score) || 0;
      const normalized = {
        name,
        score,
        category: item.category || "綜合",
        difficulty: item.difficulty || "普通"
      };
      const prev = byPlayer.get(name);
      if (!prev || normalized.score > prev.score) {
        byPlayer.set(name, normalized);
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

  function saveLeaderboardEntry(entry) {
    const list = readLeaderboard();
    list.push(entry);
    const top10 = dedupeLeaderboard(list);
    try {
      localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(top10));
    } catch (err) {}
    return top10;
  }

  function renderLeaderboard(listEl, emptyEl, entries, highlightName) {
    listEl.replaceChildren();
    if (emptyEl) emptyEl.hidden = entries.length > 0;

    entries.forEach((entry, idx) => {
      const isCurrent = Boolean(highlightName && entry.name === highlightName);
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
        badge.textContent = "本局";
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

    let updated = readLeaderboard();
    if (!state.savedThisRound) {
      state.savedThisRound = true;
      updated = saveLeaderboardEntry({
        name: state.playerName,
        score: state.score,
        category: state.category,
        difficulty: state.difficulty
      });
    }

    renderLeaderboard(els.resultLeaderboardList, null, updated, state.playerName);
    showScreen("result");
  }

  function clearLeaderboard() {
    if (!window.confirm("確定要清除所有排行榜紀錄嗎？")) return;
    guestSeqFallback = 0;
    setSessionGuest("");
    try {
      localStorage.removeItem(LEADERBOARD_KEY);
      localStorage.removeItem(GUEST_SEQ_KEY);
    } catch (err) {}
    renderLeaderboard(els.homeLeaderboardList, els.homeLeaderboardEmpty, []);
    updateGuestPreview();
  }

  // 「再玩一次」：回到首頁重新開始，分數和連勝歸零；switchPlayer=true 時才切換下一個訪客編號
  function playAgain(switchPlayer) {
    stopTimer();
    const selectedCategory = state.category;
    const selectedDifficulty = state.difficulty;
    state = createInitialState();
    state.category = selectedCategory;
    state.difficulty = selectedDifficulty;
    state.timeLimit = DIFFICULTY_SECONDS[selectedDifficulty] || DIFFICULTY_SECONDS["普通"];

    if (switchPlayer) {
      els.playerName.value = "";
      allocateNewGuestName();
    }

    els.currentScore.textContent = "0";
    els.currentStreak.textContent = "0 🔥";
    els.resultScore.textContent = "0";
    els.resultCorrect.textContent = `0 / ${QUESTIONS_PER_ROUND}`;
    els.resultAccuracy.textContent = "0%";
    els.resultMaxStreak.textContent = "0 題";
    renderLeaderboard(els.homeLeaderboardList, els.homeLeaderboardEmpty, readLeaderboard());
    updateGuestPreview();
    updateSeenProgress();
    showScreen("home");
  }

  els.startForm.addEventListener("submit", startRound);
  els.playerName.addEventListener("input", updateGuestPreview);
  els.switchGuestBtn.addEventListener("click", switchToNextGuest);
  els.nextBtn.addEventListener("click", nextQuestion);
  els.playAgainBtn.addEventListener("click", () => playAgain(false));
  els.switchPlayerResultBtn.addEventListener("click", () => playAgain(true));
  els.clearLeaderboardBtn.addEventListener("click", clearLeaderboard);

  renderLeaderboard(els.homeLeaderboardList, els.homeLeaderboardEmpty, readLeaderboard());
  updateGuestPreview();
  updateSeenProgress();
  showScreen("home");
})();
