import test from 'node:test';
import assert from 'node:assert/strict';
import { parseWordList, parseQuery } from '../src/scripts/wordList.mjs';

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
