/**
 * Application configuration.
 * Change these to tune behavior without touching logic.
 */
export const APP_CONFIG = Object.freeze({
  /** Delay (ms) before auto-advancing to next word after check */
  AUTO_NEXT_MS: 2000,
  /** Speech rate (0.1–10). 1 = normal */
  SPEECH_RATE: 0.9,
  /** Timer update interval (ms) */
  TIMER_INTERVAL_MS: 100,
  /** Delay (ms) before auto-playing first word on load */
  AUTO_PLAY_DELAY_MS: 300,
});
