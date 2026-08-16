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

  // Controla se o modal está aberto e, se for edição, qual tarefa está sendo editada.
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
    <div className="min-h-screen pb-16">
      <Header onAddClick={openCreateForm} />

      <main className="mx-auto mt-8 max-w-2xl px-4">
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
      </main>

      {formOpen && (
        <TaskForm task={editingTask} onSave={handleSave} onCancel={closeForm} />
      )}
    </div>
  );
}

export default TaskListPage;