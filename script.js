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

// ===== 状態 =====
let currentWords = [...ALL_WORDS];
let cardIndex = 0;
let quizIndex = 0;
let quizScore = 0;
let loaderTimer = null;

// ===== 要素 =====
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
const quizWord = document.getElementById("quiz-word");
const quizChoices = document.getElementById("quiz-choices");
const quizFeedback = document.getElementById("quiz-feedback");
const nextQuiz = document.getElementById("next-quiz");

// ===== ロード画面を表示して処理を実行 =====
function showLoader(title, onComplete) {
  if (loaderTimer) clearInterval(loaderTimer);

  loaderTitle.textContent = title;
  loaderTip.textContent = TIPS[Math.floor(Math.random() * TIPS.length)];
  loaderBar.style.width = "0%";
  loader.classList.remove("is-hidden");

  let progress = 0;
  loaderTimer = setInterval(() => {
    progress += Math.floor(Math.random() * 20) + 18;
    if (progress >= 100) {
      progress = 100;
      loaderBar.style.width = "100%";
      clearInterval(loaderTimer);
      loaderTimer = null;

      if (onComplete) onComplete();
      setTimeout(() => {
        loader.classList.add("is-hidden");
      }, 220);
    } else {
      loaderBar.style.width = progress + "%";
    }
  }, 120);
}

// ===== ステージ遷移 =====
function startStage(stageKey) {
  const title = STAGE_NAMES[stageKey] || "ステージ読み込み中…";
  showLoader(title, () => {
    currentWords =
      stageKey === "all"
        ? [...ALL_WORDS]
        : ALL_WORDS.filter((w) => w.stage === stageKey);

    stageLabel.textContent = title;
    cardIndex = 0;
    quizIndex = 0;
    quizScore = 0;

    viewHome.classList.add("hidden");
    viewStudy.classList.remove("hidden");
    switchTab("cards");
    renderCard();
    renderQuiz();
  });
}

function goHome() {
  showLoader("ホームにもどっています…", () => {
    viewStudy.classList.add("hidden");
    viewHome.classList.remove("hidden");
  });
}

function switchTab(mode) {
  if (mode === "cards") {
    tabCards.classList.add("active");
    tabQuiz.classList.remove("active");
    viewCards.classList.remove("hidden");
    viewQuiz.classList.add("hidden");
  } else {
    tabQuiz.classList.add("active");
    tabCards.classList.remove("active");
    viewQuiz.classList.remove("hidden");
    viewCards.classList.add("hidden");
    quizIndex = 0;
    quizScore = 0;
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
function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

function renderQuiz() {
  const target = currentWords[quizIndex % currentWords.length];
  quizProgress.textContent = `第${quizIndex + 1}問`;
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

      if (opt === target.meaning) {
        btn.classList.add("correct");
        quizScore++;
        quizScoreEl.textContent = `スコア: ${quizScore}`;
        quizFeedback.textContent = "せいかい！";
      } else {
        btn.classList.add("wrong");
        quizFeedback.textContent = `ざんねん！正解は「${target.meaning}」`;
        allBtns.forEach((b) => {
          if (b.textContent === target.meaning) b.classList.add("correct");
        });
      }
      nextQuiz.classList.remove("hidden");
    });
    quizChoices.appendChild(btn);
  });
}

nextQuiz.addEventListener("click", () => {
  quizIndex++;
  renderQuiz();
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
  showLoader("アイヌ語ミニ学習");
});
