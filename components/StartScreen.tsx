import React, { useState } from 'react';
import QRCodeModal from './QRCodeModal';

interface StartScreenProps {
  onStart: (playerName: string) => void;
}

const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  const [playerName, setPlayerName] = useState('');
  const [showQRModal, setShowQRModal] = useState(false);

  const handleStart = () => {
    onStart(playerName.trim() === '' ? 'Player' : playerName.trim());
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
        handleStart();
    }
  };

  return (
    <>
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-black bg-opacity-50 text-white p-8">
        <h1 className="text-8xl font-bold text-yellow-300 drop-shadow-lg mb-4" style={{ fontFamily: "'Comic Sans MS', cursive, sans-serif" }}>
          Fruit Frenzy
        </h1>
        <p className="text-2xl mb-8">Catch the fresh fruit, avoid the poison!</p>

        <div className="mb-8 w-full max-w-sm">
          <label htmlFor="playerName" className="block text-center text-xl font-medium mb-2">
              Enter Your Name
          </label>
          <input
              id="playerName"
              type="text"
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              onKeyDown={handleKeyDown}
              maxLength={15}
              className="w-full px-4 py-3 text-2xl text-center bg-white bg-opacity-20 rounded-lg border-2 border-white focus:border-yellow-300 focus:ring focus:ring-yellow-300 focus:ring-opacity-50 outline-none transition"
              placeholder="Player"
              autoFocus
          />
        </div>
        
        <div className="flex justify-center mb-12 text-center">
          <div className="bg-blue-500 p-4 rounded-lg shadow-xl">
            <h2 className="text-2xl font-bold">Controls</h2>
            <p>Use ◀ & ▶ to move</p>
          </div>
        </div>

        <button
          onClick={handleStart}
          className="px-12 py-6 text-3xl font-bold bg-green-600 hover:bg-green-700 rounded-full shadow-2xl transform hover:scale-105 transition-transform duration-200 border-4 border-white"
        >
          Start Game
        </button>

        <button
            onClick={() => setShowQRModal(true)}
            className="mt-6 px-8 py-3 text-xl font-bold bg-purple-600 hover:bg-purple-700 rounded-full shadow-lg transform hover:scale-105 transition-transform duration-200 border-2 border-white"
        >
            🔗 Share Game
        </button>
      </div>
      {showQRModal && (
        <QRCodeModal url={window.location.href} onClose={() => setShowQRModal(false)} />
      )}
    </>
  );
};

export default StartScreen;