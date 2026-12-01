import { useCallback, useMemo, useState } from 'react';
import { FilterX } from 'lucide-react';
import { FilterBar } from './components/FilterBar';
import { GameCard } from './components/GameCard';
import { GameStats } from './components/GameStats';
import { Header } from './components/Header';
import { ResetModal } from './components/ResetModal';
import { INITIAL_GAMES } from './data/initialGames';
import type { GameStatus, ProgressMap, StatusFilter } from './types';
import {
  clearGameDexProgress,
  loadProgress,
  mergeGamesWithProgress,
  normalizeText,
  saveProgress,
} from './utils/storage';

export default function App() {
  const [progress, setProgress] = useState<ProgressMap>(() => loadProgress());
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('todos');
  const [selectedPlatform, setSelectedPlatform] = useState('todos');
  const [selectedStatus, setSelectedStatus] = useState<StatusFilter>('todos');
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);

  const games = useMemo(
    () => mergeGamesWithProgress(INITIAL_GAMES, progress),
    [progress]
  );

  const genres = useMemo(
    () =>
      Array.from(new Set(INITIAL_GAMES.map((g) => g.genre))).sort((a, b) =>
        a.localeCompare(b, 'es')
      ),
    []
  );

  const platforms = useMemo(
    () =>
      Array.from(new Set(INITIAL_GAMES.map((g) => g.platform))).sort((a, b) =>
        a.localeCompare(b, 'es')
      ),
    []
  );

  const filteredGames = useMemo(() => {
    const normalizedQuery = normalizeText(searchQuery);

    return games.filter((game) => {
      if (normalizedQuery) {
        const normalizedTitle = normalizeText(game.name);
        if (!normalizedTitle.includes(normalizedQuery)) {
          return false;
        }
      }
      if (selectedGenre !== 'todos' && game.genre !== selectedGenre) {
        return false;
      }
      if (selectedPlatform !== 'todos' && game.platform !== selectedPlatform) {
        return false;
      }
      if (selectedStatus !== 'todos' && game.status !== selectedStatus) {
        return false;
      }
      return true;
    });
  }, [games, searchQuery, selectedGenre, selectedPlatform, selectedStatus]);

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    selectedGenre !== 'todos' ||
    selectedPlatform !== 'todos' ||
    selectedStatus !== 'todos';

  const hasCustomProgress = useMemo(
    () => games.some((game) => game.status !== 'pendiente'),
    [games]
  );

  const handleStatusChange = useCallback(
    (gameId: string, newStatus: GameStatus) => {
      setProgress((prev) => {
        const next: ProgressMap = { ...prev, [gameId]: newStatus };
        saveProgress(next);
        return next;
      });
    },
    []
  );

  const handleClearFilters = useCallback(() => {
    setSearchQuery('');
    setSelectedGenre('todos');
    setSelectedPlatform('todos');
    setSelectedStatus('todos');
  }, []);

  const handleConfirmReset = useCallback(() => {
    clearGameDexProgress();
    setProgress({});
    setIsResetModalOpen(false);
  }, []);

  return (
    <div className="min-h-screen bg-[#120D0D] text-[#F5EFEF]">
      <Header
        hasCustomProgress={hasCustomProgress}
        onRequestReset={() => setIsResetModalOpen(true)}
      />

      <main className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <GameStats games={games} />

        <FilterBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedGenre={selectedGenre}
          onGenreChange={setSelectedGenre}
          selectedPlatform={selectedPlatform}
          onPlatformChange={setSelectedPlatform}
          selectedStatus={selectedStatus}
          onStatusChange={setSelectedStatus}
          genres={genres}
          platforms={platforms}
          hasActiveFilters={hasActiveFilters}
          onClearFilters={handleClearFilters}
        />

        <section aria-label="Catálogo de videojuegos">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-display text-xl font-semibold text-[#FAF5F5]">
              Mis videojuegos
            </h2>
            <p className="text-sm tabular-nums text-[#B8A2A2]">
              Mostrando {filteredGames.length} de {games.length}
            </p>
          </div>

          {filteredGames.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredGames.map((game) => (
                <GameCard
                  key={game.id}
                  game={game}
                  onStatusChange={handleStatusChange}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-xl border border-[#332121] bg-[#1A1212] px-6 py-14 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/15 text-red-400">
                <FilterX className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-[#FAF5F5]">
                No se encontraron videojuegos
              </h3>
              <p className="mt-1.5 max-w-md text-sm leading-relaxed text-[#C2AEAE]">
                Ningún título del catálogo coincide con la búsqueda o los filtros seleccionados.
              </p>
              <button
                type="button"
                onClick={handleClearFilters}
                className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400"
              >
                Limpiar filtros
              </button>
            </div>
          )}
        </section>
      </main>

      <ResetModal
        isOpen={isResetModalOpen}
        onCancel={() => setIsResetModalOpen(false)}
        onConfirm={handleConfirmReset}
      />
    </div>
  );
}
