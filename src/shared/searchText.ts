/** Normalize only for matching. Keep original values for display and submission. */
export function searchText(value: string) {
  return value.toLowerCase()
    .replace(/[٠-٩]/g, digit => String(digit.charCodeAt(0) - 1632))
    .replace(/[أإآ]/g, 'ا').replace(/[ً-ْـ]/g, '').trim();
}
