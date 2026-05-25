/**
 * Tiny vibration on tap, native-app-feel. No-op where Vibration API isn't
 * supported (iOS Safari currently ignores it; Android Chrome respects it).
 */
export function tapHaptic(durationMs = 8): void {
  if (typeof navigator === "undefined") return;
  if (typeof navigator.vibrate !== "function") return;
  try {
    navigator.vibrate(durationMs);
  } catch {
    // Some browsers throw if user hasn't interacted yet; ignore.
  }
}
