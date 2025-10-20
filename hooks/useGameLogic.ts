import { useReducer, useEffect, useCallback, useRef } from 'react';
import { GameState, GameStatus, GameAction, Player, Fruit, FruitType, SpecialEventType, SpecialEvent, HighScoreEntry } from '../types';
import {
  GAME_WIDTH,
  GAME_HEIGHT,
  PLAYER_WIDTH,
  PLAYER_HEIGHT,
  PLAYER_SPEED,
  BOMB_SIZE,
  GOOD_FRUIT_SIZE,
  FRUIT_SPEED,
  FRUIT_SPAWN_RATE,
  INITIAL_PLAYERS,
  FRUIT_CONFIG,
  GOOD_FRUIT_TYPES,
  GAME_DURATION_SECONDS,
  SPECIAL_EVENT_INTERVAL,
  SPECIAL_EVENT_DURATION,
  GROUND_HEIGHT,
  FALLBACK_SPECIAL_EVENTS
} from '../constants';
import { fetchSpecialEvent } from '../services/geminiService';

const initialSpecialEvent: SpecialEvent = {
    title: '',
    description: '',
    type: SpecialEventType.NONE,
    duration: 0,
    isActive: false,
    remainingTime: 0
};

const getHighScores = (): HighScoreEntry[] => {
    try {
        const storedScores = localStorage.getItem('fruitFrenzyHighScores');
        if (storedScores) {
            const parsed = JSON.parse(storedScores);
            if (Array.isArray(parsed) && parsed.every(item => typeof item.name === 'string' && typeof item.score === 'number')) {
                return parsed;
            }
        }
    } catch (e) {
        console.error("Failed to parse high scores from localStorage", e);
    }
    return [];
};

const initialState: GameState = {
  status: GameStatus.WAITING,
  players: JSON.parse(JSON.stringify(INITIAL_PLAYERS)), // Deep copy
  fruits: [],
  timeRemaining: GAME_DURATION_SECONDS,
  specialEvent: initialSpecialEvent,
  isEventLoading: false,
  highScores: getHighScores(),
};

const gameReducer = (state: GameState, action: GameAction): GameState => {
  switch (action.type) {
    case 'START_GAME': {
      const newPlayers = JSON.parse(JSON.stringify(INITIAL_PLAYERS));
      if (newPlayers[0]) {
          newPlayers[0].name = action.payload.playerName || 'Player';
      }
      return {
        ...initialState,
        highScores: getHighScores(),
        players: newPlayers,
        status: GameStatus.PLAYING,
      };
    }
    case 'RESET_GAME':
      return {
        ...initialState,
         highScores: getHighScores(),
         players: JSON.parse(JSON.stringify(INITIAL_PLAYERS)),
      };
    case 'FETCH_EVENT_START':
      return { ...state, isEventLoading: true };
    case 'FETCH_EVENT_SUCCESS':
      return {
        ...state,
        isEventLoading: false,
        specialEvent: {
          ...action.payload,
          isActive: true,
          duration: SPECIAL_EVENT_DURATION,
          remainingTime: SPECIAL_EVENT_DURATION,
        }
      };
    case 'GAME_TICK':
        if (state.status !== GameStatus.PLAYING) return state;

        let { players, fruits, timeRemaining, specialEvent } = { ...state };
        const { keysPressed } = action.payload;

        // Player movement
        players = players.map(p => {
            let newX = p.x;
            if (keysPressed.has(p.controls.left)) newX -= PLAYER_SPEED;
            if (keysPressed.has(p.controls.right)) newX += PLAYER_SPEED;
            newX = Math.max(0, Math.min(GAME_WIDTH - PLAYER_WIDTH, newX));
            return { ...p, x: newX };
        });

        // Fruit movement and collision
        const catcherTopY = GAME_HEIGHT - GROUND_HEIGHT - PLAYER_HEIGHT;
        const updatedFruits: Fruit[] = [];
        fruits.forEach(fruit => {
            const newY = fruit.y + FRUIT_SPEED;
            let caught = false;
            const currentFruitSize = fruit.type === FruitType.BOMB ? BOMB_SIZE : GOOD_FRUIT_SIZE;

            for (const player of players) {
                if (
                    newY + currentFruitSize > catcherTopY && // Check if fruit bottom is below catcher top
                    newY < catcherTopY + PLAYER_HEIGHT && // Check if fruit top is above catcher top
                    fruit.x + currentFruitSize > player.x &&
                    fruit.x < player.x + PLAYER_WIDTH
                ) {
                    let points = FRUIT_CONFIG[fruit.type].points;
                    if(specialEvent.isActive && specialEvent.type === SpecialEventType.DOUBLE_POINTS){
                        points *= 2;
                    }
                    player.score += points;

                    if (fruit.type === FruitType.BOMB) {
                        player.bombsHit += 1;
                    } else {
                        player.fruitsCaught += 1;
                    }

                    caught = true;
                    break;
                }
            }

            if (!caught && newY < GAME_HEIGHT) {
                updatedFruits.push({ ...fruit, y: newY });
            }
        });
        fruits = updatedFruits;
        
        // Fruit Spawning
        let fruitSpawnType = GOOD_FRUIT_TYPES[Math.floor(Math.random() * GOOD_FRUIT_TYPES.length)];
        let spawnChance = FRUIT_SPAWN_RATE;

        if (specialEvent.isActive) {
            if(specialEvent.type === SpecialEventType.ONLY_APPLES) fruitSpawnType = FruitType.APPLE;
            if(specialEvent.type === SpecialEventType.BOMB_RAIN) spawnChance *= 3;
            if(specialEvent.type === SpecialEventType.SPEED_UP) spawnChance *= 1.5;
        }
        
        if (Math.random() < spawnChance) {
             const finalFruitType = (specialEvent.isActive && specialEvent.type === SpecialEventType.BOMB_RAIN && Math.random() < 0.6)
                ? FruitType.BOMB
                : (Math.random() < 0.35 ? FruitType.BOMB : fruitSpawnType);
            
            const newFruitSize = finalFruitType === FruitType.BOMB ? BOMB_SIZE : GOOD_FRUIT_SIZE;
        
            fruits.push({
                id: Date.now() + Math.random(),
                type: finalFruitType,
                x: Math.random() * (GAME_WIDTH - newFruitSize),
                y: -newFruitSize,
                rotation: Math.random() * 360,
            });
        }
        
        // Timer and Game Over
        timeRemaining -= 1/60;
        if(timeRemaining <= 0) {
            const finalPlayer = players[0];
            if (!finalPlayer) {
                return { ...state, status: GameStatus.GAME_OVER, timeRemaining: 0 };
            }
            
            const newEntry: HighScoreEntry = { name: finalPlayer.name, score: finalPlayer.score };

            const updatedHighScores = [...state.highScores, newEntry]
                .sort((a, b) => b.score - a.score)
                .slice(0, 5);

            localStorage.setItem('fruitFrenzyHighScores', JSON.stringify(updatedHighScores));

            return { 
                ...state, 
                players, 
                status: GameStatus.GAME_OVER, 
                timeRemaining: 0,
                highScores: updatedHighScores,
            };
        }

        // Special Event Timer
        if (specialEvent.isActive) {
            specialEvent.remainingTime -= 1/60;
            if (specialEvent.remainingTime <= 0) {
                specialEvent = initialSpecialEvent;
            }
        }

        return { ...state, players, fruits, timeRemaining, specialEvent };

    default:
      return state;
  }
};

