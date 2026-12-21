/* ===== ベース・青色グラデーション背景 ===== */
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 100vh;
  font-family: -apple-system, BlinkMacSystemFont, "Hiragino Sans", "Yu Gothic", sans-serif;
  color: #eaf6ff;
  background: linear-gradient(135deg, #06182c 0%, #0d3b66 45%, #1d6fa5 100%);
  background-attachment: fixed;
  display: flex;
  justify-content: center;
  padding: 28px 16px 40px;
}

.app {
  width: min(560px, 100%);
}

.hidden {
  display: none !important;
}

/* ===== ヘッダー ===== */
.header {
  text-align: center;
  margin-bottom: 22px;
}

.header h1 {
  margin: 0 0 6px;
  font-size: 1.7rem;
  letter-spacing: 0.06em;
  color: #ffffff;
  text-shadow: 0 2px 12px rgba(41, 182, 246, 0.35);
}

.subtitle {
  margin: 0;
  font-size: 0.92rem;
  color: #b7dcff;
}

/* ===== パネル ===== */
.panel {
  background: rgba(10, 28, 52, 0.72);
  border: 1px solid rgba(135, 206, 250, 0.25);
  border-radius: 18px;
  padding: 20px;
  backdrop-filter: blur(8px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.28);
}

/* ===== ホーム画面（ステージ選択） ===== */
.home-lead {
  margin: 0 0 14px;
  font-size: 0.95rem;
  color: #cde8ff;
  text-align: center;
}

.stage-grid {
  display: grid;
  gap: 12px;
}

.stage-card {
  width: 100%;
  text-align: left;
  padding: 16px 18px;
  border-radius: 14px;
  border: 1px solid rgba(135, 206, 250, 0.3);
  background: linear-gradient(120deg, rgba(25, 84, 140, 0.65), rgba(14, 48, 86, 0.75));
  color: #ffffff;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 4px;
  transition: transform 0.15s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}

.stage-card:hover {
  transform: translateY(-2px);
  border-color: #4fc3f7;
  box-shadow: 0 8px 20px rgba(41, 182, 246, 0.28);
}

.stage-badge {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: #ffd54f;
}

.stage-name {
  font-size: 1.18rem;
}

.stage-desc {
  font-size: 0.85rem;
  color: #b7dcff;
}

/* ===== 学習画面バー＆タブ ===== */
.study-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.btn-ghost {
  background: rgba(255, 255, 255, 0.1);
  color: #eaf6ff;
  border: 1px solid rgba(135, 206, 250, 0.3);
  border-radius: 10px;
  padding: 8px 14px;
  font-size: 0.88rem;
  cursor: pointer;
}

.btn-ghost:hover {
  background: rgba(255, 255, 255, 0.18);
}

.stage-label {
  font-size: 0.85rem;
  font-weight: 700;
  color: #ffd54f;
  letter-spacing: 0.06em;
}

.tabs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-bottom: 14px;
}

.tab {
  padding: 11px;
  border-radius: 12px;
  border: 1px solid rgba(135, 206, 250, 0.25);
  background: rgba(10, 28, 52, 0.6);
  color: #cde8ff;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
}

.tab.active {
  background: linear-gradient(90deg, #0288d1, #29b6f6);
  color: #ffffff;
  border-color: transparent;
}

/* ===== 単語カード ===== */
.flashcard {
  background: rgba(6, 20, 38, 0.72);
  border: 1px solid rgba(135, 206, 250, 0.25);
  border-radius: 14px;
  padding: 36px 20px;
  text-align: center;
  cursor: pointer;
  margin-bottom: 16px;
}

.category-badge {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 999px;
  font-size: 0.78rem;
  background: rgba(41, 182, 246, 0.22);
  color: #81d4fa;
  margin-bottom: 14px;
}

.word {
  font-size: 1.9rem;
  font-weight: 700;
  margin-bottom: 6px;
}

.kana {
  font-size: 0.95rem;
  color: #9acfff;
  margin-bottom: 14px;
}

.meaning {
  font-size: 1.25rem;
  font-weight: 700;
  color: #ffd54f;
  margin-bottom: 8px;
}

.hint {
  margin: 0;
  font-size: 0.82rem;
  color: #9bc4e8;
}

.card-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.counter {
  font-size: 0.95rem;
  color: #cde8ff;
}

/* ===== ボタン ===== */
.btn {
  padding: 10px 18px;
  border-radius: 10px;
  border: 1px solid rgba(135, 206, 250, 0.35);
  background: rgba(255, 255, 255, 0.1);
  color: #ffffff;
  font-size: 0.92rem;
  font-weight: 600;
  cursor: pointer;
}

.btn.primary {
  background: linear-gradient(90deg, #0288d1, #29b6f6);
  border-color: transparent;
}

/* ===== クイズ ===== */
.quiz-top {
  display: flex;
  justify-content: space-between;
  font-size: 0.9rem;
  color: #b7dcff;
  margin-bottom: 14px;
}

.quiz-question {
  text-align: center;
  margin-bottom: 18px;
}

.label {
  margin: 0 0 8px;
  font-size: 0.88rem;
  color: #9acfff;
}

.choices {
  display: grid;
  gap: 10px;
  margin-bottom: 14px;
}

.choice-btn {
  width: 100%;
  padding: 13px 16px;
  border-radius: 12px;
  border: 1px solid rgba(135, 206, 250, 0.3);
  background: rgba(15, 44, 78, 0.78);
  color: #ffffff;
  font-size: 0.96rem;
  cursor: pointer;
  text-align: left;
}

.choice-btn.correct {
  background: rgba(46, 125, 50, 0.85);
  border-color: #66bb6a;
}

.choice-btn.wrong {
  background: rgba(198, 40, 40, 0.85);
  border-color: #ef5350;
}

.feedback {
  min-height: 1.4em;
  margin: 0 0 12px;
  text-align: center;
  font-weight: 600;
}

.footer {
  text-align: center;
  margin-top: 20px;
  color: #b7dcff;
  opacity: 0.85;
}

/* ===== ロード画面 ===== */
.loader-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(circle at center, #0e4777 0%, #051629 100%);
  color: #e6f4fa;
  transition: opacity 0.45s ease, visibility 0.45s ease;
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
  border-top-color: #4fc3f7;
  border-bottom-color: #4fc3f7;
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
  background: #4fc3f7;
  transform: translate(-50%, -50%) rotate(45deg);
  box-shadow: 0 0 16px rgba(79, 195, 247, 0.9);
  animation: pulse 1.2s ease-in-out infinite;
}

.loader-title {
  font-size: 1.35rem;
  letter-spacing: 0.1em;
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
  background: rgba(255, 255, 255, 0.14);
  border-radius: 999px;
  overflow: hidden;
}

.progress-bar {
  width: 0%;
  height: 100%;
  background: linear-gradient(90deg, #29b6f6, #ffd54f);
  border-radius: 999px;
  transition: width 0.15s ease;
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
