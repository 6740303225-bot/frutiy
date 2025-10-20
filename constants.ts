import { Player, FruitType, SpecialEventType } from './types';

export const GAME_WIDTH = 1024;
export const GAME_HEIGHT = 768;

export const PLAYER_WIDTH = 120;
export const PLAYER_HEIGHT = 40;
export const PLAYER_SPEED = 10;
export const GROUND_HEIGHT = 20;

export const BOMB_SIZE = 60;
export const GOOD_FRUIT_SIZE = 80;
export const FRUIT_SPEED = 7;
export const FRUIT_SPAWN_RATE = 0.02; // Chance to spawn per frame

export const GAME_DURATION_SECONDS = 60; // 1 minute

export const SPECIAL_EVENT_INTERVAL = 30; // Every 30 seconds
export const SPECIAL_EVENT_DURATION = 15; // Lasts for 15 seconds

export const INITIAL_PLAYERS: Player[] = [
  {
    id: 1,
    score: 0,
    x: GAME_WIDTH / 2 - PLAYER_WIDTH / 2,
    color: 'bg-blue-500',
    name: 'Player',
    controls: { left: 'arrowleft', right: 'arrowright' },
    fruitsCaught: 0,
    bombsHit: 0,
  },
];

export const FRUIT_CONFIG = {
  [FruitType.APPLE]: { emoji: '🍎', points: 1 },
  [FruitType.BANANA]: { emoji: '🍌', points: 1 },
  [FruitType.ORANGE]: { emoji: '🍊', points: 1 },
  [FruitType.PAPAYA]: { emoji: '🥭', points: 1 },
  [FruitType.BOMB]: { emoji: '💣', points: -1 },
};

export const GOOD_FRUIT_TYPES = [
    FruitType.APPLE,
    FruitType.BANANA,
    FruitType.ORANGE,
    FruitType.PAPAYA,
];

export const FALLBACK_SPECIAL_EVENTS: { title: string; description: string; type: SpecialEventType }[] = [
    {
        title: "Double Points!",
        description: "All fruits are worth double points for a short time!",
        type: SpecialEventType.DOUBLE_POINTS,
    },
    {
        title: "Fruit Rush!",
        description: "Fruits are falling much faster!",
        type: SpecialEventType.SPEED_UP,
    },
    {
        title: "Apple Rain!",
        description: "It's raining only apples!",
        type: SpecialEventType.ONLY_APPLES,
    },
    {
        title: "Bomb Scare!",
        description: "Watch out! It's raining bombs!",
        type: SpecialEventType.BOMB_RAIN,
    },
];