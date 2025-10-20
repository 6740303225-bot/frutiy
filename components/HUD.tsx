import React from 'react';
import { Player, SpecialEvent } from '../types';

interface HUDProps {
  players: Player[];
  timeRemaining: number;
  specialEvent: SpecialEvent;
  isEventLoading: boolean;
}

const SpecialEventDisplay: React.FC<{ event: SpecialEvent, isLoading: boolean }> = ({ event, isLoading }) => {
    if (isLoading) {
      return (
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-3/4 bg-purple-800 text-white p-4 rounded-lg shadow-2xl text-center border-4 border-yellow-300 animate-pulse">
          <h2 className="text-3xl font-bold">Summoning a surprise!</h2>
        </div>
      );
    }
    if (!event.isActive) return null;

    const progress = (event.remainingTime / event.duration) * 100;

    return (
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-3/4 bg-purple-800 text-white p-4 rounded-lg shadow-2xl text-center border-4 border-yellow-300">
            <h2 className="text-3xl font-bold drop-shadow-md">{event.title}</h2>
            <p className="text-lg">{event.description}</p>
            <div className="w-full bg-gray-600 rounded-full h-2.5 mt-2">
                <div className="bg-yellow-400 h-2.5 rounded-full" style={{ width: `${progress}%` }}></div>
            </div>
        </div>
    );
}

const HUD: React.FC<HUDProps> = ({ players, timeRemaining, specialEvent, isEventLoading }) => {
  const minutes = Math.floor(timeRemaining / 60);
  const seconds = Math.floor(timeRemaining % 60);
  const formattedTime = `${minutes}:${seconds.toString().padStart(2, '0')}`;
  
  const timeColor = timeRemaining < 10 ? 'text-red-500 animate-pulse' : 'text-white';

  return (
    <>
      <div className="absolute top-0 left-0 right-0 p-4 bg-black bg-opacity-40 flex justify-between items-center text-white font-bold text-2xl shadow-lg">
        {/* Player Score */}
        <div>
          <span>{players[0]?.name ?? 'Player'}: {players[0]?.score ?? 0}</span>
        </div>

        {/* Timer */}
        <div className={`text-4xl ${timeColor}`}>{formattedTime}</div>
      </div>
      <SpecialEventDisplay event={specialEvent} isLoading={isEventLoading} />
    </>
  );
};

export default HUD;