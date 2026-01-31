/**
 * Application state.
 * Single source of truth for round/session data.
 */
export function createState() {
  return {
    currentWord: "",
    score: 0,
    checked: false,
  };
}
