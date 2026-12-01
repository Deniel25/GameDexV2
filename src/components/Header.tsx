import { Gamepad2, RotateCcw } from 'lucide-react';

interface HeaderProps {
  hasCustomProgress: boolean;
  onRequestReset: () => void;
}

export function Header({ hasCustomProgress, onRequestReset }: HeaderProps) {
  return (
    <header className="border-b border-[#332121] bg-[#181010]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex items-start gap-3.5 min-w-0">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-red-600 to-rose-700 text-white shadow-sm ring-1 ring-red-400/30">
            <Gamepad2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h1 className="font-display text-2xl font-bold tracking-tight text-[#FAF5F5] sm:text-3xl">
              GameDex
            </h1>
            <p className="mt-0.5 text-sm leading-relaxed text-[#C8B4B4]">
              Tu catálogo personal para organizar tu biblioteca y registrar el progreso de cada videojuego.
            </p>
          </div>
        </div>

        <div className="shrink-0">
          <button
            type="button"
            onClick={onRequestReset}
            disabled={!hasCustomProgress}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-red-500/35 bg-red-950/35 px-4 py-2 text-sm font-semibold text-red-200 transition-colors duration-150 hover:border-red-400/60 hover:bg-red-900/45 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500 disabled:cursor-not-allowed disabled:border-[#332121] disabled:bg-[#1E1515] disabled:text-[#7E6B6B] sm:w-auto whitespace-nowrap"
          >
            <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Restablecer progreso</span>
          </button>
        </div>
      </div>
    </header>
  );
}
