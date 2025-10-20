import React from 'react';
import { Player } from '../types';
import { PLAYER_WIDTH, PLAYER_HEIGHT, GROUND_HEIGHT } from '../constants';

interface PlayerCatcherProps {
  player: Player;
}

const PlayerCatcher: React.FC<PlayerCatcherProps> = ({ player }) => {
  return (
    <div
      className={`absolute ${player.color} rounded-b-2xl shadow-lg border-t-8 border-x-4 border-black/60 box-content`}
      style={{
        left: player.x,
        width: PLAYER_WIDTH,
        height: PLAYER_HEIGHT,
        bottom: GROUND_HEIGHT,
        transform: 'translateZ(0)', // GPU acceleration
      }}
      aria-label={`${player.name}'s fruit catcher`}
    />
  );
};

export default PlayerCatcher;