export const useGameLogic = () => {
  const [gameState, dispatch] = useReducer(gameReducer, initialState);
  const keysPressed = useRef<Set<string>>(new Set());
  const lastEventTriggerTime = useRef<number>(GAME_DURATION_SECONDS);

  const startGame = (playerName: string) => dispatch({ type: 'START_GAME', payload: { playerName } });
  const resetGame = () => dispatch({ type: 'RESET_GAME' });
  
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    keysPressed.current.add(e.key.toLowerCase());
  }, []);

  const handleKeyUp = useCallback((e: KeyboardEvent) => {
    keysPressed.current.delete(e.key.toLowerCase());
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [handleKeyDown, handleKeyUp]);

  // FIX: Refactor game loop into a single, more robust useEffect hook.
  // This avoids potential stale closures with useCallback and is a safer pattern for requestAnimationFrame.
  useEffect(() => {
    let animationFrameId: number;
    const gameLoop = () => {
      dispatch({ type: 'GAME_TICK', payload: { keysPressed: keysPressed.current } });
      animationFrameId = requestAnimationFrame(gameLoop);
    };

    if (gameState.status === GameStatus.PLAYING) {
      animationFrameId = requestAnimationFrame(gameLoop);
    }

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [gameState.status, dispatch]);

  useEffect(() => {
    if(gameState.status === GameStatus.PLAYING && !gameState.specialEvent.isActive && !gameState.isEventLoading) {
      const timeSinceLastEvent = lastEventTriggerTime.current - gameState.timeRemaining;
      if (timeSinceLastEvent > SPECIAL_EVENT_INTERVAL) {
        lastEventTriggerTime.current = gameState.timeRemaining;
        dispatch({ type: 'FETCH_EVENT_START' });
        fetchSpecialEvent().then(eventData => {
          if (eventData) {
            dispatch({ type: 'FETCH_EVENT_SUCCESS', payload: eventData });
          } else {
            console.warn("Gemini API call failed or is disabled. Using a fallback special event.");
            const fallbackEvent = FALLBACK_SPECIAL_EVENTS[Math.floor(Math.random() * FALLBACK_SPECIAL_EVENTS.length)];
            dispatch({ type: 'FETCH_EVENT_SUCCESS', payload: fallbackEvent });
          }
        });
      }
    }
  }, [gameState.status, gameState.timeRemaining, gameState.specialEvent.isActive, gameState.isEventLoading]);

  return { gameState, startGame, resetGame };
};
