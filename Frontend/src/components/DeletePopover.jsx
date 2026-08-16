import { useEffect, useRef, useState } from "react";

function DeletePopover({ onConfirm, onCancel }) {
  const popoverRef = useRef(null);
  // Decide se o popover abre para cima ou para baixo, conforme o espaço disponível na tela no momento em que aparece.
 
  const [openUpward, setOpenUpward] = useState(false);

  useEffect(() => {
    if (popoverRef.current) {
      const rect = popoverRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;

      // Se sobrar menos de 20px embaixo do popover, ele não coube, então mandamos abrir para cima na próxima renderização.
      if (spaceBelow < 20) {
        setOpenUpward(true);
      }
    }
  }, []);

  useEffect(() => {
    function handleClickOutside(event) {
      if (popoverRef.current && !popoverRef.current.contains(event.target)) {
        onCancel();
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onCancel]);

  return (
    <div
      ref={popoverRef}
      className={`absolute right-0 z-20 w-52 rounded-xl border border-slate-200 bg-white p-3 shadow-xl
        animate-[popIn_0.12s_ease-out]
        ${openUpward ? "bottom-full mb-2 origin-bottom-right" : "top-full mt-2 origin-top-right"}`}
    >
      {/* A "seta" muda de lado conforme a direção de abertura */}
      <div
        className={`absolute right-4 h-3 w-3 rotate-45 border-slate-200 bg-white
          ${openUpward ? "-bottom-1.5 border-b border-r" : "-top-1.5 border-l border-t"}`}
      />

      <p className="relative text-sm text-slate-700">Excluir esta tarefa?</p>
      <div className="relative mt-3 flex justify-end gap-2">
        <button
          onClick={onCancel}
          className="rounded-md px-3 py-1 text-sm text-slate-500 transition hover:bg-slate-100"
        >
          Cancelar
        </button>
        <button
          onClick={onConfirm}
          className="rounded-md bg-red-600 px-3 py-1 text-sm font-medium text-white transition hover:bg-red-700"
        >
          Excluir
        </button>
      </div>
    </div>
  );
}

export default DeletePopover;