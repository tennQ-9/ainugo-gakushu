const WORDS = [
  { category: "あいさつ", ainu: "イランカラㇷ゚テ", kana: "irankarapte", meaning: "こんにちは" },
  { category: "あいさつ", ainu: "イヤイライケレ", kana: "iyayraykere", meaning: "ありがとうございます" },
  { category: "あいさつ", ainu: "アシㇰネ", kana: "asikne", meaning: "さようなら・またね" },
  { category: "自然", ainu: "チㇷ゚", kana: "cip", meaning: "舟" },
  { category: "自然", ainu: "トㇷ゚", kana: "top", meaning: "竹" },
  { category: "生き物", ainu: "カムイ", kana: "kamuy", meaning: "神・自然の霊的存在" }
];

const tabCards = document.getElementById("tab-cards");
const tabQuiz = document.getElementById("tab-quiz");
const viewCards = document.getElementById("view-cards");
const viewQuiz = document.getElementById("view-quiz");

const flashcard = document.getElementById("flashcard");
const cardCategory = document.getElementById("card-category");
const cardAinu = document.getElementById("card-ainu");
const cardKana = document.getElementById("card-kana");
const cardMeaning = document.getElementById("card-meaning");
const cardCounter = document.getElementById("card-counter");
const prevCardBtn = document.getElementById("prev-card");
const nextCardBtn = document.getElementById("next-card");

const quizProgress = document.getElementById("quiz-progress");
const quizScoreEl = document.getElementById("quiz-score");
const quizWord = document.getElementById("quiz-word");
const quizChoices = document.getElementById("quiz-choices");
const quizFeedback = document.getElementById("quiz-feedback");
const nextQuizBtn = document.getElementById("next-quiz");

let cardIndex = 0;
let meaningVisible = false;

let quizCount = 0;
let score = 0;
let currentAnswer = null;

function renderCard() {
  const item = WORDS[cardIndex];
  cardCategory.textContent = item.category;
  cardAinu.textContent = item.ainu;
  cardKana.textContent = item.kana;
  cardMeaning.textContent = item.meaning;
  meaningVisible = false;
  cardMeaning.classList.add("hidden");
  cardCounter.textContent = `${cardIndex + 1} / ${WORDS.length}`;
}

function toggleMeaning() {
  meaningVisible = !meaningVisible;
  cardMeaning.classList.toggle("hidden", !meaningVisible);
}

flashcard.addEventListener("click", toggleMeaning);
flashcard.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    toggleMeaning();
  }
});

prevCardBtn.addEventListener("click", () => {
  cardIndex = (cardIndex - 1 + WORDS.length) % WORDS.length;
  renderCard();
});

nextCardBtn.addEventListener("click", () => {
  cardIndex = (cardIndex + 1) % WORDS.length;
  renderCard();
});

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function startQuizQuestion() {
  quizCount += 1;
  quizProgress.textContent = `第${quizCount}問`;
  quizFeedback.textContent = "";
  nextQuizBtn.classList.add("hidden");
  quizChoices.innerHTML = "";

  const target = WORDS[Math.floor(Math.random() * WORDS.length)];
  currentAnswer = target.meaning;
  quizWord.textContent = target.ainu;

  const distractors = shuffle(WORDS.filter((w) => w.meaning !== target.meaning))
    .slice(0, 3)
    .map((w) => w.meaning);
  const options = shuffle([target.meaning, ...distractors]);

  options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "choice-btn";
    btn.textContent = opt;
    btn.addEventListener("click", () => handleAnswer(btn, opt));
    quizChoices.appendChild(btn);
  });
}

function handleAnswer(clickedBtn, chosen) {
  const buttons = [...quizChoices.querySelectorAll("button")];
  buttons.forEach((b) => (b.disabled = true));

  if (chosen === currentAnswer) {
    score += 1;
    clickedBtn.classList.add("correct");
    quizFeedback.textContent = "正解！";
  } else {
    clickedBtn.classList.add("wrong");
    const rightBtn = buttons.find((b) => b.textContent === currentAnswer);
    if (rightBtn) rightBtn.classList.add("correct");
    quizFeedback.textContent = `残念、正解は「${currentAnswer}」`;
  }
  quizScoreEl.textContent = `スコア: ${score}`;
  nextQuizBtn.classList.remove("hidden");
}

nextQuizBtn.addEventListener("click", startQuizQuestion);

tabCards.addEventListener("click", () => {
  tabCards.classList.add("active");
  tabQuiz.classList.remove("active");
  viewCards.classList.remove("hidden");
  viewQuiz.classList.add("hidden");
});

tabQuiz.addEventListener("click", () => {
  tabQuiz.classList.add("active");
  tabCards.classList.remove("active");
  viewQuiz.classList.remove("hidden");
  viewCards.classList.add("hidden");
  if (quizCount === 0) startQuizQuestion();
});

renderCard();
// ===== ロード画面の演出 =====
document.addEventListener("DOMContentLoaded", () => {
  const loader = document.getElementById("loader");
  const bar = document.getElementById("loader-bar");
  const tipEl = document.getElementById("loader-tip");
  if (!loader || !bar || !tipEl) return;

  const tips = [
    "イランカラㇷ゚テ ＝ こんにちは",
    "イヤイライケレ ＝ ありがとう",
    "スイ ウヌカラアンロ ＝ また会いましょう",
    "ピリカ ＝ 良い・美しい",
    "カムイ ＝ 神・自然の霊的な存在"
  ];

  tipEl.textContent = tips[Math.floor(Math.random() * tips.length)];

  let progress = 0;
  const timer = setInterval(() => {
    progress += Math.floor(Math.random() * 18) + 12;
    if (progress >= 100) {
      progress = 100;
      bar.style.width = "100%";
      clearInterval(timer);
      setTimeout(() => {
        loader.classList.add("is-hidden");
      }, 280);
    } else {
      bar.style.width = progress + "%";
    }
  }, 150);
});
