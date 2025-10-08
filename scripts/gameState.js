// Game State Management with localStorage
(function(){
  const STORAGE_KEY = 'codeMazeAdventure_progress';
  
  // Default game state
  const defaultState = {
    maxLevelUnlocked: 1,
    selectedCharacter: 'wizard',
    completedLevels: [],
    levelStars: {}, // levelId: stars (1-3)
    achievements: [],
    totalStars: 0,
    soundEnabled: true,
    musicEnabled: true,
    hintsUsed: {}
  };

  // Load state from localStorage
  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return { ...defaultState, ...parsed };
      }
    } catch (e) {
      console.error('Error loading game state:', e);
    }
    return { ...defaultState };
  }

  // Save state to localStorage
  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      console.log('✅ Game progress saved!');
    } catch (e) {
      console.error('Error saving game state:', e);
    }
  }

  // Calculate stars based on block count
  function calculateStars(blockCount, optimalCount) {
    if (blockCount <= optimalCount) return 3;
    if (blockCount <= optimalCount * 1.5) return 2;
    return 1;
  }

  // Optimal block counts for each level
  const OPTIMAL_BLOCKS = {
    1: 4,   // repeat 4 times: move forward
    2: 7,   // moves and turns
    3: 8,
    4: 6,
    5: 9,
    6: 10,
    7: 9,
    8: 12,
    9: 15,
    10: 9,
    11: 20,
    12: 8,
    13: 18,
    14: 13,
    15: 16
  };

  // Achievement definitions
  const ACHIEVEMENTS = [
    { id: 'first_steps', name: 'First Steps', desc: 'Complete Level 1', icon: '🎯', check: (state) => state.completedLevels.includes(1) },
    { id: 'beginner', name: 'Beginner Coder', desc: 'Complete all beginner levels (1-5)', icon: '🌱', check: (state) => [1,2,3,4,5].every(l => state.completedLevels.includes(l)) },
    { id: 'intermediate', name: 'Intermediate Coder', desc: 'Complete all intermediate levels (6-10)', icon: '🌿', check: (state) => [6,7,8,9,10].every(l => state.completedLevels.includes(l)) },
    { id: 'advanced', name: 'Advanced Coder', desc: 'Complete all advanced levels (11-15)', icon: '🌳', check: (state) => [11,12,13,14,15].every(l => state.completedLevels.includes(l)) },
    { id: 'perfectionist', name: 'Perfectionist', desc: 'Get 3 stars on any level', icon: '⭐', check: (state) => Object.values(state.levelStars).some(s => s === 3) },
    { id: 'star_collector', name: 'Star Collector', desc: 'Collect 30 stars total', icon: '🌟', check: (state) => state.totalStars >= 30 },
    { id: 'master', name: 'Maze Master', desc: 'Complete all 15 levels', icon: '🏆', check: (state) => state.completedLevels.length >= 15 },
    { id: 'efficient', name: 'Efficient Coder', desc: 'Get 3 stars on 5 levels', icon: '💎', check: (state) => Object.values(state.levelStars).filter(s => s === 3).length >= 5 },
    { id: 'explorer', name: 'Explorer', desc: 'Try all 8 characters', icon: '🗺️', check: (state) => false } // Manual unlock
  ];

  // Check and award new achievements
  function checkAchievements(state) {
    const newAchievements = [];
    ACHIEVEMENTS.forEach(achievement => {
      if (!state.achievements.includes(achievement.id) && achievement.check(state)) {
        state.achievements.push(achievement.id);
        newAchievements.push(achievement);
      }
    });
    return newAchievements;
  }

  // Level completion with stars
  function completeLevel(levelId, blockCount) {
    const state = loadState();
    
    // Add to completed levels
    if (!state.completedLevels.includes(levelId)) {
      state.completedLevels.push(levelId);
    }
    
    // Calculate stars
    const optimal = OPTIMAL_BLOCKS[levelId] || 10;
    const stars = calculateStars(blockCount, optimal);
    
    // Update stars (only if better)
    if (!state.levelStars[levelId] || state.levelStars[levelId] < stars) {
      state.levelStars[levelId] = stars;
    }
    
    // Calculate total stars
    state.totalStars = Object.values(state.levelStars).reduce((sum, s) => sum + s, 0);
    
    // Unlock next level
    if (state.maxLevelUnlocked < levelId + 1 && levelId < 15) {
      state.maxLevelUnlocked = levelId + 1;
    }
    
    // Check achievements
    const newAchievements = checkAchievements(state);
    
    saveState(state);
    
    return { stars, newAchievements, state };
  }

  // Hint system
  const HINTS = {
    1: [
      "Count the steps from start to treasure - it's 4 steps!",
      "Use a 'repeat' block to move forward multiple times",
      "Try: repeat 4 times → move forward"
    ],
    2: [
      "You need to turn! Move forward, then turn right",
      "Break it into parts: go straight, turn, go straight again",
      "Count steps in each direction"
    ],
    3: [
      "Go around the wall by turning right",
      "Move 2 steps, turn right, move 4 steps, turn left, move 1 step"
    ],
    6: [
      "This is a zigzag pattern - you'll need multiple turns",
      "Try using 'if path ahead is clear' to avoid walls"
    ],
    11: [
      "This maze has dead ends - plan your path carefully",
      "Use 'if wall ahead' to automatically turn when you hit walls"
    ]
  };

  function getHint(levelId, hintIndex = 0) {
    const state = loadState();
    const hints = HINTS[levelId] || ["Try breaking the problem into smaller steps!", "Count the moves you need", "Test your code often!"];
    
    // Track hint usage (but don't auto-increment since we charge stars now)
    if (!state.hintsUsed[levelId]) {
      state.hintsUsed[levelId] = 0;
    }
    // Note: Star deduction happens in the UI layer
    
    return hints[hintIndex % hints.length];
  }

  function getHints(levelId) {
    return HINTS[levelId] || ["Try breaking the problem into smaller steps!", "Count the moves you need", "Test your code often!"];
  }

  // Export API
  window.GameState = {
    load: loadState,
    save: saveState,
    completeLevel,
    getHint,
    getHints,
    calculateStars,
    getOptimalBlocks: (levelId) => OPTIMAL_BLOCKS[levelId] || 10,
    getAchievements: () => ACHIEVEMENTS,
    checkAchievements,
    reset: () => {
      localStorage.removeItem(STORAGE_KEY);
      console.log('🔄 Game progress reset!');
    }
  };

  console.log('✅ GameState system loaded');
})();
