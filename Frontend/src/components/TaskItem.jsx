import { useState, useEffect } from "react";

function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const [confirming, setConfirming] = useState(false);

  // Se a pessoa não confirmar em alguns segundos a exclusão da tarefa, volta ao estado normal
  useEffect(() => {
    if (!confirming) return;
    const timer = setTimeout(() => setConfirming(false), 4000);
    return () => clearTimeout(timer);
  }, [confirming]);

  return (
    <li
      className={`flex items-start justify-between gap-4 rounded-lg border bg-white/90 p-4 shadow-sm backdrop-blur-sm
        transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md
        ${task.completed ? "border-slate-200 opacity-60" : "border-slate-200"}`}
    >
      <div className="flex flex-1 items-start gap-3">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task)}
          className="mt-1 h-5 w-5 cursor-pointer accent-teal-700"
        />
        <div>
          <h3 className={`font-medium text-slate-800 ${task.completed ? "line-through" : ""}`}>
            {task.title}
          </h3>
          {task.description && (
            <p className="mt-1 text-sm text-slate-500">{task.description}</p>
          )}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        {!confirming ? (
          <>
            <button
              onClick={() => onEdit(task)}
              className="rounded-md px-3 py-1 text-sm text-teal-700 transition hover:bg-teal-50"
            >
              Editar
            </button>
            <button
              onClick={() => setConfirming(true)}
              className="rounded-md px-3 py-1 text-sm text-red-600 transition hover:bg-red-50"
            >
              Excluir
            </button>
          </>
        ) : (
          <div className="flex items-center gap-2 animate-[fadeIn_0.15s_ease-out]">
            <span className="text-sm text-slate-500">Confirmar?</span>
            <button
              onClick={() => onDelete(task.id)}
              className="rounded-md bg-red-600 px-3 py-1 text-sm font-medium text-white transition hover:bg-red-700"
            >
              Sim
            </button>
            <button
              onClick={() => setConfirming(false)}
              className="rounded-md px-3 py-1 text-sm text-slate-500 transition hover:bg-slate-100"
            >
              Não
            </button>
          </div>
        )}
      </div>
    </li>
  );
}

export default TaskItem;