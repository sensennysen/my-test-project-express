const test = require("node:test");
const assert = require("node:assert/strict");

const taskService = require("../src/services/taskService");

test("listTasks returns an array", () => {
  const items = taskService.listTasks();

  assert.equal(Array.isArray(items), true);
  assert.ok(items.length >= 2);
});

test("getTaskById returns undefined for missing ids", () => {
  const item = taskService.getTaskById("999");

  assert.equal(item, undefined);
});

test("createTask adds a new task with defaults", () => {
  const created = taskService.createTask({
    title: "Draft edge cases"
  });

  assert.equal(created.status, "todo");
  assert.equal(created.priority, "medium");
});
