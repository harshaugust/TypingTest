/**
 * UI updates: result message, score, timer display, focus.
 */

/**
 * @param {HTMLElement} resultEl - Result container
 * @param {HTMLElement} messageEl - Message paragraph
 * @param {boolean} isCorrect
 * @param {string} correctSpelling - Shown when wrong
 */
export function showResult(resultEl, messageEl, isCorrect, correctSpelling) {
  if (!resultEl || !messageEl) return;
  resultEl.hidden = false;
  resultEl.removeAttribute("data-status");
  resultEl.setAttribute("data-status", isCorrect ? "correct" : "wrong");
  if (isCorrect) {
    messageEl.innerHTML = "Correct!";
    messageEl.querySelector(".correct-spelling")?.remove();
  } else {
    messageEl.innerHTML = "Incorrect.";
    const span = document.createElement("span");
    span.className = "correct-spelling";
    span.textContent = "Correct spelling: " + correctSpelling;
    messageEl.appendChild(span);
  }
}

/**
 * @param {HTMLElement} scoreEl
 * @param {number} score
 */
export function updateScore(scoreEl, score) {
  if (scoreEl) scoreEl.textContent = score;
}

/**
 * @param {HTMLInputElement} inputEl
 */
export function focusInput(inputEl) {
  if (inputEl) inputEl.focus();
}
