import React, { useEffect, useRef, useState } from 'react';
import GameCanvas from './GameCanvas';
import GameUI from './GameUI';
import TitleScreen from './TitleScreen';
import EndScreen from './EndScreen';
import AudioEngine from '../game/AudioEngine';

const GameContainer = () => {
  const [gameState, setGameState] = useState('title'); // title, playing, ending
  const [dialogueData, setDialogueData] = useState(null);
  const [choices, setChoices] = useState(null);
  const [infectionLevel, setInfectionLevel] = useState(0);
  const [glitchIntensity, setGlitchIntensity] = useState(0);
  const audioEngineRef = useRef(null);
  const gameRef = useRef(null);

  useEffect(() => {
    // Initialize audio engine
    audioEngineRef.current = new AudioEngine();
    
    return () => {
      if (audioEngineRef.current) {
        audioEngineRef.current.cleanup();
      }
    };
  }, []);

  const startGame = () => {
    setGameState('playing');
    if (audioEngineRef.current) {
      audioEngineRef.current.startAmbient();
    }
  };

  const showDialogue = (text, speaker = 'EVA') => {
    setDialogueData({ text, speaker });
    if (audioEngineRef.current) {
      audioEngineRef.current.playDialogueSound();
    }
  };

  const showChoices = (choiceOptions) => {
    setChoices(choiceOptions);
  };

  const handleChoice = (choice) => {
    setChoices(null);
    if (audioEngineRef.current) {
      audioEngineRef.current.playChoiceSound();
    }
    // Pass choice to game
    if (gameRef.current) {
      gameRef.current.handlePlayerChoice(choice);
    }
  };

  const updateInfection = (level) => {
    setInfectionLevel(level);
    setGlitchIntensity(level / 100);
    if (audioEngineRef.current) {
      audioEngineRef.current.updateInfectionLevel(level);
    }
  };

  const triggerEnding = () => {
    setGameState('ending');
    if (audioEngineRef.current) {
      audioEngineRef.current.playEndingSound();
    }
  };

  const restartGame = () => {
    setGameState('title');
    setInfectionLevel(0);
    setGlitchIntensity(0);
    setDialogueData(null);
    setChoices(null);
  };

  return (
    <div className="game-wrapper">
      {gameState === 'title' && <TitleScreen onStart={startGame} />}
      
      {gameState === 'playing' && (
        <>
          <GameCanvas
            onDialogue={showDialogue}
            onChoices={showChoices}
            onInfectionUpdate={updateInfection}
            onEnding={triggerEnding}
            currentChoices={choices}
            audioEngine={audioEngineRef.current}
            gameRef={gameRef}
          />
          <GameUI
            dialogue={dialogueData}
            choices={choices}
            onChoice={handleChoice}
            onCloseDialogue={() => setDialogueData(null)}
            infectionLevel={infectionLevel}
            glitchIntensity={glitchIntensity}
          />
        </>
      )}
      
      {gameState === 'ending' && (
        <EndScreen 
          infectionLevel={infectionLevel} 
          onRestart={restartGame}
        />
      )}
    </div>
  );
};

export default GameContainer;
