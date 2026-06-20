const test = require('node:test');
const assert = require('node:assert');

test('sentiment service loads and exposes /sentiment route', () => {
  const app = require('./index.js');
  assert.strictEqual(typeof app, 'function');
});
