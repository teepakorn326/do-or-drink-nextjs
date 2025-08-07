"use client";

import { useState } from 'react';
import { dares } from '.././lib/dare';
import SpinningBottle from '../app/components/SpinningBottle.jsx'; // Import the new component

export default function DoOrDrinkGame() {
  // --- State Management ---
  const [selectedLevel, setSelectedLevel] = useState(null); // For Do or Drink
  const [gameMode, setGameMode] = useState(null); // 'doOrDrink' or 'spinBottle'
  const [currentDare, setCurrentDare] = useState(null);
  const [usedDareIndices, setUsedDareIndices] = useState([]);
  const [isAnimating, setIsAnimating] = useState(false);
  const [reshuffleMessage, setReshuffleMessage] = useState('');
  const [bottleResult, setBottleResult] = useState(null); // For spin bottle game

  // --- Game Logic Handlers ---

  const handleLevelSelect = (level) => {
    setGameMode('doOrDrink'); // Set game mode
    setSelectedLevel(level);
    setUsedDareIndices([]);
    setCurrentDare(null);
    setReshuffleMessage('');
    setBottleResult(null);
  };

  const handleSpinBottleSelect = () => {
    setGameMode('spinBottle'); // Set game mode for spin bottle
    setSelectedLevel(null); // Clear Do or Drink level
    setBottleResult(null);
  };

  const handleBackToMenu = () => {
    setGameMode(null); // Go back to main menu
    setSelectedLevel(null);
    setBottleResult(null);
  };

  const getNewDare = () => {
    if (!selectedLevel) return;

    const currentLevelDares = dares.levels[selectedLevel];

    if (usedDareIndices.length === currentLevelDares.length) {
      setUsedDareIndices([]);
      setReshuffleMessage("All challenges used! Reshuffling the deck...");
      setCurrentDare(null);
      return;
    }

    setReshuffleMessage('');

    let randomIndex;
    do {
      randomIndex = Math.floor(Math.random() * currentLevelDares.length);
    } while (usedDareIndices.includes(randomIndex));

    setUsedDareIndices([...usedDareIndices, randomIndex]);
    const selectedDare = currentLevelDares[randomIndex];
    
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentDare(selectedDare);
      setIsAnimating(false);
    }, 400);
  };

  const handleBottleLand = (player) => {
    setBottleResult(player);
  };

  // --- Component Rendering ---

  const levelButtonClasses = "w-full text-center p-4 sm:p-6 mb-4 rounded-xl text-xl sm:text-2xl font-bold transition-all duration-300 ease-in-out transform hover:scale-105";

  if (!gameMode) { // Initial screen: Choose game mode
    return (
      <main className="flex min-h-screen flex-col items-center justify-center text-center p-4">
        <div className="w-full max-w-md">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-primary-green mb-4 text-shadow-glow">
            Party Games
          </h1>
          <p className="text-lg sm:text-xl text-gray-400 mb-12">Choose your game</p>
          
          <button onClick={() => handleLevelSelect('level_1_mild')} className={`${levelButtonClasses} bg-green-500 text-white hover:bg-green-400`}>
            Do or Drink: Mild
          </button>
          <button onClick={() => handleLevelSelect('level_2_spicy')} className={`${levelButtonClasses} bg-yellow-500 text-white hover:bg-yellow-400`}>
            Do or Drink: Spicy
          </button>
          <button onClick={() => handleLevelSelect('level_3_wild')} className={`${levelButtonClasses} bg-red-600 text-white hover:bg-red-500`}>
            Do or Drink: Wild
          </button>
          <div className="my-8 border-t-2 border-gray-700 w-3/4 mx-auto"></div>
          <button onClick={handleSpinBottleSelect} className={`${levelButtonClasses} bg-purple-600 text-white hover:bg-purple-500`}>
            Spin the Bottle!
          </button>
        </div>
      </main>
    );
  }

  if (gameMode === 'spinBottle') {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center text-center p-4">
        <div className="w-full max-w-2xl">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-primary-green mb-10 text-shadow-glow capitalize">
            Spin the Bottle
          </h1>
          <SpinningBottle onBottleLand={handleBottleLand} />
          {bottleResult && (
            <p className="text-2xl font-bold text-white mb-6">
              The bottle points to <span className="text-primary-green">{bottleResult}</span>!
            </p>
          )}
          <button
            onClick={handleBackToMenu}
            className="w-full sm:w-auto bg-gray-600 text-light-text font-semibold text-lg md:text-xl px-8 py-3 md:px-10 md:py-4 rounded-xl transition-all duration-300 ease-in-out hover:bg-gray-500 hover:-translate-y-1 active:translate-y-0"
          >
            Back to Game Selection
          </button>
        </div>
      </main>
    );
  }

  // Original Do or Drink game mode
  return (
    <main className="flex min-h-screen flex-col items-center justify-center text-center p-4">
      <div className="w-full max-w-2xl">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-primary-green mb-10 text-shadow-glow capitalize">
          {selectedLevel.split('_')[2]} Level
        </h1>
        
        <div className={`bg-card-bg border-2 border-primary-green rounded-2xl min-h-[250px] flex flex-col justify-center items-center mb-10 p-6 md:p-10 shadow-lg shadow-black/40 transition-all duration-400 ease-in-out ${isAnimating ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
          {currentDare ? (
            <>
              <p className="text-xl md:text-2xl font-semibold leading-snug">
                {currentDare.challenge}
              </p>
              <p className="text-md md:text-lg text-yellow-400 mt-4 font-bold">
                OR... {currentDare.punishment}
              </p>
            </>
          ) : (
            <p className="text-xl md:text-2xl font-semibold leading-snug">
              {reshuffleMessage || "Click 'Draw a Card' to begin!"}
            </p>
          )}
        </div>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button 
            onClick={getNewDare}
            className="w-full sm:w-auto bg-primary-green text-dark-text font-semibold text-lg md:text-xl px-8 py-3 md:px-10 md:py-4 rounded-xl transition-all duration-300 ease-in-out hover:bg-primary-green-hover hover:-translate-y-1 hover:shadow-lg hover:shadow-primary-green/20 active:translate-y-0"
          >
            Draw a Card
          </button>
          <button 
            onClick={handleBackToMenu}
            className="w-full sm:w-auto bg-gray-600 text-light-text font-semibold text-lg md:text-xl px-8 py-3 md:px-10 md:py-4 rounded-xl transition-all duration-300 ease-in-out hover:bg-gray-500 hover:-translate-y-1 active:translate-y-0"
          >
            Back to Game Selection
          </button>
        </div>
      </div>
    </main>
  );
}
