// ===== 単語データ =====
const ALL_WORDS = [
  { stage: "greeting", category: "あいさつ", ainu: "イランカラㇷ゚テ", kana: "irankarapte", meaning: "こんにちは" },
  { stage: "greeting", category: "あいさつ", ainu: "イヤイライケレ", kana: "iyayraykere", meaning: "ありがとう" },
  { stage: "greeting", category: "あいさつ", ainu: "スイ ウヌカラアンロ", kana: "suy unukaranro", meaning: "また会いましょう" },
  { stage: "nature", category: "自然・生き物", ainu: "カムイ", kana: "kamuy", meaning: "神・霊的な存在" },
  { stage: "nature", category: "自然・生き物", ainu: "ピリカ", kana: "pirka", meaning: "良い・美しい" },
  { stage: "nature", category: "自然・生き物", ainu: "チセ", kana: "cise", meaning: "家" }
];

const STAGE_NAMES = {
  greeting: "STAGE 1：あいさつ",
  nature: "STAGE 2：自然・生き物",
  all: "STAGE 3：ぜんぶミックス"
};

const TIPS = [
  "イランカラㇷ゚テ ＝ こんにちは",
  "イヤイライケレ ＝ ありがとう",
  "スイ ウヌカラアンロ ＝ また会いましょう",
  "ピリカ ＝ 良い・美しい",
  "カムイ ＝ 神・自然の霊的な存在"
];

// ===== サウンド（Web Audio API・外部ファイル不要） =====
let audioCtx = null;
let bgmTimer = null;
let bgmStep = 0;
let isBgmOn = false;
let currentBgmMode = "home"; // "home" | "quiz" | "result"

const BGM_TRACKS = {
  home: {
    tempoMs: 620,
    type: "sine",
    volume: 0.032,
    noteLen: 0.52,
    notes: [261.63, 329.63, 392.0, 523.25, 392.0, 329.63, 293.66, 392.0]
  },
  quiz: {
    tempoMs: 360,
    type: "triangle",
    volume: 0.035,
    noteLen: 0.26,
    notes: [392.0, 440.0, 523.25, 587.33, 523.25, 440.0, 659.25, 587.33]
  },
  result: {
    tempoMs: 460,
    type: "triangle",
    volume: 0.045,
    noteLen: 0.38,
    notes: [523.25, 659.25, 783.99, 1046.5, 783.99, 880.0, 1046.5, 783.99]
  }
};

