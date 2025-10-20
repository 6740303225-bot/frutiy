
import React from 'react';
import { Fruit, FruitType } from '../types';
import { FRUIT_CONFIG, BOMB_SIZE, GOOD_FRUIT_SIZE } from '../constants';

interface FallingFruitProps {
  fruit: Fruit;
}

const FallingFruit: React.FC<FallingFruitProps> = ({ fruit }) => {
  if (fruit.type === FruitType.BOMB) {
    return (
      <div
        className="absolute"
        style={{
          left: fruit.x,
          top: fruit.y,
          width: BOMB_SIZE,
          height: BOMB_SIZE,
          transform: `rotate(${fruit.rotation}deg) translateZ(0)`,
        }}
        aria-label="bomb"
      >
        <div className="relative w-full h-full">
          {/* Bomb Body */}
          <div className="w-full h-full bg-black rounded-full shadow-inner border-2 border-gray-600" />
          
          {/* Yellow spark/light */}
          <div 
            className="absolute bg-yellow-400 rounded-full"
            style={{
                width: '25%',
                height: '25%',
                top: '-5%',
                right: '-5%',
                boxShadow: '0 0 8px 3px rgba(250, 204, 21, 0.7)', // yellow-400 with opacity
            }}
          />
        </div>
      </div>
    );
  }

  return (
    <div
      className="absolute flex items-center justify-center"
      style={{
        left: fruit.x,
        top: fruit.y,
        width: GOOD_FRUIT_SIZE,
        height: GOOD_FRUIT_SIZE,
        fontSize: `${GOOD_FRUIT_SIZE * 0.8}px`,
        transform: `rotate(${fruit.rotation}deg) translateZ(0)`,
        textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
      }}
    >
      {FRUIT_CONFIG[fruit.type].emoji}
    </div>
  );
};

export default React.memo(FallingFruit);