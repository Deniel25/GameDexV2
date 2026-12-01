import type { Game } from '../types';

interface GameStatsProps {
  games: Game[];
}

export function GameStats({ games }: GameStatsProps) {
  const total = games.length;
  const pending = games.filter((g) => g.status === 'pendiente').length;
  const playing = games.filter((g) => g.status === 'jugando').length;
  const completed = games.filter((g) => g.status === 'completado').length;

  const cards = [
    {
      label: 'Total de juegos',
      value: total,
      accentText: 'text-red-400',
      borderClass: 'border-[#3B2525]',
      barClass: 'bg-red-500',
    },
    {
      label: 'Pendientes',
      value: pending,
      accentText: 'text-amber-400',
      borderClass: 'border-amber-500/25',
      barClass: 'bg-amber-400',
    },
    {
      label: 'Jugando',
      value: playing,
      accentText: 'text-cyan-400',
      borderClass: 'border-cyan-500/25',
      barClass: 'bg-cyan-400',
    },
    {
      label: 'Completados',
      value: completed,
      accentText: 'text-emerald-400',
      borderClass: 'border-emerald-500/25',
      barClass: 'bg-emerald-400',
    },
  ];

  return (
    <section aria-label="Estadísticas de la biblioteca">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {cards.map((card) => (
          <div
            key={card.label}
            className={`relative overflow-hidden rounded-xl border ${card.borderClass} bg-[#1C1313] px-4 py-3.5 sm:px-5 sm:py-4`}
          >
            <div className={`absolute inset-x-0 top-0 h-0.5 ${card.barClass} opacity-80`} aria-hidden="true" />
            <p className="text-xs font-medium text-[#C2AEAE] sm:text-sm">
              {card.label}
            </p>
            <p
              className={`mt-1.5 font-display text-2xl font-bold tabular-nums sm:text-3xl ${card.accentText}`}
            >
              {card.value}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
