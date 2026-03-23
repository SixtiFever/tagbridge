/**
 * Builds the custom-scheme URL consumed by the Tagapp native app.
 * Must stay in sync with the React Native / Expo deep link handler.
 */
export function buildDeepLink(taglineId: string, takeId?: string): string {
  const base = `tagapp://debate/${encodeURIComponent(taglineId)}`
  if (takeId) {
    return `${base}?takeId=${encodeURIComponent(takeId)}`
  }
  return base
}
