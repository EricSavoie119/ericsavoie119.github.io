/** Splits what someone typed into the words to check. */
export function parseQuery(text) {
  return [...new Set(text.toUpperCase().split(/[^\p{L}]+/u).filter(Boolean))];
}
