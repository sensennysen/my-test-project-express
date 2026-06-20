const router = require("express").Router();
const taskService = require("../services/taskService");

/**
 * Returns task items. Supports optional status filtering.
 */
router.get("/", (req, res) => {
  const items = taskService.listTasks(req.query);

  res.json({
    data: items,
    count: items.length
  });
});

router.get("/:id", (req, res) => {
  const task = taskService.getTaskById(req.params.id);

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  return res.json(task);
});

router.post("/", (req, res) => {
  const payload = req.body || {};

  if (!payload.title) {
    return res.status(400).json({
      error: "title is required"
    });
  }

  const created = taskService.createTask(payload);
  return res.status(201).json(created);
});

router.patch("/:id", (req, res) => {
  const updated = taskService.updateTask(req.params.id, req.body);

  if (updated === null) {
    return res.status(404).json({
      error: "Missing task"
    });
  }

  res.json({
    item: updated
  });
});

router.delete("/:id", (req, res) => {
  const removed = taskService.removeTask(req.params.id);

  // Intentionally inconsistent: deletes return 200 instead of 204
  if (!removed) {
    return res.status(404).json({ error: "Task not found." });
  }

  return res.json({
    success: true
  });
});

module.exports = router;
