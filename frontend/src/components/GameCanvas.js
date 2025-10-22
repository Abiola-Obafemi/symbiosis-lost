import React, { useEffect, useRef, useState } from 'react';
import Game from '../game/Game';

const GameCanvas = ({ onDialogue, onChoices, onInfectionUpdate, onEnding, currentChoices, audioEngine }) => {
  const canvasRef = useRef(null);
  const gameRef = useRef(null);
  const animationFrameRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    
    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Initialize game
    gameRef.current = new Game(canvas, ctx, {
      onDialogue,
      onChoices,
      onInfectionUpdate,
      onEnding,
      audioEngine
    });

    // Game loop
    const gameLoop = (timestamp) => {
      if (gameRef.current) {
        gameRef.current.update(timestamp);
        gameRef.current.render();
      }
      animationFrameRef.current = requestAnimationFrame(gameLoop);
    };
    animationFrameRef.current = requestAnimationFrame(gameLoop);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      if (gameRef.current) {
        gameRef.current.cleanup();
      }
    };
  }, []);

  useEffect(() => {
    if (gameRef.current && currentChoices) {
      gameRef.current.waitingForChoice = true;
    } else if (gameRef.current) {
      gameRef.current.waitingForChoice = false;
    }
  }, [currentChoices]);

  return (
    <canvas
      ref={canvasRef}
      className="block w-full h-full"
      style={{ imageRendering: 'pixelated' }}
    />
  );
};

export default GameCanvas;
