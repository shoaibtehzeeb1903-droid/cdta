// Sound Manager - Simple sound effects using Web Audio API
(function(){
  const audioContext = new (window.AudioContext || window.webkitAudioContext)();
  
  // Simple sound generator
  function playTone(frequency, duration, type = 'sine') {
    const state = window.GameState?.load();
    if (state && !state.soundEnabled) return;
    
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = frequency;
    oscillator.type = type;
    
    // Very soft volume: reduced to 0.03
    gainNode.gain.setValueAtTime(0.03, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + duration);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + duration);
  }

  // Sound effects
  const sounds = {
    move: () => playTone(440, 0.1, 'sine'),
    turn: () => playTone(330, 0.1, 'sine'),
    success: () => {
      playTone(523, 0.15, 'sine');
      setTimeout(() => playTone(659, 0.15, 'sine'), 100);
      setTimeout(() => playTone(784, 0.3, 'sine'), 200);
    },
    error: () => {
      playTone(200, 0.2, 'sawtooth');
    },
    click: () => playTone(800, 0.05, 'square'),
    achievement: () => {
      playTone(523, 0.1, 'sine');
      setTimeout(() => playTone(659, 0.1, 'sine'), 80);
      setTimeout(() => playTone(784, 0.1, 'sine'), 160);
      setTimeout(() => playTone(1047, 0.3, 'sine'), 240);
    },
    star: () => {
      playTone(880, 0.1, 'sine');
      setTimeout(() => playTone(1047, 0.2, 'sine'), 100);
    }
  };

  // Background music (simple melody loop)
  let musicInterval = null;
  const melody = [
    { freq: 523, dur: 0.3 }, // C
    { freq: 587, dur: 0.3 }, // D
    { freq: 659, dur: 0.3 }, // E
    { freq: 523, dur: 0.3 }, // C
    { freq: 659, dur: 0.3 }, // E
    { freq: 523, dur: 0.6 }, // C
  ];

  function startMusic() {
    const state = window.GameState?.load();
    if (state && !state.musicEnabled) return;
    
    if (musicInterval) return; // Already playing
    
    let noteIndex = 0;
    musicInterval = setInterval(() => {
      const state = window.GameState?.load();
      if (state && !state.musicEnabled) {
        stopMusic();
        return;
      }
      
      const note = melody[noteIndex];
      playTone(note.freq, note.dur, 'triangle');
      noteIndex = (noteIndex + 1) % melody.length;
    }, 600);
  }

  function stopMusic() {
    if (musicInterval) {
      clearInterval(musicInterval);
      musicInterval = null;
    }
  }

  // Export API
  window.SoundManager = {
    play: (soundName) => {
      if (sounds[soundName]) {
        sounds[soundName]();
      }
    },
    startMusic,
    stopMusic,
    toggle: (type) => {
      const state = window.GameState.load();
      if (type === 'sound') {
        state.soundEnabled = !state.soundEnabled;
      } else if (type === 'music') {
        state.musicEnabled = !state.musicEnabled;
        if (!state.musicEnabled) {
          stopMusic();
        } else {
          startMusic();
        }
      }
      window.GameState.save(state);
      return state;
    }
  };

  console.log('✅ SoundManager loaded');
})();
