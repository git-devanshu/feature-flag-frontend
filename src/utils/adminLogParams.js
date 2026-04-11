/**
 * Convert <input type="datetime-local" /> value to API format yyyy-MM-ddTHH:mm:ss
 * Appends :00 for seconds when the value has no seconds segment.
 * @param {string | undefined} value
 * @returns {string | undefined}
 */
export function formatDatetimeLocalForApi(value) {
  if (value == null || typeof value !== 'string') return undefined;
  const v = value.trim();
  if (!v) return undefined;
  if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(v)) {
    return `${v}:00`;
  }
  return v;
}
