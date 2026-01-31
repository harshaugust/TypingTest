/**
 * Wrong/Correct panels: append entries to DOM lists.
 */

/**
 * @param {HTMLElement} listEl - <ul> for wrong answers
 * @param {string} correctWord - Correct spelling
 * @param {string} [userAttempt] - What the user typed
 */
export function addWrong(listEl, correctWord, userAttempt) {
  if (!listEl) return;
  const li = document.createElement("li");
  li.textContent = correctWord;
  if (userAttempt && userAttempt !== correctWord) {
    const span = document.createElement("span");
    span.className = "panel-item-attempt";
    span.textContent = "you wrote: " + userAttempt;
    li.appendChild(span);
  }
  listEl.appendChild(li);
}

/**
 * @param {HTMLElement} listEl - <ul> for correct answers
 * @param {string} word - Word spelled correctly
 */
export function addCorrect(listEl, word) {
  if (!listEl) return;
  const li = document.createElement("li");
  li.textContent = word;
  listEl.appendChild(li);
}
