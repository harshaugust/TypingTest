/**
 * Text-to-speech for spelling words.
 */

/**
 * Speak a word using the Web Speech API.
 * @param {string} word - Word to speak
 * @param {{ rate?: number }} [options] - Optional: rate (0.1–10)
 */
export function speak(word, options = {}) {
  if (!word) return;
  if (!("speechSynthesis" in window)) {
    console.warn("Speech synthesis not supported");
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.rate = options.rate ?? 0.9;
  utterance.pitch = 1;
  window.speechSynthesis.speak(utterance);
}
