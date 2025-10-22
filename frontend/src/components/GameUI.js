import React, { useEffect, useState } from 'react';

const GameUI = ({ dialogue, choices, onChoice, onCloseDialogue, infectionLevel, glitchIntensity }) => {
  const [displayText, setDisplayText] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const [glitch, setGlitch] = useState(false);

  useEffect(() => {
    if (dialogue && dialogue.text) {
      setTextIndex(0);
      setDisplayText('');
    }
  }, [dialogue]);

  useEffect(() => {
    if (dialogue && textIndex < dialogue.text.length) {
      const timer = setTimeout(() => {
        setDisplayText(prev => prev + dialogue.text[textIndex]);
        setTextIndex(prev => prev + 1);
      }, 30);
      return () => clearTimeout(timer);
    }
  }, [dialogue, textIndex]);

  useEffect(() => {
    const glitchInterval = setInterval(() => {
      if (Math.random() < glitchIntensity) {
        setGlitch(true);
        setTimeout(() => setGlitch(false), 50);
      }
    }, 1000);

    return () => clearInterval(glitchInterval);
  }, [glitchIntensity]);

  return (
    <div className="fixed inset-0 pointer-events-none">
      {/* Infection overlay */}
      {infectionLevel > 0 && (
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(circle at 50% 50%, rgba(0, 255, 136, ${infectionLevel / 500}) 0%, transparent 70%)`,
            animation: 'pulse 3s infinite',
            mixBlendMode: 'screen'
          }}
        />
      )}

      {/* Scanlines */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'repeating-linear-gradient(0deg, transparent 0px, rgba(255, 255, 255, 0.03) 1px, transparent 2px)',
          animation: 'flicker 0.15s infinite'
        }}
      />

      {/* Glitch effect */}
      {glitch && (
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            background: Math.random() > 0.5 
              ? 'linear-gradient(90deg, rgba(255, 0, 0, 0.2) 0%, transparent 10%, rgba(0, 255, 255, 0.2) 20%, transparent 30%)'
              : 'linear-gradient(270deg, rgba(0, 255, 0, 0.2) 0%, transparent 10%, rgba(255, 0, 255, 0.2) 20%, transparent 30%)',
            transform: `translateX(${Math.random() * 10 - 5}px)`,
          }}
        />
      )}

      {/* Dialogue box */}
      {dialogue && (
        <div className="absolute bottom-0 left-0 right-0 p-6 pointer-events-auto">
          <div 
            className="border-2 p-6 mx-auto max-w-4xl"
            style={{
              borderColor: dialogue.speaker === 'EVA' ? '#00a8ff' : '#ffb84d',
              background: 'rgba(10, 10, 10, 0.95)',
              boxShadow: dialogue.speaker === 'EVA'
                ? '0 0 30px rgba(0, 168, 255, 0.4), inset 0 0 20px rgba(0, 168, 255, 0.1)'
                : '0 0 30px rgba(255, 184, 77, 0.4), inset 0 0 20px rgba(255, 184, 77, 0.1)',
            }}
          >
            <div className="flex items-start gap-4">
              <div 
                className="text-sm pixel-font px-3 py-1 border"
                style={{
                  borderColor: dialogue.speaker === 'EVA' ? '#00a8ff' : '#ffb84d',
                  color: dialogue.speaker === 'EVA' ? '#00a8ff' : '#ffb84d',
                  background: dialogue.speaker === 'EVA' ? 'rgba(0, 168, 255, 0.1)' : 'rgba(255, 184, 77, 0.1)',
                  textShadow: `0 0 10px ${dialogue.speaker === 'EVA' ? 'rgba(0, 168, 255, 0.6)' : 'rgba(255, 184, 77, 0.6)'}`,
                }}
              >
                {dialogue.speaker}
              </div>
              <div className="flex-1">
                <p className="text-lg pixel-font text-gray-200 leading-relaxed">
                  {displayText}
                  {textIndex < dialogue.text.length && (
                    <span className="inline-block w-2 h-5 bg-gray-200 ml-1 animate-pulse" />
                  )}
                </p>
              </div>
            </div>
            {textIndex >= dialogue.text.length && !choices && (
              <button
                onClick={onCloseDialogue}
                className="mt-4 text-sm pixel-font text-gray-500 hover:text-gray-300 transition-colors"
              >
                [Press ENTER to continue]
              </button>
            )}
          </div>
        </div>
      )}

      {/* Choice buttons */}
      {choices && (
        <div className="absolute bottom-32 left-0 right-0 p-6 pointer-events-auto">
          <div className="flex gap-6 justify-center max-w-4xl mx-auto">
            <button
              onClick={() => onChoice('help')}
              className="flex-1 max-w-md px-8 py-6 text-xl pixel-font border-2 hover:scale-105 transition-transform"
              style={{
                borderColor: '#00ff88',
                color: '#00ff88',
                background: 'rgba(0, 255, 136, 0.05)',
                textShadow: '0 0 10px rgba(0, 255, 136, 0.6)',
                boxShadow: '0 0 20px rgba(0, 255, 136, 0.4), inset 0 0 10px rgba(0, 255, 136, 0.1)',
              }}
              onMouseEnter={(e) => {
                e.target.style.background = 'rgba(0, 255, 136, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'rgba(0, 255, 136, 0.05)';
              }}
            >
              HELP
            </button>
            <button
              onClick={() => onChoice('abandon')}
              className="flex-1 max-w-md px-8 py-6 text-xl pixel-font border-2 hover:scale-105 transition-transform"
              style={{
                borderColor: '#ff6b6b',
                color: '#ff6b6b',
                background: 'rgba(255, 107, 107, 0.05)',
                textShadow: '0 0 10px rgba(255, 107, 107, 0.6)',
                boxShadow: '0 0 20px rgba(255, 107, 107, 0.4), inset 0 0 10px rgba(255, 107, 107, 0.1)',
              }}
              onMouseEnter={(e) => {
                e.target.style.background = 'rgba(255, 107, 107, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'rgba(255, 107, 107, 0.05)';
              }}
            >
              ABANDON
            </button>
          </div>
        </div>
      )}

      {/* Infection indicator */}
      {infectionLevel > 10 && (
        <div className="absolute top-6 left-6 pointer-events-none">
          <div 
            className="text-sm pixel-font px-4 py-2 border"
            style={{
              borderColor: '#00ff88',
              color: '#00ff88',
              background: 'rgba(0, 255, 136, 0.1)',
              textShadow: '0 0 10px rgba(0, 255, 136, 0.6)',
              animation: infectionLevel > 50 ? 'pulse 1s infinite' : 'none',
            }}
          >
            INFECTION: {Math.floor(infectionLevel)}%
          </div>
        </div>
      )}

      {/* Interaction prompt */}
      <div className="absolute top-6 right-6 pointer-events-none">
        <div className="text-sm pixel-font text-gray-500">
          [E] Interact
        </div>
      </div>
    </div>
  );
};

export default GameUI;
