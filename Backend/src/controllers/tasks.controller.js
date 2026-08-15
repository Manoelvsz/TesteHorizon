const taskRepository = require("../models/tasks.model");

function getAllTasks(_req, res) {
  res.json(taskRepository.findAll());
}

function getTaskById(req, res) {
  const task = taskRepository.findById(Number(req.params.id));

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  return res.json(task);
}

function createTask(req, res) {
  const { title, description } = req.body;

  if (typeof title !== "string" || title.trim() === "") {
    return res.status(400).json({ message: "Title is required" });
  }

  const task = taskRepository.create(title.trim(), description);
  return res.status(201).json(task);
}

function updateTask(req, res) {
  const { title, description, completed } = req.body;
  const task = taskRepository.update(Number(req.params.id), {
    title,
    description,
    completed,
  });

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  return res.json(task);
}

function deleteTask(req, res) {
  const deleted = taskRepository.delete(Number(req.params.id));

  if (!deleted) {
    return res.status(404).json({ message: "Task not found" });
  }

  return res.status(204).send();
}

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
};
