
const taskRepository = require("../models/tasks.model");

/**
 * Controller responsável por intermediar as requisições HTTP
 * e as operações realizadas pelo TaskRepository.
 */

class TaskController {
  list(req, res) {
    const tasks = taskRepository.findAll();
    res.json(tasks);
  }

  getById(req, res) {
    const task = taskRepository.findById(req.params.id);
    res.json(task);
  }

  create(req, res) {
    const { title, description } = req.body;
    const task = taskRepository.create(title, description);
    res.status(201).json(task);
  }

  update(req, res) {
    const task = taskRepository.update(req.params.id, req.body);
    res.json(task);
  }

  remove(req, res) {
    taskRepository.delete(req.params.id);
    res.status(204).send();
  }
}

module.exports = new TaskController();