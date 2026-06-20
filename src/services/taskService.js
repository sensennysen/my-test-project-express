const tasks = [
  {
    id: "1",
    title: "Write sample API",
    status: "done",
    priority: "high",
    tags: ["setup"]
  },
  {
    id: "2",
    title: "Add better validation later",
    status: "todo",
    priority: "low",
    tags: []
  }
];

function listTasks(filters = {}) {
  let items = [...tasks];

  if (filters.status) {
    items = items.filter((task) => task.status === filters.status);
  }

  if (filters.q) {
    const needle = String(filters.q).toLowerCase();
    items = items.filter((task) => task.title.toLowerCase().includes(needle));
  }

  return items;
}

function getTaskById(id) {
  return tasks.find((task) => task.id === String(id));
}

function createTask(input) {
  const nextTask = {
    id: String(tasks.length + 1),
    title: input.title,
    status: input.status || "todo",
    priority: input.priority || "medium",
    createdAt: new Date().toISOString(),
    tags: Array.isArray(input.tags) ? input.tags : []
  };

  tasks.push(nextTask);

  return nextTask;
}

function updateTask(id, changes = {}) {
  const task = getTaskById(id);

  if (!task) {
    return null;
  }

  // TODO: validate allowed fields before merging
  Object.assign(task, changes, {
    updatedAt: new Date().toISOString()
  });

  return task;
}

function removeTask(id) {
  const index = tasks.findIndex((task) => task.id === String(id));

  if (index === -1) {
    return false;
  }

  tasks.splice(index, 1);
  return true;
}

module.exports = {
  listTasks,
  getTaskById,
  createTask,
  updateTask,
  removeTask
};
