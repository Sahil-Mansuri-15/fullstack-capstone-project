const test = require('node:test');
const assert = require('node:assert');

test('app module loads and exports an express app', () => {
  const app = require('./app');
  assert.strictEqual(typeof app, 'function');
  assert.strictEqual(typeof app.use, 'function');
});
