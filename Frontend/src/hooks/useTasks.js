// src/hooks/useTasks.js
import { useState, useEffect, useCallback } from "react";
import * as taskService from "../services/api";

// Hook customizado: centraliza estado e lógica das tarefas. Qualquer componente que precisar de tarefas usa este hook.

export function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Busca a lista de tarefas no backend, useCallback evita recriar essa função a cada renderização.
  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await taskService.getTasks();
      setTasks(data);
    } catch (err) {
      setError("Não foi possível carregar as tarefas. Verifique se o servidor está rodando.");
    } finally {
      setLoading(false);
    }
  }, []);

  // Ao montar o hook pela primeira vez, já busca as tarefas.
  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const createTask = useCallback(async (data) => {
    try {
      const newTask = await taskService.createTask(data);
      setTasks((current) => [...current, newTask]);
      return { success: true };
    } catch (err) {
      return { success: false, message: extractErrorMessage(err, "Erro ao criar tarefa.") };
    }
  }, []);

  const updateTask = useCallback(async (id, data) => {
    try {
      const updated = await taskService.updateTask(id, data);
      setTasks((current) => current.map((task) => (task.id === updated.id ? updated : task)));
      return { success: true };
    } catch (err) {
      return { success: false, message: extractErrorMessage(err, "Erro ao atualizar tarefa.") };
    }
  }, []);

  const deleteTask = useCallback(async (id) => {
    try {
      await taskService.deleteTask(id);
      setTasks((current) => current.filter((task) => task.id !== id));
      return { success: true };
    } catch (err) {
      return { success: false, message: extractErrorMessage(err, "Erro ao excluir tarefa.") };
    }
  }, []);

  return { tasks, loading, error, loadTasks, createTask, updateTask, deleteTask };
}

// Função auxiliar: tenta extrair a mensagem de erro que o backend enviou, caso exista. Se não conseguir, usa uma mensagem genérica de fallback.

function extractErrorMessage(err, fallback) {
  return err.response?.data?.error || fallback;
}