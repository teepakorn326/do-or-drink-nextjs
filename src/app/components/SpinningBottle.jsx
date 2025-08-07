"use client";

import React, { useState, useRef } from 'react';

// const players = [
//   "Player 1", "Player 2", "Player 3", "Player 4",
//   "Player 5", "Player 6", "Player 7", "Player 8"
// ]; // Example players. You can make this dynamic later.

const SpinningBottle = ({ onBottleLand }) => {
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [landingPlayer, setLandingPlayer] = useState(null);
  const bottleRef = useRef(null);
  const startRotation = useRef(0);
  const animationFrameId = useRef(null);

  const spinBottle = () => {
    if (spinning) return;

    setSpinning(true);
    setLandingPlayer(null);
    startRotation.current = rotation; // Capture current rotation
    
    // Determine a random spin amount and a target player
    const randomSpins = Math.floor(Math.random() * 5) + 3; // 3 to 7 full spins
    const targetPlayerIndex = Math.floor(Math.random() );
    const degreesPerPlayer = 360 / 10;
    const targetAngle = (targetPlayerIndex * degreesPerPlayer) + (360 * randomSpins) + (Math.random() * (degreesPerPlayer - 10) + 5); // Add some offset within player segment

    // Apply immediate spin for the animation (fast rotation)
    setRotation(targetAngle);

    // After the CSS transition completes, stop spinning and report result
    const transitionDuration = 3000; // Match this with the CSS transition duration
    setTimeout(() => {
      setSpinning(false);
    //   setLandingPlayer(players[targetPlayerIndex]);
    //   onBottleLand(players[targetPlayerIndex]); // Callback to parent
    }, transitionDuration);
  };

  return (
    <div className="relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center bg-gray-800 rounded-full shadow-lg border-4 border-gray-700 mx-auto mb-10">
      {/* Player Indicators
      {players.map((player, index) => {
        const angle = (index / players.length) * 360 - 90; // -90 to start from top
        const radius = 120; // Distance from center
        const x = radius * Math.cos(angle * Math.PI / 180);
        const y = radius * Math.sin(angle * Math.PI / 180);
        return (
          <div
            key={player}
            className="absolute text-sm font-semibold text-white bg-blue-600 px-2 py-1 rounded-full whitespace-nowrap"
            style={{ transform: `translate(${x}px, ${y}px)` }}
          >
            {player}
          </div>
        );
      })} */}

      {/* Bottle SVG */}
      <div
        ref={bottleRef}
        className={`w-16 h-40 bg-gray-400 rounded-lg flex items-center justify-center transition-transform ${spinning ? 'duration-[3000ms] ease-out' : ''}`}
        style={{ transform: `rotate(${rotation}deg)` }}
        onClick={spinBottle}
      >
        <div className="w-8 h-8 bg-red-500 rounded-full absolute top-0 -mt-3"></div> {/* Bottle Cap */}
        <svg
          className="w-10 h-24"
          viewBox="0 0 100 240"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M40 0H60V20C75 20 80 30 80 40V180C80 200 70 240 50 240C30 240 20 200 20 180V40C20 30 25 20 40 20V0Z" fill="#a0aec0"/>
          <rect x="40" y="0" width="20" height="20" fill="#a0aec0" /> {/* Neck top */}
        </svg>
      </div>

      {/* Landing player display */}
      {landingPlayer && (
        <p className="absolute bottom-4 text-primary-green text-xl font-bold">
          Lands on: {landingPlayer}!
        </p>
      )}

      {/* Spin Button */}
      {!spinning && (
        <button
          onClick={spinBottle}
          className="absolute bottom-0 mb-4 bg-primary-green text-dark-text font-bold py-2 px-4 rounded-full shadow-lg hover:bg-primary-green-hover transition-colors"
        >
          Spin Bottle
        </button>
      )}
    </div>
  );
};

export default SpinningBottle;
