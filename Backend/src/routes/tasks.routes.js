const express = require("express");
const router = express.Router();
const taskController = require("../controllers/tasks.controller");
/**
 * Define as rotas da API de tarefas.
 * Cada rota direciona a requisição para o método correspondente do controller.
 */
router.get("/", taskController.list);
router.get("/:id", taskController.getById);
router.post("/", taskController.create);
router.put("/:id", taskController.update);
router.delete("/:id", taskController.remove);

module.exports = router;