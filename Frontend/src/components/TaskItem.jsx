import { useState } from "react";
import DeletePopover from "./DeletePopover";

function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const [confirming, setConfirming] = useState(false);

  return (
    <li
      className={`flex items-start justify-between gap-3 rounded-lg border bg-white p-4 shadow-sm
        transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md
        ${task.completed ? "border-slate-200 opacity-60" : "border-slate-200"}`}
    >
      <div className="flex min-w-0 flex-1 items-start gap-3">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task)}
          className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-teal-700"
        />
        <div className="min-w-0">
          <h3 className={`break-all font-medium text-slate-800 ${task.completed ? "line-through" : ""}`}>
            {task.title}
          </h3>
          {task.description && (
            <p className="mt-1 break-all text-sm text-slate-500">{task.description}</p>
          )}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <button
          onClick={() => onEdit(task)}
          className="rounded-md px-3 py-1 text-sm text-teal-700 transition hover:bg-teal-50"
        >
          Editar
        </button>

        {/* "relative" aqui é o que ancora o popover — ele é posicionado
            em relação a este container, não à tela inteira. */}
        <div className="relative">
          <button
            onClick={() => setConfirming((current) => !current)}
            aria-label="Excluir tarefa"
            className="rounded-md p-1.5 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M6 7h12M9.5 7V5a1.5 1.5 0 011.5-1.5h2A1.5 1.5 0 0114.5 5v2M7.5 7l.7 12.1A2 2 0 0010.2 21h3.6a2 2 0 002-1.9L16.5 7M10 11v6M14 11v6" />
            </svg>
          </button>

          {confirming && (
            <DeletePopover
              onConfirm={() => {
                onDelete(task.id);
                setConfirming(false);
              }}
              onCancel={() => setConfirming(false)}
            />
          )}
        </div>
      </div>
    </li>
  );
}

export default TaskItem;