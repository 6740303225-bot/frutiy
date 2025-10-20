export enum GameStatus {
  WAITING = 'WAITING',
  PLAYING = 'PLAYING',
  GAME_OVER = 'GAME_OVER',
}

export enum FruitType {
  APPLE = 'APPLE',
  BANANA = 'BANANA',
  ORANGE = 'ORANGE',
  PAPAYA = 'PAPAYA',
  BOMB = 'BOMB',
}

export interface Player {
  id: number;
  score: number;
  x: number;
  color: string;
  name: string;
  controls: {
    left: string;
    right: string;
  };
  fruitsCaught: number;
  bombsHit: number;
}

export interface Fruit {
  id: number;
  type: FruitType;
  x: number;
  y: number;
  rotation: number;
}

export enum SpecialEventType {
    DOUBLE_POINTS = 'DOUBLE_POINTS',
    SPEED_UP = 'SPEED_UP',
    ONLY_APPLES = 'ONLY_APPLES',
    BOMB_RAIN = 'BOMB_RAIN',
    NONE = 'NONE'
}

export interface SpecialEvent {
    title: string;
    description: string;
    type: SpecialEventType;
    duration: number; 
    isActive: boolean;
    remainingTime: number;
}

export interface HighScoreEntry {
  name: string;
  score: number;
}

export interface GameState {
  status: GameStatus;
  players: Player[];
  fruits: Fruit[];
  timeRemaining: number;
  specialEvent: SpecialEvent;
  isEventLoading: boolean;
  highScores: HighScoreEntry[];
}

export type GameAction =
  | { type: 'START_GAME'; payload: { playerName: string } }
  | { type: 'RESET_GAME' }
  | { type: 'GAME_TICK'; payload: { keysPressed: Set<string> } }
  | { type: 'FETCH_EVENT_START' }
  | { type: 'FETCH_EVENT_SUCCESS'; payload: { title: string; description: string; type: SpecialEventType } };