function Header({ onAddClick }) {
  return (
    <header className="shrink-0 bg-slate-50">
      <div className="mx-auto flex max-w-2xl flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-800">Minhas Tarefas</h1>
          <p className="mt-1 text-sm text-slate-500">Organize seu dia com clareza</p>
        </div>

        <button
          onClick={onAddClick}
          className="flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-slate-800 px-5 py-2.5 font-medium text-white
            shadow-lg shadow-slate-800/20 transition hover:-translate-y-0.5 hover:bg-slate-900 hover:shadow-xl
            active:translate-y-0 sm:w-auto"
        >
          <span className="text-lg leading-none">+</span>
          Nova tarefa
        </button>
      </div>
    </header>
  );
}

export default Header;