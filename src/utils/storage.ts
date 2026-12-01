import { INITIAL_GAMES } from '../data/initialGames';
import type { Game, GameStatus, ProgressMap } from '../types';

export const STORAGE_KEY = 'gamedex-progress-v4';

const LEGACY_KEYS = [
  'gamedex-progress-v3',
  'gamedex-progress-v2',
  'gamedex-progress-v1',
  'gamedex-progress',
  'gamedex_progress',
  'gamedex-games',
  'gamedex_games',
];

const VALID_STATUSES: ReadonlySet<GameStatus> = new Set([
  'pendiente',
  'jugando',
  'completado',
]);

export function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function parseStatus(raw: unknown): GameStatus | null {
  if (typeof raw !== 'string') return null;
  const normalized = normalizeText(raw);
  if (normalized === 'pendiente') return 'pendiente';
  if (normalized === 'jugando') return 'jugando';
  if (normalized === 'completado') return 'completado';
  return null;
}

const VALID_IDS = new Set(INITIAL_GAMES.map((g) => g.id));
const NAME_TO_ID = new Map(
  INITIAL_GAMES.map((g) => [normalizeText(g.name), g.id])
);

function extractProgressFromUnknown(parsed: unknown): ProgressMap {
  const result: ProgressMap = {};
  if (!parsed || typeof parsed !== 'object') return result;

  if (Array.isArray(parsed)) {
    for (const item of parsed) {
      if (!item || typeof item !== 'object') continue;
      const record = item as Record<string, unknown>;
      const status = parseStatus(record.status ?? record.estado);
      if (!status) continue;

      if (typeof record.id === 'string' && VALID_IDS.has(record.id)) {
        result[record.id] = status;
        continue;
      }

      const rawName = record.name ?? record.nombre ?? record.title;
      if (typeof rawName === 'string') {
        const matchedId = NAME_TO_ID.get(normalizeText(rawName));
        if (matchedId) {
          result[matchedId] = status;
        }
      }
    }
    return result;
  }

  for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
    let status = parseStatus(value);
    if (!status && value && typeof value === 'object') {
      const nested = value as Record<string, unknown>;
      status = parseStatus(nested.status ?? nested.estado);
    }
    if (!status) continue;

    if (VALID_IDS.has(key)) {
      result[key] = status;
    } else {
      const matchedId = NAME_TO_ID.get(normalizeText(key));
      if (matchedId) {
        result[matchedId] = status;
      }
    }
  }

  return result;
}

export function loadProgress(): ProgressMap {
  try {
    const rawCurrent = window.localStorage.getItem(STORAGE_KEY);
    if (rawCurrent !== null) {
      const parsed = JSON.parse(rawCurrent);
      return extractProgressFromUnknown(parsed);
    }

    for (const legacyKey of LEGACY_KEYS) {
      const rawLegacy = window.localStorage.getItem(legacyKey);
      if (!rawLegacy) continue;
      try {
        const parsedLegacy = JSON.parse(rawLegacy);
        const migrated = extractProgressFromUnknown(parsedLegacy);
        if (Object.keys(migrated).length > 0) {
          saveProgress(migrated);
          return migrated;
        }
      } catch {
        // Ignorar clave heredada dañada y continuar buscando
      }
    }
  } catch {
    // localStorage no disponible o JSON dañado: valores iniciales seguros
  }
  return {};
}

export function saveProgress(progress: ProgressMap): void {
  try {
    const sanitized: ProgressMap = {};
    for (const game of INITIAL_GAMES) {
      const status = progress[game.id];
      if (status && VALID_STATUSES.has(status)) {
        sanitized[game.id] = status;
      }
    }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(sanitized));
  } catch {
    // Silenciar errores si localStorage está bloqueado o lleno
  }
}

export function clearGameDexProgress(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
    for (const legacyKey of LEGACY_KEYS) {
      window.localStorage.removeItem(legacyKey);
    }
  } catch {
    // Silenciar errores si localStorage no está disponible
  }
}

export function mergeGamesWithProgress(
  baseGames: Game[],
  progress: ProgressMap
): Game[] {
  return baseGames.map((game) => ({
    ...game,
    status: progress[game.id] ?? game.status,
  }));
}
