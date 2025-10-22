import React, { useEffect, useState } from 'react';

const EndScreen = ({ infectionLevel, onRestart }) => {
  const [showText, setShowText] = useState(false);
  const [showRestart, setShowRestart] = useState(false);
  const [glitchActive, setGlitchActive] = useState(true);

  useEffect(() => {
    setTimeout(() => setShowText(true), 1000);
    setTimeout(() => setShowRestart(true), 5000);
    
    const glitchInterval = setInterval(() => {
      setGlitchActive(prev => !prev);
    }, 150);

    return () => clearInterval(glitchInterval);
  }, []);

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-black">
      {/* Heavy glitch overlay */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: glitchActive 
            ? 'repeating-linear-gradient(0deg, rgba(0, 255, 136, 0.05) 0px, transparent 2px, rgba(255, 0, 0, 0.05) 4px, transparent 6px)'
            : 'repeating-linear-gradient(90deg, rgba(0, 255, 136, 0.05) 0px, transparent 2px, rgba(255, 0, 0, 0.05) 4px, transparent 6px)',
          animation: 'flicker 0.3s infinite'
        }}
      />
      
      <div className="text-center z-10 px-8 max-w-4xl">
        {showText && (
          <>
            <div className="mb-12 space-y-8">
              <h1 
                className="text-5xl md:text-7xl pixel-font mb-4"
                style={{
                  color: '#00ff88',
                  textShadow: glitchActive
                    ? '3px 3px #ff0000, -3px -3px #00ffff, 0 0 30px rgba(0, 255, 136, 0.6)'
                    : '0 0 30px rgba(0, 255, 136, 0.8)',
                  animation: 'glitchText 0.5s infinite, pulse 2s infinite'
                }}
              >
                ANALYSIS COMPLETE
              </h1>
              
              <div className="space-y-6 text-lg md:text-2xl pixel-font">
                <p 
                  className="text-gray-300"
                  style={{
                    animation: 'flicker 4s infinite'
                  }}
                >
                  Infection Spread: {infectionLevel}%
                </p>
                
                <p className="text-gray-400 text-base md:text-xl leading-relaxed">
                  You believed you were saving them.
                  <br />
                  Every repair. Every rescue.
                  <br />
                  Every act of kindness...
                </p>
                
                <p 
                  className="text-2xl md:text-4xl mt-8"
                  style={{
                    color: '#ff6b6b',
                    textShadow: '0 0 20px rgba(255, 107, 107, 0.8)',
                    animation: 'pulse 1.5s infinite'
                  }}
                >
                  ...spread the infection.
                </p>
              </div>
            </div>
            
            <div 
              className="my-12 p-8 border-2 space-y-4"
              style={{
                borderColor: '#00ff88',
                background: 'rgba(0, 255, 136, 0.05)',
                boxShadow: '0 0 40px rgba(0, 255, 136, 0.4), inset 0 0 20px rgba(0, 255, 136, 0.1)',
                animation: 'pulse 3s infinite'
              }}
            >
              <p className="text-xl md:text-3xl pixel-font text-gray-300">
                EVA PROTOCOL: FINAL ANALYSIS
              </p>
              <p className="text-base md:text-xl pixel-font text-gray-400 leading-relaxed">
                Subject exhibits parasitic behavior patterns.
                <br />
                Conclusion: Subject IS the infection vector.
                <br />
                The parasite... is YOU.
              </p>
            </div>
            
            <h2 
              className="text-4xl md:text-6xl pixel-font my-8"
              style={{
                color: '#00ff88',
                textShadow: glitchActive
                  ? '4px 4px #ff0000, -4px -4px #00ffff'
                  : '0 0 40px rgba(0, 255, 136, 1)',
                animation: 'glitchText 0.3s infinite'
              }}
            >
              SYMBIOSIS COMPLETE
            </h2>
            
            <p className="text-sm md:text-base pixel-font text-gray-500 mt-8">
              The lab will continue to spread.
              <br />
              The survivors will become vectors.
              <br />
              Compassion was the perfect disguise.
            </p>
          </>
        )}
        
        {showRestart && (
          <button
            onClick={onRestart}
            className="mt-12 px-10 py-4 text-xl pixel-font border-2 hover:scale-105 transition-transform"
            style={{
              borderColor: '#ff6b6b',
              color: '#ff6b6b',
              background: 'rgba(255, 107, 107, 0.05)',
              textShadow: '0 0 10px rgba(255, 107, 107, 0.5)',
              boxShadow: '0 0 20px rgba(255, 107, 107, 0.4)',
            }}
            onMouseEnter={(e) => {
              e.target.style.background = 'rgba(255, 107, 107, 0.15)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'rgba(255, 107, 107, 0.05)';
            }}
          >
            [ RESTART ]
          </button>
        )}
      </div>
    </div>
  );
};

export default EndScreen;
