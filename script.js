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
/* ===== ロード画面 ===== */
.loader-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(circle at center, #132a3a 0%, #09131c 100%);
  color: #e6f4fa;
  transition: opacity 0.6s ease, visibility 0.6s ease;
}

.loader-overlay.is-hidden {
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
}

.loader-content {
  text-align: center;
  padding: 24px;
  width: min(320px, 88vw);
}

/* 文様風スピナー */
.ainu-spinner {
  position: relative;
  width: 84px;
  height: 84px;
  margin: 0 auto 20px;
}

.ring {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 3px solid transparent;
}

.ring-outer {
  border-top-color: #29b6f6;
  border-bottom-color: #29b6f6;
  animation: spin 1.6s linear infinite;
}

.ring-inner {
  inset: 14px;
  border-left-color: #ffd54f;
  border-right-color: #ffd54f;
  animation: spin-reverse 1.1s linear infinite;
}

.core-diamond {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 18px;
  height: 18px;
  background: #29b6f6;
  transform: translate(-50%, -50%) rotate(45deg);
  box-shadow: 0 0 16px rgba(41, 182, 246, 0.8);
  animation: pulse 1.2s ease-in-out infinite;
}

.loader-title {
  font-size: 1.4rem;
  letter-spacing: 0.12em;
  margin: 0 0 8px;
  color: #ffffff;
}

.loader-tip {
  font-size: 0.88rem;
  color: #90caf9;
  min-height: 1.5em;
  margin: 0 0 18px;
}

.progress-track {
  width: 100%;
  height: 6px;
  background: rgba(255, 255, 255, 0.12);
  border-radius: 999px;
  overflow: hidden;
}

.progress-bar {
  width: 0%;
  height: 100%;
  background: linear-gradient(90deg, #29b6f6, #ffd54f);
  border-radius: 999px;
  transition: width 0.2s ease;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

@keyframes spin-reverse {
  to { transform: rotate(-360deg); }
}

@keyframes pulse {
  0%, 100% { transform: translate(-50%, -50%) rotate(45deg) scale(0.85); opacity: 0.7; }
  50% { transform: translate(-50%, -50%) rotate(45deg) scale(1.15); opacity: 1; }
}
