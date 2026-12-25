import test from 'node:test';
import assert from 'node:assert/strict';
import { fingerprint, maskSecrets } from './fingerprint.js';

test('ignores folder and line number', () => {
  const a = 'TypeError: x is undefined\n at getUser (C:\\app\\src\\user.js:42:18)';
  const b = 'TypeError: x is undefined\n at getUser (D:\\work\\src\\user.js:7:3)';
  assert.equal(fingerprint(a), fingerprint(b));
});

test('keeps status codes different', () => {
  assert.notEqual(fingerprint('Error: status 404'), fingerprint('Error: status 500'));
});

test('hides passwords', () => {
  assert.ok(!maskSecrets('password=abc123').includes('abc123'));
});

test('hides secrets in env and JSON formats', () => {
  for (const text of ['JWT_SECRET=abc123', 'DB_PASSWORD=abc123', '{"password":"abc123"}']) {
    assert.ok(!maskSecrets(text).includes('abc123'));
  }
});

test('hides hyphenated API keys', () => {
  for (const text of ['X-API-Key: abc123', 'api-key=abc123']) {
    assert.ok(!maskSecrets(text).includes('abc123'));
  }
});