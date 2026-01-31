/**
 * Word selection logic.
 * @param {string[]} wordList - List of words to pick from
 * @returns {string} A random word
 */
export function pickWord(wordList) {
  if (!wordList || wordList.length === 0) return "";
  const index = Math.floor(Math.random() * wordList.length);
  return wordList[index];
}
