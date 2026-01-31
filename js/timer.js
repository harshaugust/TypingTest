/**
 * Focus-based timer: runs only when input has focus.
 * @param {{ onTick: (ms: number) => void, intervalMs?: number }} options
 * @returns {{ start: () => void, pause: () => void, reset: () => void, getElapsedMs: () => number }}
 */
export function createTimer(options) {
  const { onTick, intervalMs = 100 } = options;
  let totalElapsedMs = 0;
  let segmentStart = null;
  let intervalId = null;

  function format(ms) {
    const sec = Math.floor(ms / 1000);
    const min = Math.floor(sec / 60);
    const s = sec % 60;
    return min > 0 ? min + ":" + String(s).padStart(2, "0") : "0:" + String(s).padStart(2, "0");
  }

  function tick() {
    const elapsed = totalElapsedMs + (segmentStart !== null ? Date.now() - segmentStart : 0);
    onTick(elapsed);
  }

  function start() {
    if (intervalId) return;
    segmentStart = Date.now();
    tick();
    intervalId = setInterval(tick, intervalMs);
  }

  function pause() {
    if (intervalId && segmentStart !== null) {
      totalElapsedMs += Date.now() - segmentStart;
      segmentStart = null;
      clearInterval(intervalId);
      intervalId = null;
      onTick(totalElapsedMs);
    }
  }

  function reset() {
    if (intervalId) {
      clearInterval(intervalId);
      intervalId = null;
    }
    totalElapsedMs = 0;
    segmentStart = null;
    onTick(0);
  }

  function getElapsedMs() {
    return totalElapsedMs + (segmentStart !== null ? Date.now() - segmentStart : 0);
  }

  return { start, pause, reset, getElapsedMs, format };
}
