/**
 * Spelling Check — main app.
 * Wires config, state, words, speech, timer, panels, and UI.
 */
import { APP_CONFIG } from "./config.js";
import { createState } from "./state.js";
import { pickWord } from "./words.js";
import { WORDS } from "./data/words.js";
import { speak } from "./speech.js";
import { createTimer } from "./timer.js";
import { addWrong, addCorrect } from "./panels.js";
import { showResult, updateScore, focusInput } from "./ui.js";

// DOM refs
const refs = {
  playBtn: document.getElementById("playBtn"),
  checkBtn: document.getElementById("checkBtn"),
  nextBtn: document.getElementById("nextBtn"),
  answerInput: document.getElementById("answer"),
  scoreEl: document.getElementById("score"),
  timerEl: document.getElementById("timer"),
  resultEl: document.getElementById("result"),
  resultMessage: document.getElementById("result-message"),
  wrongList: document.getElementById("wrongList"),
  correctList: document.getElementById("correctList"),
};

// State and services
const state = createState();
const timer = createTimer({
  onTick: (ms) => {
    if (refs.timerEl) refs.timerEl.textContent = timer.format(ms);
  },
  intervalMs: APP_CONFIG.TIMER_INTERVAL_MS,
});

function setNewWord() {
  state.currentWord = pickWord(WORDS);
  state.checked = false;
  if (refs.answerInput) {
    refs.answerInput.value = "";
    refs.answerInput.disabled = false;
  }
  if (refs.resultEl) refs.resultEl.hidden = true;
  timer.reset();
  focusInput(refs.answerInput);
}

function advanceToNext() {
  setNewWord();
  speak(state.currentWord, { rate: APP_CONFIG.SPEECH_RATE });
  focusInput(refs.answerInput);
}

function onPlay() {
  if (!state.currentWord) setNewWord();
  speak(state.currentWord, { rate: APP_CONFIG.SPEECH_RATE });
  focusInput(refs.answerInput);
}

function onCheck() {
  if (!state.currentWord) {
    setNewWord();
    speak(state.currentWord, { rate: APP_CONFIG.SPEECH_RATE });
    return;
  }
  if (state.checked) return;

  const userAnswer = (refs.answerInput?.value ?? "").trim().toLowerCase();
  const correct = userAnswer === state.currentWord.toLowerCase();
  state.checked = true;

  if (correct) {
    state.score += 1;
    updateScore(refs.scoreEl, state.score);
    addCorrect(refs.correctList, state.currentWord);
  } else {
    addWrong(refs.wrongList, state.currentWord, refs.answerInput?.value?.trim());
  }

  timer.pause();
  showResult(refs.resultEl, refs.resultMessage, correct, state.currentWord);
  if (refs.answerInput) refs.answerInput.disabled = true;

  setTimeout(() => advanceToNext(), APP_CONFIG.AUTO_NEXT_MS);
}

function onNext() {
  setNewWord();
  speak(state.currentWord, { rate: APP_CONFIG.SPEECH_RATE });
  focusInput(refs.answerInput);
}

function onAnswerFocus() {
  if (state.currentWord && !state.checked) timer.start();
}

function onAnswerBlur() {
  timer.pause();
}

function onAnswerKeydown(e) {
  if (e.key === "Enter") {
    e.preventDefault();
    refs.checkBtn?.click();
  }
}

function init() {
  setNewWord();
  focusInput(refs.answerInput);
  setTimeout(() => speak(state.currentWord, { rate: APP_CONFIG.SPEECH_RATE }), APP_CONFIG.AUTO_PLAY_DELAY_MS);

  refs.playBtn?.addEventListener("click", onPlay);
  refs.checkBtn?.addEventListener("click", onCheck);
  refs.nextBtn?.addEventListener("click", onNext);
  refs.answerInput?.addEventListener("focus", onAnswerFocus);
  refs.answerInput?.addEventListener("blur", onAnswerBlur);
  refs.answerInput?.addEventListener("keydown", onAnswerKeydown);
}

init();
