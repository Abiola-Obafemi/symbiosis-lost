import React, { useEffect, useState } from 'react';

const TitleScreen = ({ onStart }) => {
  const [glitch, setGlitch] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.9) {
        setGlitch(true);
        setTimeout(() => setGlitch(false), 100);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-gray-900 via-gray-800 to-black">
      {/* Scanline effect */}
      <div className="absolute inset-0 pointer-events-none opacity-10">
        <div className="w-full h-1 bg-white animate-[scanline_8s_linear_infinite]"></div>
      </div>
      
      {/* Vignette */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-radial from-transparent via-transparent to-black opacity-70"></div>
      
      <div className="text-center z-10 px-8">
        <h1 
          className={`text-6xl md:text-8xl pixel-font mb-8 ${
            glitch ? 'animate-[glitchText_0.1s_linear]' : ''
          }`}
          style={{
            color: '#00ff88',
            textShadow: glitch
              ? '2px 2px #ff0000, -2px -2px #00ffff'
              : '4px 4px 8px rgba(0, 255, 136, 0.5), 0 0 20px rgba(0, 255, 136, 0.3)',
            filter: glitch ? 'hue-rotate(180deg)' : 'none',
          }}
        >
          SYMBIOSIS
        </h1>
        
        <h2 
          className="text-3xl md:text-4xl pixel-font mb-12"
          style={{
            color: '#ff6b6b',
            textShadow: '2px 2px 4px rgba(255, 107, 107, 0.5)',
            animation: 'flicker 3s infinite'
          }}
        >
          LOST
        </h2>
        
        <div className="space-y-4 mb-12">
          <p className="text-xl pixel-font text-gray-400">
            A Psychological Horror Experience
          </p>
          <p className="text-sm pixel-font text-gray-500">
            Theme: Parasitism
          </p>
        </div>
        
        <button
          onClick={onStart}
          className="px-12 py-4 text-2xl pixel-font border-2 hover:scale-105 transition-transform"
          style={{
            borderColor: '#00ff88',
            color: '#00ff88',
            background: 'rgba(0, 255, 136, 0.05)',
            textShadow: '0 0 10px rgba(0, 255, 136, 0.5)',
            boxShadow: '0 0 20px rgba(0, 255, 136, 0.3), inset 0 0 10px rgba(0, 255, 136, 0.1)',
          }}
          onMouseEnter={(e) => {
            e.target.style.background = 'rgba(0, 255, 136, 0.15)';
            e.target.style.boxShadow = '0 0 30px rgba(0, 255, 136, 0.5), inset 0 0 20px rgba(0, 255, 136, 0.2)';
          }}
          onMouseLeave={(e) => {
            e.target.style.background = 'rgba(0, 255, 136, 0.05)';
            e.target.style.boxShadow = '0 0 20px rgba(0, 255, 136, 0.3), inset 0 0 10px rgba(0, 255, 136, 0.1)';
          }}
        >
          [ START ]
        </button>
        
        <div className="mt-12 space-y-2">
          <p className="text-sm pixel-font text-gray-600">Controls: WASD / Arrow Keys to Move</p>
          <p className="text-sm pixel-font text-gray-600">E / Space to Interact</p>
        </div>
      </div>
      
      {/* Warning text */}
      <div className="absolute bottom-8 text-center">
        <p 
          className="text-xs pixel-font"
          style={{
            color: '#ff6b6b',
            animation: 'pulse 2s infinite'
          }}
        >
          ⚠ WARNING: CONTAINS PSYCHOLOGICAL HORROR ELEMENTS ⚠
        </p>
      </div>
    </div>
  );
};

export default TitleScreen;
