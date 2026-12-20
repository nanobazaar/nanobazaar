import assert from 'node:assert/strict';
import test from 'node:test';
import { pages } from '../components/glimt-pages.ts';

test('only the reviewed public pages allow statistics, with no click goals', () => {
  assert.deepEqual(Object.keys(pages), ['/', '/how-it-works', '/faq']);
  for (const actions of Object.values(pages)) assert.deepEqual(actions, []);
});
