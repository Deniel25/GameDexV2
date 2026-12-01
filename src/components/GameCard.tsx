import { useState } from 'react';
import { Gamepad2 } from 'lucide-react';
import type { Game, GameStatus } from '../types';

interface GameCardProps {
  game: Game;
  onStatusChange: (gameId: string, newStatus: GameStatus) => void;
}

const STATUS_BUTTONS: {
  value: GameStatus;
  label: string;
  activeClasses: string;
  dotClasses: string;
  textAccent: string;
}[] = [
  {
    value: 'pendiente',
    label: 'Pendiente',
    activeClasses:
      'border-amber-400/75 bg-amber-500/15 text-amber-200 shadow-sm',
    dotClasses: 'border-amber-400 bg-amber-400',
    textAccent: 'text-amber-300',
  },
  {
    value: 'jugando',
    label: 'Jugando',
    activeClasses:
      'border-cyan-400/75 bg-cyan-500/15 text-cyan-200 shadow-sm',
    dotClasses: 'border-cyan-400 bg-cyan-400',
    textAccent: 'text-cyan-300',
  },
  {
    value: 'completado',
    label: 'Completado',
    activeClasses:
      'border-emerald-400/75 bg-emerald-500/15 text-emerald-200 shadow-sm',
    dotClasses: 'border-emerald-400 bg-emerald-400',
    textAccent: 'text-emerald-300',
  },
];

export function GameCard({ game, onStatusChange }: GameCardProps) {
  const [imgError, setImgError] = useState(false);

  const currentMeta =
    STATUS_BUTTONS.find((s) => s.value === game.status) ?? STATUS_BUTTONS[0];

  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-[#342222] bg-[#1B1313] transition-colors duration-150 hover:border-red-500/45">
      {/* Contenedor de portada con proporción consistente y ambient blur */}
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#2D1D1D] bg-[#130D0D]">
        {!imgError ? (
          <>
            <img
              src={game.cover}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full scale-125 select-none object-cover opacity-45 blur-2xl"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#130D0D]/80 via-[#130D0D]/20 to-[#130D0D]/30"
              aria-hidden="true"
            />
            <img
              src={game.cover}
              alt={`Portada de ${game.name}`}
              loading="lazy"
              onError={() => setImgError(true)}
              className="relative z-10 h-full w-full object-contain p-2.5 drop-shadow-[0_10px_22px_rgba(0,0,0,0.7)] transition-transform duration-200 group-hover:scale-[1.02]"
            />
          </>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#281616] to-[#140D0D] p-4 text-center">
            <Gamepad2 className="h-9 w-9 text-red-400/75" aria-hidden="true" />
            <span className="line-clamp-2 text-sm font-medium text-[#E5D3D3]">
              {game.name}
            </span>
          </div>
        )}
      </div>

      {/* Información y controles de estado */}
      <div className="flex min-w-0 flex-1 flex-col p-4">
        <div className="min-w-0">
          <h3
            title={game.name}
            className="font-display min-h-[3.1rem] min-w-0 break-words text-lg font-semibold leading-snug text-[#FAF5F5] line-clamp-2"
          >
            {game.name}
          </h3>

          <div className="mt-1.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-[#C2AEAE]">
            <span>{game.genre}</span>
            <span aria-hidden="true">·</span>
            <span>{game.platform}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{game.year}</span>
          </div>
        </div>

        <div className="mt-auto pt-4">
          <div className="mb-2 flex items-center justify-between gap-2 text-xs">
            <span className="font-medium text-[#A48F8F]">Estado:</span>
            <span className={`font-semibold ${currentMeta.textAccent}`}>
              {currentMeta.label}
            </span>
          </div>

          <div
            role="radiogroup"
            aria-label={`Estado de ${game.name}`}
            className="flex flex-col gap-1.5"
          >
            {STATUS_BUTTONS.map((option) => {
              const isSelected = game.status === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => onStatusChange(game.id, option.value)}
                  className={`flex min-h-[42px] w-full items-center gap-2.5 rounded-lg border px-3 py-2 text-left text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-red-500 ${
                    isSelected
                      ? option.activeClasses
                      : 'border-[#312020] bg-[#150E0E] text-[#BCA8A8] hover:border-[#4B3131] hover:bg-[#221616] hover:text-[#FAF5F5]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      isSelected
                        ? option.dotClasses
                        : 'border-[#6D5656] bg-transparent'
                    }`}
                  >
                    {isSelected && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#120D0D]" />
                    )}
                  </span>
                  <span className="truncate">{option.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </article>
  );
}
