
function Header({ onAddClick }) {
  return (
    <header className="mx-auto flex max-w-2xl items-center justify-between px-4 pt-10">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-800">Minhas Tarefas</h1>
        <p className="mt-1 text-sm text-slate-500">Organize seu dia com clareza</p>
      </div>

      <button
        onClick={onAddClick}
        className="flex items-center gap-2 rounded-full bg-slate-800 px-5 py-2.5 font-medium text-white
          shadow-lg shadow-indigo-600/25 transition hover:-translate-y-0.5 hover:bg-slate-900 hover:bg-indigo-700 hover:shadow-xl
          hover:shadow-indigo-600/30 active:translate-y-0"
      >
        <span className="text-lg leading-none">+</span>
        Nova tarefa
      </button>
    </header>
  );
}

export default Header;