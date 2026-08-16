// src/pages/TaskListPage.jsx
import { useState } from "react";
import { useTasks } from "../hooks/useTasks";
import Header from "../components/Header";
import TaskList from "../components/TaskList";
import TaskForm from "../components/TaskForm";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import EmptyState from "../components/EmptyState";

function TaskListPage() {
  const { tasks, loading, error, loadTasks, createTask, updateTask, deleteTask } = useTasks();

  const [formOpen, setFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  function openCreateForm() {
    setEditingTask(null);
    setFormOpen(true);
  }

  function openEditForm(task) {
    setEditingTask(task);
    setFormOpen(true);
  }

  function closeForm() {
    setFormOpen(false);
    setEditingTask(null);
  }

  async function handleSave(data) {
    const result = editingTask
      ? await updateTask(editingTask.id, data)
      : await createTask(data);

    if (result.success) closeForm();
    return result;
  }

  function handleToggle(task) {
    updateTask(task.id, { completed: !task.completed });
  }

  return (
    // h-screen + flex-col: a página inteira tem a altura exata da tela,
    // dividida em duas partes (header de tamanho natural + área de scroll).
    <div className="flex h-screen flex-col bg-slate-50">
      <Header onAddClick={openCreateForm} />

      {/* flex-1 faz esta área ocupar todo o espaço restante depois do header;
          overflow-y-auto é o que cria o scroll PRÓPRIO dela, isolado do resto. */}
      <main className="flex-1 overflow-y-auto px-4 py-8">
        <div className="mx-auto max-w-2xl">
          {loading && <LoadingSpinner />}
          {!loading && error && <ErrorMessage message={error} onRetry={loadTasks} />}
          {!loading && !error && tasks.length === 0 && <EmptyState onAddClick={openCreateForm} />}
          {!loading && !error && tasks.length > 0 && (
            <TaskList
              tasks={tasks}
              onToggle={handleToggle}
              onDelete={deleteTask}
              onEdit={openEditForm}
            />
          )}
        </div>
      </main>

      {formOpen && (
        <TaskForm task={editingTask} onSave={handleSave} onCancel={closeForm} />
      )}
    </div>
  );
}

export default TaskListPage;