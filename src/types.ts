export type GameStatus = 'pendiente' | 'jugando' | 'completado';

export type StatusFilter = 'todos' | GameStatus;

export interface Game {
  id: string;
  name: string;
  genre: string;
  platform: string;
  year: number;
  cover: string;
  status: GameStatus;
}

export type ProgressMap = Record<string, GameStatus>;
