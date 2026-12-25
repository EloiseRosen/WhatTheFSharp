import test from 'node:test';
import assert from 'node:assert/strict';
import { validSlide } from '../src/validSlide.js';

test('only known languages and whole slide numbers in range', () => {
  const examples = { Bash: [{}, {}] };
  for (const lang of ['unknown', 'constructor', undefined]) {
    assert.equal(validSlide(examples, lang, '1'), false);
  }
  for (const n of ['', '2x', '1.1', '0', '-1', '3', '01']) {
    assert.equal(validSlide(examples, 'Bash', n), false);
  }
  assert.ok(validSlide(examples, 'Bash', '1'));
  assert.ok(validSlide(examples, 'Bash', '2'));
});
