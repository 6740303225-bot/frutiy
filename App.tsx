import React from 'react';
import { GameStatus } from './types';
import { useGameLogic } from './hooks/useGameLogic';
import GameScreen from './components/GameScreen';
import StartScreen from './components/StartScreen';
import GameOverScreen from './components/GameOverScreen';

const App: React.FC = () => {
  const { gameState, startGame, resetGame } = useGameLogic();

  const renderScreen = () => {
    switch (gameState.status) {
      case GameStatus.PLAYING:
        return <GameScreen gameState={gameState} />;
      case GameStatus.GAME_OVER:
        return <GameOverScreen players={gameState.players} highScores={gameState.highScores} onRestart={resetGame} />;
      case GameStatus.WAITING:
      default:
        return <StartScreen onStart={startGame} />;
    }
  };

  return (
    <main className="relative w-screen h-screen bg-gradient-to-b from-sky-400 to-green-500 overflow-hidden font-sans select-none">
      {renderScreen()}
    </main>
  );
};

export default App;