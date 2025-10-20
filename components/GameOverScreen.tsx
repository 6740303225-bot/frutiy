import React from 'react';
import { Player, HighScoreEntry } from '../types';

interface GameOverScreenProps {
  players: Player[];
  highScores: HighScoreEntry[];
  onRestart: () => void;
}

const GameOverScreen: React.FC<GameOverScreenProps> = ({ players, highScores, onRestart }) => {
  const player = players.length > 0 ? players[0] : null;
  const playerScore = player?.score ?? 0;
  
  // Find the first index of the player's score on the new leaderboard
  const newScoreIndex = player ? highScores.findIndex(hs => hs.name === player.name && hs.score === playerScore) : -1;
  const isNewTopScore = newScoreIndex === 0;

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black bg-opacity-60 text-white p-8">
      <h1 className="text-7xl font-bold text-yellow-300 drop-shadow-lg mb-4">
        Game Over!
      </h1>
      
      <div className="bg-white bg-opacity-20 p-6 rounded-lg shadow-xl w-full max-w-lg mb-6 text-center">
        <h2 className="text-3xl font-bold mb-4">Results for {player?.name ?? 'Player'}</h2>
        
        {isNewTopScore && (
             <div className="bg-yellow-400 text-black font-bold text-2xl py-2 px-4 rounded-md mb-4 shadow-lg animate-bounce">
                🎉 New Top Score! 🎉
            </div>
        )}

        <div className="mb-4">
            <p className="text-xl">Your Score</p>
            <p className="font-bold text-6xl text-yellow-300">{playerScore}</p>
        </div>
        
        <div className="border-t border-b border-white/30 py-4 mb-4">
            <h3 className="text-2xl font-bold mb-3">High Scores</h3>
            {highScores.length > 0 ? (
                <ol className="text-left space-y-1 max-w-sm mx-auto">
                    {highScores.map((entry, index) => {
                       const shouldHighlight = index === newScoreIndex;

                       return (
                            <li key={index} className={`flex justify-between items-center text-xl p-2 rounded transition-all duration-300 ${shouldHighlight ? 'bg-yellow-500 text-black scale-105' : 'bg-black/20'}`}>
                                <span className="font-bold w-8">{index + 1}.</span>
                                <span className="flex-grow text-left truncate pr-4">{entry.name}</span>
                                <span className="font-bold">{entry.score}</span>
                            </li>
                       );
                    })}
                </ol>
            ) : (
                <p className="text-lg opacity-70">Be the first to set a high score!</p>
            )}
        </div>
        
        <div className="flex justify-around text-xl pt-2">
            <div>
                <p>🍎 Fruits Caught</p>
                <p className="font-bold text-4xl mt-1">{player?.fruitsCaught ?? 0}</p>
            </div>
            <div>
                <p>💣 Bombs Hit</p>
                <p className="font-bold text-4xl mt-1">{player?.bombsHit ?? 0}</p>
            </div>
        </div>
      </div>

      <button
        onClick={onRestart}
        className="px-12 py-6 text-3xl font-bold bg-blue-600 hover:bg-blue-700 rounded-full shadow-2xl transform hover:scale-105 transition-transform duration-200 border-4 border-white"
      >
        Play Again
      </button>
    </div>
  );
};

export default GameOverScreen;