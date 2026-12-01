import { Search, X } from 'lucide-react';
import type { StatusFilter } from '../types';

interface FilterBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedGenre: string;
  onGenreChange: (value: string) => void;
  selectedPlatform: string;
  onPlatformChange: (value: string) => void;
  selectedStatus: StatusFilter;
  onStatusChange: (value: StatusFilter) => void;
  genres: string[];
  platforms: string[];
  hasActiveFilters: boolean;
  onClearFilters: () => void;
}

const STATUS_OPTIONS: { value: StatusFilter; label: string; activeClass: string }[] = [
  {
    value: 'todos',
    label: 'Todos',
    activeClass: 'bg-red-600 text-white border-red-500 shadow-sm',
  },
  {
    value: 'pendiente',
    label: 'Pendiente',
    activeClass: 'bg-amber-500/20 text-amber-300 border-amber-400/60',
  },
  {
    value: 'jugando',
    label: 'Jugando',
    activeClass: 'bg-cyan-500/20 text-cyan-300 border-cyan-400/60',
  },
  {
    value: 'completado',
    label: 'Completado',
    activeClass: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/60',
  },
];

export function FilterBar({
  searchQuery,
  onSearchChange,
  selectedGenre,
  onGenreChange,
  selectedPlatform,
  onPlatformChange,
  selectedStatus,
  onStatusChange,
  genres,
  platforms,
  hasActiveFilters,
  onClearFilters,
}: FilterBarProps) {
  return (
    <section
      aria-label="Búsqueda y filtros"
      className="rounded-xl border border-[#332121] bg-[#1A1212] p-4 sm:p-5"
    >
      <div className="flex flex-col gap-3.5">
        {/* Buscador principal */}
        <div className="relative flex items-center">
          <Search
            className="pointer-events-none absolute left-3.5 h-5 w-5 text-[#9F8A8A]"
            aria-hidden="true"
          />
          <label htmlFor="game-search" className="sr-only">
            Buscar videojuego por nombre
          </label>
          <input
            id="game-search"
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Buscar videojuego..."
            className="min-h-[44px] w-full rounded-lg border border-[#3B2727] bg-[#120D0D] pl-11 pr-12 text-base text-[#FAF5F5] placeholder:text-[#8E7A7A] transition-colors duration-150 focus:border-red-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500/40"
          />
          {searchQuery.length > 0 && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Limpiar búsqueda"
              className="absolute right-1 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md text-[#B8A2A2] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-red-500"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Selectores y filtro rápido de estado */}
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:flex lg:flex-wrap lg:items-center">
            <div className="min-w-0">
              <label htmlFor="genre-filter" className="sr-only">
                Filtrar por género
              </label>
              <select
                id="genre-filter"
                value={selectedGenre}
                onChange={(e) => onGenreChange(e.target.value)}
                className="min-h-[44px] w-full rounded-lg border border-[#3B2727] bg-[#120D0D] px-3.5 py-2 text-base text-[#F5EFEF] transition-colors duration-150 focus:border-red-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500/40 sm:text-sm lg:w-52"
              >
                <option value="todos">Todos los géneros</option>
                {genres.map((genre) => (
                  <option key={genre} value={genre}>
                    Género: {genre}
                  </option>
                ))}
              </select>
            </div>

            <div className="min-w-0">
              <label htmlFor="platform-filter" className="sr-only">
                Filtrar por plataforma
              </label>
              <select
                id="platform-filter"
                value={selectedPlatform}
                onChange={(e) => onPlatformChange(e.target.value)}
                className="min-h-[44px] w-full rounded-lg border border-[#3B2727] bg-[#120D0D] px-3.5 py-2 text-base text-[#F5EFEF] transition-colors duration-150 focus:border-red-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500/40 sm:text-sm lg:w-56"
              >
                <option value="todos">Todas las plataformas</option>
                {platforms.map((platform) => (
                  <option key={platform} value={platform}>
                    Plataforma: {platform}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between lg:justify-end">
            <div
              role="group"
              aria-label="Filtrar por estado"
              className="grid grid-cols-2 gap-1.5 rounded-lg border border-[#332121] bg-[#120D0D] p-1 sm:flex sm:flex-wrap"
            >
              {STATUS_OPTIONS.map((opt) => {
                const isActive = selectedStatus === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => onStatusChange(opt.value)}
                    aria-pressed={isActive}
                    className={`min-h-[44px] rounded-md border px-3 py-1.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-red-500 whitespace-nowrap ${
                      isActive
                        ? opt.activeClass
                        : 'border-transparent text-[#B8A2A2] hover:bg-[#231717] hover:text-[#FAF5F5]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={onClearFilters}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-[#422B2B] bg-[#241717] px-3.5 py-2 text-sm font-medium text-[#E5D3D3] transition-colors duration-150 hover:border-red-500/50 hover:text-white focus-visible:outline-2 focus-visible:outline-red-500 whitespace-nowrap shrink-0"
              >
                <X className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Limpiar filtros</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
