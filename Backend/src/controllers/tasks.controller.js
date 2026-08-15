
const taskRepository = require("../models/tasks.model");
const { AppError } = require("../middlewares/errorHandler");

/**
 * Controller responsável por intermediar as requisições HTTP
 * e as operações realizadas pelo TaskRepository.
 */

class TaskController {
  list(req, res) {
    const tasks = taskRepository.findAll();
    res.json(tasks);
  }

  getById(req, res, next) {
    const task = taskRepository.findById(req.params.id);

    if (!task) {
      return next(new AppError("Tarefa não encontrada", 404));
    }

    res.json(task);
  }

  create(req, res, next) {
    const { title, description } = req.body;

    if (!title || title.trim() === "") {
      return next(new AppError("O título é obrigatório", 400));
    }

    const task = taskRepository.create(title, description);
    res.status(201).json(task);
  }

  update(req, res, next) {
    const { title } = req.body;

    if (title !== undefined && title.trim() === "") {
      return next(new AppError("O título não pode ser vazio", 400));
    }

    const task = taskRepository.update(req.params.id, req.body);

    if (!task) {
      return next(new AppError("Tarefa não encontrada", 404));
    }

    res.json(task);
  }

  remove(req, res, next) {
    const removed = taskRepository.delete(req.params.id);

    if (!removed) {
      return next(new AppError("Tarefa não encontrada", 404));
    }

    res.status(204).send();
  }
}

module.exports = new TaskController();