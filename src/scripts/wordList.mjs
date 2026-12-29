/** Turns the text of a word-list file into a sorted, de-duplicated list of 2 to 15 letter words. */
export function parseWordList(text) {
  const lines = text.replace(/^\uFEFF/, '').split(/\r\n|\r|\n/).map((l) => l.trim()).filter(Boolean);
  const split = (line) => line.split(/[\s,;]+/).filter(Boolean);
  // A words-only file often opens with a title line, whose first word must not count as valid.
  // When most lines hold one word, skip the others; otherwise each line is a word and its definition.
  const single = lines.filter((l) => split(l).length === 1).length;
  const wordsOnly = single > lines.length / 2;
  const words = new Set();
  for (const line of lines) {
    const parts = split(line);
    if (!parts.length || (wordsOnly && parts.length > 1)) continue;
    const word = parts[0].replace(/^"|"$/g, '');
    if (/^[A-Za-z]{2,15}$/.test(word)) words.add(word.toUpperCase());
  }
  return [...words].sort();
}

/** Splits what someone typed into the words to check. */
export function parseQuery(text) {
  return [...new Set(text.toUpperCase().split(/[^\p{L}]+/u).filter(Boolean))];
}
