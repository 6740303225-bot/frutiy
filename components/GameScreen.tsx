
import React from 'react';
import { GameState } from '../types';
import { GAME_WIDTH, GAME_HEIGHT } from '../constants';
import PlayerCatcher from './PlayerCatcher';
import FallingFruit from './FallingFruit';
import HUD from './HUD';

interface GameScreenProps {
  gameState: GameState;
}

const GameScreen: React.FC<GameScreenProps> = ({ gameState }) => {
  return (
    <div className="flex items-center justify-center w-full h-full">
      <div
        className="relative bg-black bg-opacity-20 shadow-2xl overflow-hidden"
        style={{ width: GAME_WIDTH, height: GAME_HEIGHT }}
      >
        <HUD 
          players={gameState.players} 
          timeRemaining={gameState.timeRemaining} 
          specialEvent={gameState.specialEvent}
          isEventLoading={gameState.isEventLoading}
        />
        
        {gameState.players.map(player => (
          <PlayerCatcher key={player.id} player={player} />
        ))}

        {gameState.fruits.map(fruit => (
          <FallingFruit key={fruit.id} fruit={fruit} />
        ))}
        
        {/* Ground */}
        <div className="absolute bottom-0 left-0 w-full h-5 bg-green-800" />
      </div>
    </div>
  );
};

export default GameScreen;
