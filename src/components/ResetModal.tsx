import { useEffect, useRef } from 'react';
import { AlertTriangle } from 'lucide-react';

interface ResetModalProps {
  isOpen: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export function ResetModal({ isOpen, onCancel, onConfirm }: ResetModalProps) {
  const cancelBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    cancelBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCancel();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onCancel]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reset-modal-title"
      aria-describedby="reset-modal-description"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-md rounded-xl border border-[#472B2B] bg-[#1E1414] p-5 shadow-2xl sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-500/15 text-red-400">
            <AlertTriangle className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h2
              id="reset-modal-title"
              className="font-display text-lg font-bold text-[#FAF5F5]"
            >
              Restablecer progreso
            </h2>
            <p
              id="reset-modal-description"
              className="mt-1.5 text-sm leading-relaxed text-[#C8B4B4]"
            >
              ¿Quieres devolver los 15 videojuegos de tu catálogo a su estado inicial (Pendiente)? Esta acción no se puede deshacer.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
          <button
            ref={cancelBtnRef}
            type="button"
            onClick={onCancel}
            className="min-h-[44px] rounded-lg border border-[#3E2A2A] bg-[#261919] px-4 py-2 text-sm font-semibold text-[#EAD9D9] transition-colors hover:bg-[#312121] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="min-h-[44px] rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-red-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400"
          >
            Sí, restablecer
          </button>
        </div>
      </div>
    </div>
  );
}
