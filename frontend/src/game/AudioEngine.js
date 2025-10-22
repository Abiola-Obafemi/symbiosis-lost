class AudioEngine {
  constructor() {
    this.audioContext = null;
    this.masterGain = null;
    this.ambientOscillators = [];
    this.initialized = false;
  }

  init() {
    if (this.initialized) return;
    
    try {
      // Create audio context
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.audioContext = new AudioContext();
      
      // Create master gain
      this.masterGain = this.audioContext.createGain();
      this.masterGain.gain.value = 0.3;
      this.masterGain.connect(this.audioContext.destination);
      
      this.initialized = true;
    } catch (error) {
      console.error('Failed to initialize audio:', error);
    }
  }

  startAmbient() {
    this.init();
    if (!this.audioContext) return;

    // Low rumble
    this.createAmbientLayer(60, 0.05, 'sine');
    this.createAmbientLayer(80, 0.03, 'sine');
    
    // Metallic drone
    this.createAmbientLayer(120, 0.02, 'sawtooth');
    
    // High tension
    this.createAmbientLayer(1200, 0.01, 'triangle');
    
    // Random whispers (noise-like)
    this.createNoiseLayer();
  }

  createAmbientLayer(frequency, volume, type = 'sine') {
    if (!this.audioContext) return;

    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();
    const filter = this.audioContext.createBiquadFilter();
    
    oscillator.type = type;
    oscillator.frequency.value = frequency;
    
    gainNode.gain.value = volume;
    
    filter.type = 'lowpass';
    filter.frequency.value = frequency * 2;
    
    oscillator.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(this.masterGain);
    
    oscillator.start();
    
    // Add slight frequency modulation for unease
    const lfo = this.audioContext.createOscillator();
    const lfoGain = this.audioContext.createGain();
    lfo.frequency.value = 0.1 + Math.random() * 0.3;
    lfoGain.gain.value = frequency * 0.02;
    lfo.connect(lfoGain);
    lfoGain.connect(oscillator.frequency);
    lfo.start();
    
    this.ambientOscillators.push({ oscillator, gainNode, lfo });
  }

  createNoiseLayer() {
    if (!this.audioContext) return;

    const bufferSize = 4096;
    const buffer = this.audioContext.createBuffer(1, bufferSize, this.audioContext.sampleRate);
    const data = buffer.getChannelData(0);
    
    // Generate pink noise
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    
    const noise = this.audioContext.createBufferSource();
    const gainNode = this.audioContext.createGain();
    const filter = this.audioContext.createBiquadFilter();
    
    noise.buffer = buffer;
    noise.loop = true;
    
    gainNode.gain.value = 0.02;
    
    filter.type = 'bandpass';
    filter.frequency.value = 800;
    filter.Q.value = 0.5;
    
    noise.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(this.masterGain);
    
    noise.start();
    
    this.ambientOscillators.push({ oscillator: noise, gainNode });
  }

  playDialogueSound() {
    this.init();
    if (!this.audioContext) return;

    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();
    
    oscillator.type = 'square';
    oscillator.frequency.value = 400;
    
    gainNode.gain.setValueAtTime(0.1, this.audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.1);
    
    oscillator.connect(gainNode);
    gainNode.connect(this.masterGain);
    
    oscillator.start();
    oscillator.stop(this.audioContext.currentTime + 0.1);
  }

  playChoiceSound() {
    this.init();
    if (!this.audioContext) return;

    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();
    
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(600, this.audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(800, this.audioContext.currentTime + 0.15);
    
    gainNode.gain.setValueAtTime(0.15, this.audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.15);
    
    oscillator.connect(gainNode);
    gainNode.connect(this.masterGain);
    
    oscillator.start();
    oscillator.stop(this.audioContext.currentTime + 0.15);
  }

  playGlitchSound() {
    this.init();
    if (!this.audioContext) return;

    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();
    
    oscillator.type = 'sawtooth';
    oscillator.frequency.value = 100 + Math.random() * 200;
    
    gainNode.gain.setValueAtTime(0.2, this.audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.05);
    
    oscillator.connect(gainNode);
    gainNode.connect(this.masterGain);
    
    oscillator.start();
    oscillator.stop(this.audioContext.currentTime + 0.05);
  }

  playEndingSound() {
    this.init();
    if (!this.audioContext) return;

    // Descending drone
    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();
    
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(800, this.audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(100, this.audioContext.currentTime + 2);
    
    gainNode.gain.setValueAtTime(0.2, this.audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 2);
    
    oscillator.connect(gainNode);
    gainNode.connect(this.masterGain);
    
    oscillator.start();
    oscillator.stop(this.audioContext.currentTime + 2);
  }

  updateInfectionLevel(level) {
    if (!this.audioContext || this.ambientOscillators.length === 0) return;

    // Increase intensity with infection level
    const intensity = level / 100;
    
    // Randomly trigger glitch sounds
    if (Math.random() < intensity * 0.01) {
      this.playGlitchSound();
    }
  }

  cleanup() {
    // Stop all oscillators
    this.ambientOscillators.forEach(({ oscillator, lfo }) => {
      try {
        oscillator.stop();
        if (lfo) lfo.stop();
      } catch (e) {
        // Already stopped
      }
    });
    
    if (this.audioContext) {
      this.audioContext.close();
    }
  }
}

export default AudioEngine;
