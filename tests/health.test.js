const test = require("node:test");
const assert = require("node:assert/strict");

const { createApp } = require("../src/app");

test("createApp returns an express app function", () => {
  const app = createApp();

  assert.equal(typeof app, "function");
  assert.equal(typeof app.use, "function");
});
