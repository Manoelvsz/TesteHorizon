
function EmptyState({ onAddClick }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-slate-300 bg-white/60 px-6 py-16 text-center backdrop-blur-sm">
      <svg className="h-12 w-12 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
      <p className="text-lg font-medium text-slate-700">Nenhuma tarefa ainda</p>
      <p className="text-sm text-slate-500">Crie sua primeira tarefa para começar.</p>
      <button
        onClick={onAddClick}
        className="mt-2 rounded-full bg-indigo-600 px-5 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
      >
        + Criar tarefa
      </button>
    </div>
  );
}

export default EmptyState;