function ensureAudio() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq, duration, type = "sine", volume = 0.08, delay = 0) {
  if (isLoading) return;
  const ctx = ensureAudio();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

function playCorrectSound() {
  playTone(523.25, 0.14, "triangle", 0.12, 0);
  playTone(659.25, 0.16, "triangle", 0.12, 0.09);
  playTone(783.99, 0.28, "triangle", 0.14, 0.18);
}

function playWrongSound() {
  playTone(233.08, 0.18, "sawtooth", 0.08, 0);
  playTone(174.61, 0.3, "sawtooth", 0.08, 0.14);
}

function stopBgm() {
  if (bgmTimer) {
    clearInterval(bgmTimer);
    bgmTimer = null;
  }
}

function startBgmLoop() {
  stopBgm();
  if (!isBgmOn || isLoading) return;

  const ctx = ensureAudio();
  if (!ctx) return;

  const track = BGM_TRACKS[currentBgmMode] || BGM_TRACKS.home;
  bgmStep = 0;

  const playCurrentNote = () => {
    if (!isBgmOn || isLoading) return;
    const freq = track.notes[bgmStep % track.notes.length];
    playTone(freq, track.noteLen, track.type, track.volume, 0);
    bgmStep++;
  };

  playCurrentNote();
  bgmTimer = setInterval(playCurrentNote, track.tempoMs);
}

function setBgmMode(mode) {
  const changed = currentBgmMode !== mode;
  currentBgmMode = mode;
  if (isBgmOn && !isLoading && (changed || !bgmTimer)) {
    startBgmLoop();
  }
}

// ===== 状態 =====
let currentWords = [...ALL_WORDS];
let quizQuestions = [];
let cardIndex = 0;
let quizIndex = 0;
let quizScore = 0;
let isLoading = false;
let loaderTimer = null;
let hideTimer = null;

// ===== 要素 =====
const btnBgm = document.getElementById("btn-bgm");
const loader = document.getElementById("loader");
const loaderTitle = document.getElementById("loader-title");
const loaderTip = document.getElementById("loader-tip");
const loaderBar = document.getElementById("loader-bar");

const viewHome = document.getElementById("view-home");
const viewStudy = document.getElementById("view-study");
const stageLabel = document.getElementById("stage-label");
const btnHome = document.getElementById("btn-home");

const tabCards = document.getElementById("tab-cards");
const tabQuiz = document.getElementById("tab-quiz");
const viewCards = document.getElementById("view-cards");
const viewQuiz = document.getElementById("view-quiz");

const flashcard = document.getElementById("flashcard");
const cardCategory = document.getElementById("card-category");
const cardFront = document.getElementById("card-front");
const cardKana = document.getElementById("card-kana");
const cardMeaning = document.getElementById("card-meaning");
const cardHint = document.getElementById("card-hint");
const cardCounter = document.getElementById("card-counter");
const prevCard = document.getElementById("prev-card");
const nextCard = document.getElementById("next-card");

const quizProgress = document.getElementById("quiz-progress");
const quizScoreEl = document.getElementById("quiz-score");
const quizQuestionBox = document.getElementById("quiz-question-box");
const quizWord = document.getElementById("quiz-word");
const quizChoices = document.getElementById("quiz-choices");
const quizFeedback = document.getElementById("quiz-feedback");
const nextQuiz = document.getElementById("next-quiz");

// ===== シャッフル（Fisher-Yates） =====
function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// ===== ロード画面 =====
function showLoader(title, onComplete, durationMs = 1400) {
  if (isLoading) return;
  isLoading = true;
  stopBgm();

  if (loaderTimer) clearInterval(loaderTimer);
  if (hideTimer) clearTimeout(hideTimer);

  loaderTitle.textContent = title;
  loaderTip.textContent = TIPS[Math.floor(Math.random() * TIPS.length)];
  loaderBar.style.transition = "none";
  loaderBar.style.width = "0%";
  loader.classList.remove("is-hidden");

  const startTime = performance.now();
  let callbackDone = false;

  loaderTimer = setInterval(() => {
    const elapsed = performance.now() - startTime;
    const ratio = Math.min(elapsed / durationMs, 1);
    const eased = 1 - Math.pow(1 - ratio, 2);
    loaderBar.style.width = `${Math.round(eased * 100)}%`;

    if (ratio >= 1) {
      clearInterval(loaderTimer);
      loaderTimer = null;

      if (!callbackDone && onComplete) {
        callbackDone = true;
        onComplete();
      }

      hideTimer = setTimeout(() => {
        loader.classList.add("is-hidden");
        isLoading = false;
        if (isBgmOn) {
          startBgmLoop();
        }
      }, 220);
    }
  }, 40);
}

// ===== ステージ遷移 =====
function startStage(stageKey) {
  const title = STAGE_NAMES[stageKey] || "ステージ読み込み中…";
  showLoader(title, () => {
    const baseWords =
      stageKey === "all"
        ? [...ALL_WORDS]
        : ALL_WORDS.filter((w) => w.stage === stageKey);

    currentWords = baseWords;
    cardIndex = 0;
    resetQuiz();

    viewHome.classList.add("hidden");
    viewStudy.classList.remove("hidden");
    switchTab("cards");
    renderCard();
  }, 1400);
}

function goHome() {
  showLoader("ホームにもどっています…", () => {
    viewStudy.classList.add("hidden");
    viewHome.classList.remove("hidden");
    setBgmMode("home");
  }, 1000);
}

function switchTab(mode) {
  if (mode === "cards") {
    tabCards.classList.add("active");
    tabQuiz.classList.remove("active");
    viewCards.classList.remove("hidden");
    viewQuiz.classList.add("hidden");
    setBgmMode("home");
  } else {
    tabQuiz.classList.add("active");
    tabCards.classList.remove("active");
    viewQuiz.classList.remove("hidden");
    viewCards.classList.add("hidden");
    resetQuiz();
    renderQuiz();
  }
}

// ===== 単語カード =====
function renderCard() {
  const w = currentWords[cardIndex];
  cardCategory.textContent = w.category;
  cardFront.textContent = w.ainu;
  cardKana.textContent = w.kana;
  cardMeaning.textContent = w.meaning;
  cardMeaning.classList.add("hidden");
  cardHint.textContent = "タップして意味を表示";
  cardCounter.textContent = `${cardIndex + 1} / ${currentWords.length}`;
}

flashcard.addEventListener("click", () => {
  const isHidden = cardMeaning.classList.toggle("hidden");
  cardHint.textContent = isHidden ? "タップして意味を表示" : "タップして隠す";
});

prevCard.addEventListener("click", () => {
  cardIndex = (cardIndex - 1 + currentWords.length) % currentWords.length;
  renderCard();
});

nextCard.addEventListener("click", () => {
  cardIndex = (cardIndex + 1) % currentWords.length;
  renderCard();
});

// ===== 4択クイズ =====
function resetQuiz() {
  let shuffled = shuffle(currentWords);
  if (currentWords.length > 1 && shuffled.every((w, i) => w === currentWords[i])) {
    shuffled = [...shuffled.slice(1), shuffled[0]];
  }
  quizQuestions = shuffled;
  quizIndex = 0;
  quizScore = 0;
}

function clearQuizAnimations() {
  quizQuestionBox.classList.remove("anim-correct", "anim-wrong");
  quizFeedback.classList.remove("is-correct", "is-wrong");
}

function renderQuizResult() {
  const total = quizQuestions.length;
  const message = quizScore === total ? "パーフェクト！" : "おつかれさま！";

  setBgmMode("result");
  clearQuizAnimations();
  quizProgress.textContent = "結果発表";
  quizScoreEl.textContent = `スコア: ${quizScore} / ${total}`;
  quizWord.innerHTML = `
    <div class="result-box">
      <p class="result-label">${message}</p>
      <div class="result-score">${quizScore} / ${total}</div>
      <p class="result-sub">${total}問中 ${quizScore}問 せいかい</p>
    </div>
  `;
  quizFeedback.textContent = "";
  nextQuiz.classList.add("hidden");

  quizChoices.innerHTML = `
    <div class="result-actions">
      <button id="retry-quiz-btn" class="result-retry-btn" type="button">
        もう一度チャレンジする
      </button>
    </div>
  `;

  const retryBtn = document.getElementById("retry-quiz-btn");
  retryBtn.addEventListener("click", () => {
    showLoader("クイズを再読み込み中…", () => {
      resetQuiz();
      renderQuiz();
    }, 1200);
  });
}

function renderQuiz() {
  if (quizIndex >= quizQuestions.length) {
    renderQuizResult();
    return;
  }

  setBgmMode("quiz");
  const target = quizQuestions[quizIndex];
  const total = quizQuestions.length;

  clearQuizAnimations();
  quizProgress.textContent = `第${quizIndex + 1}問 / 全${total}問`;
  quizScoreEl.textContent = `スコア: ${quizScore}`;
  quizWord.textContent = target.ainu;
  quizFeedback.textContent = "";
  nextQuiz.classList.add("hidden");

  const others = shuffle(
    ALL_WORDS.filter((w) => w.meaning !== target.meaning).map((w) => w.meaning)
  ).slice(0, 3);
  const options = shuffle([target.meaning, ...others]);

  quizChoices.innerHTML = "";
  options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.type = "button";
    btn.textContent = opt;
    btn.addEventListener("click", () => {
      const allBtns = quizChoices.querySelectorAll(".choice-btn");
      allBtns.forEach((b) => (b.disabled = true));
      clearQuizAnimations();

      if (opt === target.meaning) {
        btn.classList.add("correct");
        quizQuestionBox.classList.add("anim-correct");
        quizFeedback.classList.add("is-correct");
        quizScore++;
        quizScoreEl.textContent = `スコア: ${quizScore}`;
        quizFeedback.textContent = "せいかい！";
        playCorrectSound();
      } else {
        btn.classList.add("wrong");
        quizQuestionBox.classList.add("anim-wrong");
        quizFeedback.classList.add("is-wrong");
        quizFeedback.textContent = `ざんねん！正解は「${target.meaning}」`;
        allBtns.forEach((b) => {
          if (b.textContent === target.meaning) b.classList.add("correct");
        });
        playWrongSound();
      }

      nextQuiz.textContent = quizIndex + 1 >= total ? "結果を見る" : "次の問題";
      nextQuiz.classList.remove("hidden");
    });
    quizChoices.appendChild(btn);
  });
}

nextQuiz.addEventListener("click", () => {
  quizIndex++;
  renderQuiz();
});

// ===== BGMトグル =====
btnBgm.addEventListener("click", () => {
  isBgmOn = !isBgmOn;
  btnBgm.setAttribute("aria-pressed", String(isBgmOn));
  btnBgm.classList.toggle("is-on", isBgmOn);
  btnBgm.textContent = isBgmOn ? "♪ BGM: ON" : "♪ BGM: OFF";

  if (isBgmOn) {
    startBgmLoop();
  } else {
    stopBgm();
  }
});

// ===== イベント登録 =====
document.querySelectorAll(".stage-card").forEach((btn) => {
  btn.addEventListener("click", () => startStage(btn.dataset.stage));
});

btnHome.addEventListener("click", goHome);
tabCards.addEventListener("click", () => switchTab("cards"));
tabQuiz.addEventListener("click", () => switchTab("quiz"));

// ===== 初回ロード =====
document.addEventListener("DOMContentLoaded", () => {
  showLoader("アイヌ語ミニ学習", null, 1200);
});
