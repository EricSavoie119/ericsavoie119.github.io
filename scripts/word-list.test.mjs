import test from 'node:test';
import assert from 'node:assert/strict';
import { parseWordList, parseQuery } from '../src/scripts/wordList.mjs';
import { TWO_LETTER_MEANINGS, TWO_LETTER_WORDS } from '../src/scripts/twoLetterWords.mjs';

test('words-only file skips its title line', () => {
  assert.deepEqual(parseWordList('\uFEFFCollins Words (2024). 3 words.\r\n\r\nzebra\r\ncat\r\nCAT\r\na\r\n'), ['CAT', 'ZEBRA']);
});
test('file with definitions keeps the first word of each line', () => {
  assert.deepEqual(parseWordList('CAT an animal\nZEBRA, striped animal\n'), ['CAT', 'ZEBRA']);
});
test('query splits into unique words', () => {
  assert.deepEqual(parseQuery(' cat, zebra Cat '), ['CAT', 'ZEBRA']);
  assert.deepEqual(parseQuery(' '), []);
});

test('two-letter words match the published CSW24 lists', () => {
  // Second letters by first letter, as read from Collins' two-letter list and two CSW24 lists.
  const published = {
    A: 'ABDEGHILMNRSTWXY', B: 'AEIOY', C: 'H', D: 'AEIO', E: 'ADEFHLMNRSTWX', F: 'AEY', G: 'IOU', H: 'AEIMO',
    I: 'DFNOST', J: 'AO', K: 'AIOY', L: 'AIO', M: 'AEIMOUY', N: 'AEOUY', O: 'BDEFHIKMNOPRSUWXY', P: 'AEIO',
    Q: 'I', R: 'E', S: 'HIOT', T: 'AEIO', U: 'GHMNPRST', W: 'EO', X: 'IU', Y: 'AEOU', Z: 'AEO',
  };
  const expected = Object.entries(published).flatMap(([a, rest]) => [...rest].map((b) => a + b));
  assert.equal(expected.length, 127);
  assert.deepEqual(TWO_LETTER_WORDS, expected);
});

test('every two-letter word has a meaning', () => {
  for (const word of TWO_LETTER_WORDS) assert.ok(TWO_LETTER_MEANINGS[word]?.trim(), word);
});
