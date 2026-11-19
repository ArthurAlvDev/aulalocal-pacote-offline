import test from 'node:test';
import assert from 'node:assert/strict';
import { buildLessonPackage } from '../app.js';

test('builds compact lesson package under 50 KB', () => {
  const res = buildLessonPackage({ title: 'Frações', subject: 'Matemática', steps: ['Passo 1', 'Passo 2'] });
  assert.equal(res.pkg.steps.length, 2);
  assert.ok(res.byteSize < 50 * 1024);
});

test('throws when title is empty', () => {
  assert.throws(() => buildLessonPackage({ title: '' }));
});
