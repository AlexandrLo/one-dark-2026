'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const { decideRelease } = require('./release-version.cjs');

test('a first push without a manual version bump does not publish', () => {
  assert.equal(decideRelease('1.0.3', '1.0.3', []).release, false);
});

test('the first manual version bump can publish without prior releases', () => {
  assert.deepEqual(decideRelease('1.0.4', '1.0.3', []), {
    release: true, version: '1.0.4', tag: 'v1.0.4',
  });
});

test('ordinary pushes after a release do not publish again', () => {
  assert.equal(decideRelease('1.0.4', '1.0.4', ['v1.0.4']).release, false);
});

test('newer versions publish even with unrelated release tags and multiple prior versions', () => {
  assert.deepEqual(decideRelease('1.1.0', '1.0.9', ['not-an-extension', 'v1.0.9', 'v1.0.10']), {
    release: true, version: '1.1.0', tag: 'v1.1.0',
  });
});

test('a decreased version or an older released version fails', () => {
  assert.throws(() => decideRelease('1.0.2', '1.0.3', []), /decreased/);
  assert.throws(() => decideRelease('1.0.9', '1.0.8', ['v1.0.10']), /older than released/);
});

test('invalid versions fail without publishing', () => {
  assert.throws(() => decideRelease('next', '1.0.3', []), /Invalid extension version/);
  assert.throws(() => decideRelease('1.0.4', 'old', []), /Invalid extension version/);
});

test('reusing an already released version fails even if the previous commit differs', () => {
  assert.throws(() => decideRelease('1.0.4', '1.0.3', ['v1.0.4']), /already been released/);
});
