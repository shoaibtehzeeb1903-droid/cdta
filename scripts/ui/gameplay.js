(function(){
  // Helper function for creating DOM elements
  const h = (tag, props = {}, ...children) => {
    const el = document.createElement(tag);
    Object.entries(props || {}).forEach(([k, v]) => {
      if (k === 'class') el.className = v;
      else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.substring(2).toLowerCase(), v);
      else if (k === 'html') el.innerHTML = v;
      else el.setAttribute(k, v);
    });
    children.flat().forEach(c => {
      if (c == null) return;
      if (typeof c === 'string') el.appendChild(document.createTextNode(c));
      else el.appendChild(c);
    });
    return el;
  };

  // Hint Modal System
  function showHintModal(levelId) {
    const modalRoot = document.getElementById('modal-root');
    modalRoot.innerHTML = '';
    
    const state = window.GameState?.load();
    const totalStars = state?.totalStars || 0;
    const hintsUsed = state?.hintsUsed?.[levelId] || 0;
    const allHints = window.GameState?.getHints?.(levelId) || [
      "Try breaking the problem into smaller steps!",
      "Count the moves you need carefully",
      "Test your code step by step!"
    ];
    
    const HINT_COST = 1; // Cost 1 star per hint
    let currentHintIndex = Math.min(hintsUsed, allHints.length - 1);
    
    const overlay = h('div', { class: 'modal-overlay', role: 'dialog', 'aria-modal': 'true' });
    
    const close = () => {
      window.SoundManager?.play('click');
      modalRoot.innerHTML = '';
    };
    
    const starDisplay = h('div', { 
      style: 'text-align: center; padding: 10px; background: #E3F2FD; border-radius: 8px; margin-bottom: 15px;'
    }, `⭐ Your Stars: ${totalStars}`);
    
    const hintText = h('p', { 
      style: 'font-size: 1.1rem; line-height: 1.6; padding: 20px; background: #FFF9E6; border-radius: 8px; border-left: 4px solid #FFD66B;',
      html: '🤔 <strong>Think about it first!</strong><br><br>Each hint costs 1 star ⭐'
    });
    
    const revealBtn = h('button', { 
      class: 'btn', 
      style: 'background: #FFD66B; color: #333; margin-top: 10px;'
    }, `💡 Reveal Hint (Cost: ${HINT_COST} ⭐)`);
    
    const nextHintBtn = h('button', { 
      class: 'btn secondary', 
      style: 'margin-top: 10px; display: none;'
    }, `➡️ Next Hint (Cost: ${HINT_COST} ⭐)`);
    
    const closeBtn = h('button', { 
      class: 'btn tertiary', 
      style: 'margin-top: 10px;'
    }, '✅ Close');
    
    // Check if player has enough stars
    if (totalStars < HINT_COST) {
      hintText.innerHTML = '❌ <strong>Not enough stars!</strong><br><br>You need at least 1 star to unlock a hint. Complete levels to earn stars!';
      revealBtn.disabled = true;
      revealBtn.style.opacity = '0.5';
      revealBtn.style.cursor = 'not-allowed';
    }
    
    revealBtn.onclick = () => {
      const currentState = window.GameState?.load();
      if (currentState.totalStars < HINT_COST) {
        hintText.innerHTML = '❌ <strong>Not enough stars!</strong><br><br>You need at least 1 star to unlock a hint.';
        window.SoundManager?.play('error');
        return;
      }
      
      // Deduct star
      currentState.totalStars -= HINT_COST;
      window.GameState?.save(currentState);
      
      const hint = window.GameState?.getHint(levelId, currentHintIndex) || allHints[currentHintIndex];
      hintText.innerHTML = `💡 <strong>Hint ${currentHintIndex + 1}:</strong><br><br>${hint}`;
      starDisplay.innerHTML = `⭐ Your Stars: ${currentState.totalStars}`;
      revealBtn.style.display = 'none';
      
      // Show next hint button if more hints available and player has stars
      if (currentHintIndex < allHints.length - 1) {
        if (currentState.totalStars >= HINT_COST) {
          nextHintBtn.style.display = 'inline-block';
        } else {
          const noMoreStars = h('p', { 
            style: 'color: #999; font-size: 0.9rem; margin-top: 10px;'
          }, '(No more stars for additional hints)');
          hintText.appendChild(noMoreStars);
        }
      }
      
      window.SoundManager?.play('success');
    };
    
    nextHintBtn.onclick = () => {
      const currentState = window.GameState?.load();
      if (currentState.totalStars < HINT_COST) {
        hintText.innerHTML = '❌ <strong>Not enough stars!</strong><br><br>You need at least 1 star for the next hint.';
        nextHintBtn.style.display = 'none';
        window.SoundManager?.play('error');
        return;
      }
      
      // Deduct star
      currentState.totalStars -= HINT_COST;
      window.GameState?.save(currentState);
      
      currentHintIndex++;
      const hint = window.GameState?.getHint(levelId, currentHintIndex) || allHints[currentHintIndex];
      hintText.innerHTML = `💡 <strong>Hint ${currentHintIndex + 1}:</strong><br><br>${hint}`;
      starDisplay.innerHTML = `⭐ Your Stars: ${currentState.totalStars}`;
      
      if (currentHintIndex >= allHints.length - 1 || currentState.totalStars < HINT_COST) {
        nextHintBtn.style.display = 'none';
      }
      
      window.SoundManager?.play('success');
    };
    
    closeBtn.onclick = close;
    
    const modal = h('div', { class: 'modal' },
      h('h3', { style: 'margin-top: 0;' }, '💡 Need a Hint?'),
      starDisplay,
      hintText,
      revealBtn,
      nextHintBtn,
      closeBtn
    );
    
    overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
    overlay.appendChild(modal);
    modalRoot.appendChild(overlay);
  }

  // Minimal Level 1: Straight Path
  // 0: floor, 1: wall, S: start, T: treasure
  const LEVELS = {
    1: {
      name: 'Straight Path',
      grid: [
        ['1','1','1','1','1'],
        ['S','0','0','0','T'],
        ['1','1','1','1','1']
      ]
    },
    2: {
      name: 'Simple Turns',
      grid: [
        ['1','1','1','1','1','1'],
        ['S','0','0','0','1','1'],
        ['1','1','1','0','1','1'],
        ['1','1','1','0','0','T'],
        ['1','1','1','1','1','1']
      ]
    },
    3: {
      name: 'Small Detour',
      grid: [
        ['1','1','1','1','1','1','1'],
        ['S','0','0','1','1','1','1'],
        ['1','1','0','0','0','0','T'],
        ['1','1','1','1','1','1','1']
      ]
    },
    4: {
      name: 'Mini Loop',
      grid: [
        ['1','1','1','1','1','1','1'],
        ['S','0','0','0','0','0','T'],
        ['1','1','1','1','1','1','1']
      ]
    },
    5: {
      name: 'Two Paths',
      grid: [
        ['1','1','1','1','1','1','1'],
        ['S','0','0','1','1','1','1'],
        ['1','1','0','0','0','1','1'],
        ['1','1','1','1','0','0','T'],
        ['1','1','1','1','1','1','1']
      ]
    },
    6: {
      name: 'Zigzag Path',
      grid: [
        ['1','1','1','1','1','1','1','1'],
        ['S','0','0','0','1','1','1','1'],
        ['1','1','1','0','0','0','1','1'],
        ['1','1','1','1','1','0','0','T'],
        ['1','1','1','1','1','1','1','1']
      ]
    },
    7: {
      name: 'Square Loop',
      grid: [
        ['1','1','1','1','1','1','1'],
        ['S','0','0','0','0','1','1'],
        ['1','1','1','1','0','1','1'],
        ['1','1','1','1','0','0','T'],
        ['1','1','1','1','1','1','1']
      ]
    },
    8: {
      name: 'Double Turn',
      grid: [
        ['1','1','1','1','1','1','1','1','1'],
        ['S','0','0','1','1','1','1','1','1'],
        ['1','1','0','0','0','0','1','1','1'],
        ['1','1','1','1','1','0','0','0','T'],
        ['1','1','1','1','1','1','1','1','1']
      ]
    },
    9: {
      name: 'Spiral Path',
      grid: [
        ['1','1','1','1','1','1','1','1'],
        ['S','0','0','0','0','0','0','1'],
        ['1','1','1','1','1','1','0','1'],
        ['1','T','0','0','0','0','0','1'],
        ['1','1','1','1','1','1','1','1']
      ]
    },
    10: {
      name: 'Long Journey',
      grid: [
        ['1','1','1','1','1','1','1','1','1','1'],
        ['S','0','0','0','0','0','0','0','0','T'],
        ['1','1','1','1','1','1','1','1','1','1']
      ]
    },
    11: {
      name: 'The Maze',
      grid: [
        ['1','1','1','1','1','1','1','1','1'],
        ['S','0','0','1','0','0','0','1','1'],
        ['1','1','0','1','0','1','0','1','1'],
        ['1','0','0','0','0','1','0','0','T'],
        ['1','1','1','1','1','1','1','1','1']
      ]
    },
    12: {
      name: 'Cross Roads',
      grid: [
        ['1','1','1','1','1','1','1','1','1'],
        ['1','1','1','0','1','1','1','1','1'],
        ['S','0','0','0','0','0','0','0','T'],
        ['1','1','1','0','1','1','1','1','1'],
        ['1','1','1','1','1','1','1','1','1']
      ]
    },
    13: {
      name: 'U-Turn Challenge',
      grid: [
        ['1','1','1','1','1','1','1','1','1','1'],
        ['S','0','0','0','0','0','0','0','0','1'],
        ['1','1','1','1','1','1','1','1','0','1'],
        ['1','T','0','0','0','0','0','0','0','1'],
        ['1','1','1','1','1','1','1','1','1','1']
      ]
    },
    14: {
      name: 'Snake Path',
      grid: [
        ['1','1','1','1','1','1','1','1','1','1'],
        ['S','0','0','0','1','1','1','1','1','1'],
        ['1','1','1','0','0','0','0','1','1','1'],
        ['1','1','1','1','1','1','0','0','0','T'],
        ['1','1','1','1','1','1','1','1','1','1']
      ]
    },
    15: {
      name: 'Grand Finale',
      grid: [
        ['1','1','1','1','1','1','1','1','1','1','1'],
        ['S','0','0','0','1','1','1','1','1','1','1'],
        ['1','1','1','0','0','0','1','1','1','1','1'],
        ['1','1','1','1','1','0','0','0','0','1','1'],
        ['1','1','1','1','1','1','1','1','0','0','T'],
        ['1','1','1','1','1','1','1','1','1','1','1']
      ]
    }
  };

  function findStart(grid) {
    for (let r = 0; r < grid.length; r++) {
      for (let c = 0; c < grid[r].length; c++) {
        if (grid[r][c] === 'S') return { r, c };
      }
    }
    return { r: 0, c: 0 };
  }

  function renderGame(root, { levelId, onComplete, onBack }) {
    const level = LEVELS[levelId] || LEVELS[1];
    const rows = level.grid.length;
    const cols = level.grid[0].length;

    // Particle effects function
    function createParticles(container) {
      const particles = ['⭐', '✨', '🎉', '🎊', '💫', '🌟'];
      for (let i = 0; i < 15; i++) {
        const particle = h('div', { class: 'celebration-particle' }, particles[Math.floor(Math.random() * particles.length)]);
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${Math.random() * 0.5}s`;
        container.appendChild(particle);
        setTimeout(() => particle.remove(), 1500);
      }
    }

    // Theme state
    let currentTheme = localStorage.getItem('mazeTheme') || 'default';
    const shell = h('div', { class: `maze-shell theme-${currentTheme}` });
    // Character badge
    const charMap = {
      wizard: { name: 'Wizard', emoji: '🧙‍♂️' },
      knight: { name: 'Knight', emoji: '🛡️' },
      elf: { name: 'Elf', emoji: '🏹' },
      adventurer: { name: 'Adventurer', emoji: '🧭' },
      fox: { name: 'Fox', emoji: '🦊' },
      dragon: { name: 'Dragon', emoji: '🐉' },
      fairy: { name: 'Fairy', emoji: '🧚‍♀️' },
      robot: { name: 'Robot', emoji: '🤖' },
    };
    const selectedId = (window.AppState?.progress?.selectedCharacter) || 'wizard';
    const badge = charMap[selectedId] || charMap.wizard;

    // Show which blocks are available
    let blocksAvailable = 'Move, Loops';
    if (levelId >= 6) blocksAvailable += ', Logic';
    if (levelId >= 11) blocksAvailable += ', Variables, Functions';
    
    const header = h('div', { class: 'maze-header' },
      h('div', {},
        h('h2', { class: 'title', style: 'margin: 0;' }, level.name),
        h('div', { class: 'subtitle' }, `Level ${levelId} • Blocks: ${blocksAvailable}`)
      ),
      h('div', {},
        h('span', { class: 'char-badge' }, `${badge.emoji} ${badge.name}`),
        ' ',
        h('button', { class: 'btn tertiary', onClick: () => { window.SoundManager?.play('click'); onBack(); } }, '⬅️ Back to Levels')
      )
    );

    const gridEl = h('div', { class: 'maze-grid', style: `grid-template-columns: repeat(${cols}, 48px); position: relative;` });

    let player = findStart(level.grid);
    let start = { ...player };
    // 0=East, 1=South, 2=West, 3=North
    let dir = 0;

    function draw() {
      gridEl.innerHTML = '';
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const t = level.grid[r][c];
          const cls = t === '1' ? 'wall' : t === 'T' ? 'treasure' : t === 'S' ? 'start' : 'floor';
          const cell = h('div', { class: `cell ${cls}` });
          if (player.r === r && player.c === c) {
            // Show the selected character emoji inside the maze
            const charMap = {
              wizard: '🧙‍♂️', knight: '🛡️', elf: '🏹', adventurer: '🧭',
              fox: '🦊', dragon: '🐉', fairy: '🧚‍♀️', robot: '🤖'
            };
            const selectedId = (window.AppState?.progress?.selectedCharacter) || 'wizard';
            const emoji = charMap[selectedId] || '⭐';
            cell.appendChild(h('div', { class: 'player' }, emoji));
          } else if (t === 'T') {
            cell.appendChild(h('span', {}, '💎'));
          }
          gridEl.appendChild(cell);
        }
      }
    }

    function tryMove(dr, dc) {
      const nr = player.r + dr;
      const nc = player.c + dc;
      console.log(`Trying to move from (${player.r},${player.c}) by (${dr},${dc}) to (${nr},${nc})`);
      if (nr < 0 || nc < 0 || nr >= rows || nc >= cols) {
        console.log('  ❌ Out of bounds');
        window.SoundManager?.play('error');
        return;
      }
      const cell = level.grid[nr]?.[nc];
      console.log(`  Cell at (${nr},${nc}): "${cell}"`);
      if (cell === '1') {
        console.log('  ❌ Hit wall');
        window.SoundManager?.play('error');
        return;
      }
      player = { r: nr, c: nc };
      console.log(`  ✅ Moved to (${nr},${nc})`);
      window.SoundManager?.play('move');
      draw();
      if (cell === 'T') {
        console.log('  🎉 Reached treasure!');
        window.SoundManager?.play('success');
        
        // Create celebration particles
        createParticles(gridEl);
        
        // Calculate stars and show completion
        setTimeout(() => {
          if (window.Blockly) {
            const blockCount = window.Blockly.getMainWorkspace().getAllBlocks(false).length;
            const result = window.GameState?.completeLevel(levelId, blockCount);
            if (result) {
              const starText = '⭐'.repeat(result.stars);
              alert(`🎉 Level Complete!\n\n${starText}\n\nBlocks used: ${blockCount}\nOptimal: ${optimalBlocks}\n\n${result.newAchievements.length > 0 ? '🏆 New Achievement: ' + result.newAchievements[0].name : ''}`);
              result.newAchievements.forEach(() => window.SoundManager?.play('achievement'));
            }
          }
          onComplete?.(levelId);
        }, 150);
      }
    }

    // Removed manual arrow controls; movement is controlled via blocks only

    // Blockly workspace and actions
    const ensureFallbackToolbox = () => {
      const existing = document.getElementById('toolbox');
      if (existing) return existing;
      const xml = document.createElement('xml');
      xml.setAttribute('id', 'toolbox');
      xml.setAttribute('style', 'display:none');
      xml.innerHTML = '<category name="Move" colour="#7ED957">\
        <block type="move_forward"></block>\
        <block type="turn_left"></block>\
        <block type="turn_right"></block>\
      </category>\
      <category name="Loops" colour="#9C7BFF">\
        <block type="controls_repeat_ext"><value name="TIMES"><shadow type="math_number"><field name="NUM">3</field></shadow></value></block>\
      </category>\
      <category name="Logic" colour="#FFD66B">\
        <block type="controls_if"></block>\
      </category>';
      document.body.appendChild(xml);
      return xml;
    };
    const toolbox = (window.BlocksConfig && window.BlocksConfig.ensureToolbox && window.BlocksConfig.ensureToolbox(levelId)) || ensureFallbackToolbox();
    const workspaceHost = h('div', { class: 'workspace', style: 'height: 260px;' });

    // Create action bar first so it's always visible
    const runBtn = h('button', { class: 'btn', disabled: true }, '▶️ Run');
    const resetBtn = h('button', { class: 'btn secondary', disabled: true }, '🔄 Reset');
    const clearBtn = h('button', { class: 'btn info', disabled: true }, '🧹 Clear Blocks');
    const hintBtn = h('button', { class: 'btn', style: 'background: #FFD66B; color: #333;' }, '💡 Hint');
    const statusLabel = h('span', { class: 'tag', style: 'margin-left: 8px;' }, 'Ready');
    
    // Star display
    const optimalBlocks = window.GameState?.getOptimalBlocks(levelId) || 10;
    const starDisplay = h('span', { class: 'tag', style: 'margin-left: 8px; background: #FFD700; color: #333;' }, `⭐ Target: ${optimalBlocks} blocks`);
    
    const actionBar = h('div', { class: 'block-actions' }, runBtn, resetBtn, clearBtn, hintBtn, statusLabel, starDisplay);
    // We'll append these after grid, before workspace, to ensure visibility order

    // Delay inject until attached
    setTimeout(() => {
      if (window.Blockly) {
        const ws = Blockly.inject(workspaceHost, {
          toolbox,
          scrollbars: true,
          trashcan: true,
          renderer: 'zelos'
        });
        // Provide starter sequences per level using direct block creation
        if (ws.getTopBlocks(false).length === 0) {
          try {
            if (levelId === 1 || levelId === 4) {
              // Create repeat block with move_forward inside
              const repeatBlock = ws.newBlock('controls_repeat_ext');
              repeatBlock.moveBy(20, 20);
              const timesField = repeatBlock.getField('TIMES');
              if (timesField) {
                timesField.setValue(levelId === 1 ? 4 : 6);
              }
              repeatBlock.initSvg();
              repeatBlock.render();
              
              const moveBlock = ws.newBlock('move_forward');
              const doConnection = repeatBlock.getInput('DO')?.connection;
              if (doConnection && moveBlock.previousConnection) {
                doConnection.connect(moveBlock.previousConnection);
              }
              moveBlock.initSvg();
              moveBlock.render();
            } else {
              // Simple move_forward block for levels 2, 3, 5
              const moveBlock = ws.newBlock('move_forward');
              moveBlock.moveBy(20, 20);
              moveBlock.initSvg();
              moveBlock.render();
            }
          } catch (e) {
            console.warn('Could not create starter blocks:', e);
          }
        }

        // Helper: fallback block-walker to build and run steps
        function buildStepsFromBlock(block, steps) {
          if (!block) return;
          switch (block.type) {
            case 'move_forward': steps.push({ t: 'MOVE' }); break;
            case 'turn_left': steps.push({ t: 'TURN', v: 'L' }); break;
            case 'turn_right': steps.push({ t: 'TURN', v: 'R' }); break;
            case 'controls_repeat_ext': {
              let times = 3;
              const timesBlock = block.getInputTargetBlock && block.getInputTargetBlock('TIMES');
              if (timesBlock && timesBlock.getFieldValue) {
                times = parseInt(timesBlock.getFieldValue('NUM') || '3', 10) || 3;
              }
              const stmt = block.getInputTargetBlock && block.getInputTargetBlock('DO');
              for (let i = 0; i < times; i++) {
                let cur = stmt;
                while (cur) {
                  buildStepsFromBlock(cur, steps);
                  cur = cur.getNextBlock && cur.getNextBlock();
                }
              }
              break;
            }
            case 'controls_if': {
              // For now, ignore condition and execute first branch if exists (kid-friendly fallback)
              const thenBlk = block.getInputTargetBlock && block.getInputTargetBlock('IF0');
              let cur = thenBlk;
              while (cur) {
                buildStepsFromBlock(cur, steps);
                cur = cur.getNextBlock && cur.getNextBlock();
              }
              break;
            }
            case 'if_path_clear':
            case 'if_at_wall':
            case 'if_at_treasure': {
              // These blocks need runtime evaluation, so we'll add them as special steps
              steps.push({ t: 'CONDITIONAL', blockType: block.type, block: block });
              break;
            }
            case 'set_counter':
            case 'increment_counter':
            case 'get_counter': {
              // Variable blocks - skip in simple walker (not needed for basic levels)
              break;
            }
            default: 
              console.warn('Unknown block type in walker:', block.type);
              break;
          }
          const next = block.getNextBlock && block.getNextBlock();
          if (next) buildStepsFromBlock(next, steps);
        }
        function runSteps(steps, done) {
          if (!steps.length) { done && done(); return; }
          const step = steps.shift();
          if (step.t === 'MOVE') {
            const delta = [ [0,1], [1,0], [0,-1], [-1,0] ][dir];
            tryMove(delta[0], delta[1]);
          } else if (step.t === 'TURN') {
            if (step.v === 'L') dir = (dir + 3) % 4; else dir = (dir + 1) % 4;
            window.SoundManager?.play('turn');
            draw();
          } else if (step.t === 'CONDITIONAL') {
            // Handle conditional blocks
            let condition = false;
            if (step.blockType === 'if_path_clear') {
              const delta = [ [0,1], [1,0], [0,-1], [-1,0] ][dir];
              const nr = player.r + delta[0];
              const nc = player.c + delta[1];
              if (nr >= 0 && nc >= 0 && nr < rows && nc < cols) {
                const cell = level.grid[nr]?.[nc];
                condition = cell !== '1';
              }
            } else if (step.blockType === 'if_at_wall') {
              const delta = [ [0,1], [1,0], [0,-1], [-1,0] ][dir];
              const nr = player.r + delta[0];
              const nc = player.c + delta[1];
              condition = (nr < 0 || nc < 0 || nr >= rows || nc >= cols || level.grid[nr]?.[nc] === '1');
            } else if (step.blockType === 'if_at_treasure') {
              condition = level.grid[player.r]?.[player.c] === 'T';
            }
            
            // If condition is true, execute the DO block
            if (condition && step.block) {
              const doBlock = step.block.getInputTargetBlock && step.block.getInputTargetBlock('DO');
              if (doBlock) {
                const conditionalSteps = [];
                let cur = doBlock;
                while (cur) {
                  buildStepsFromBlock(cur, conditionalSteps);
                  cur = cur.getNextBlock && cur.getNextBlock();
                }
                // Insert conditional steps at the beginning
                steps.unshift(...conditionalSteps);
              }
            }
          }
          setTimeout(() => runSteps(steps, done), 220);
        }

        // Wire buttons now that workspace exists
        runBtn.disabled = false;
        resetBtn.disabled = false;
        clearBtn.disabled = false;

        runBtn.onclick = () => {
          // Reset before run
          player = { ...start };
          dir = 0; // face East
          draw();
          statusLabel.textContent = 'Running…';
          if (!window.Blockly || !Blockly.JavaScript) {
            // Fallback: walk the blocks
            const steps = [];
            ws.getTopBlocks(false).forEach(b => buildStepsFromBlock(b, steps));
            if (!steps.length) { alert('Add some blocks to run your program.'); statusLabel.textContent = 'Ready'; return; }
            runSteps(steps, () => { statusLabel.textContent = 'Finished!'; setTimeout(() => statusLabel.textContent = 'Ready', 800); });
            return;
          }
          let code = '';
          try {
            code = Blockly.JavaScript.workspaceToCode(ws);
            console.log('Generated code:', code);
          } catch (e) {
            console.error('Code generation error:', e);
            console.log('Falling back to block walker...');
            // Fallback to walker
            const steps = [];
            ws.getTopBlocks(false).forEach(b => buildStepsFromBlock(b, steps));
            if (!steps.length) { 
              alert('Add some blocks to run your program.'); 
              statusLabel.textContent = 'Ready'; 
              return; 
            }
            console.log('Running', steps.length, 'steps via fallback');
            runSteps(steps, () => { 
              statusLabel.textContent = 'Finished!'; 
              setTimeout(() => statusLabel.textContent = 'Ready', 800); 
            });
            return;
          }
          if (!code || !code.trim()) {
            // Use walker if generator produced empty
            const steps = [];
            ws.getTopBlocks(false).forEach(b => buildStepsFromBlock(b, steps));
            if (!steps.length) { alert('Add some blocks to run your program.'); statusLabel.textContent = 'Ready'; return; }
            runSteps(steps, () => { statusLabel.textContent = 'Finished!'; setTimeout(() => statusLabel.textContent = 'Ready', 800); });
            return;
          }
          // Game state for new blocks
          let counter = 0;
          
          const api = {
            MOVE: () => {
              const delta = [ [0,1], [1,0], [0,-1], [-1,0] ][dir];
              tryMove(delta[0], delta[1]);
            },
            TURN: (lr) => {
              if (lr === 'L') dir = (dir + 3) % 4; else if (lr === 'R') dir = (dir + 1) % 4;
              draw();
            },
            IS_PATH_CLEAR: () => {
              const delta = [ [0,1], [1,0], [0,-1], [-1,0] ][dir];
              const nr = player.r + delta[0];
              const nc = player.c + delta[1];
              if (nr < 0 || nc < 0 || nr >= rows || nc >= cols) return false;
              const cell = level.grid[nr]?.[nc];
              return cell !== '1';
            },
            IS_WALL_AHEAD: () => {
              const delta = [ [0,1], [1,0], [0,-1], [-1,0] ][dir];
              const nr = player.r + delta[0];
              const nc = player.c + delta[1];
              if (nr < 0 || nc < 0 || nr >= rows || nc >= cols) return true;
              const cell = level.grid[nr]?.[nc];
              return cell === '1';
            },
            IS_AT_TREASURE: () => {
              const cell = level.grid[player.r]?.[player.c];
              return cell === 'T';
            },
            SET_COUNTER: (val) => {
              counter = val;
            },
            GET_COUNTER: () => {
              return counter;
            },
            INCREMENT_COUNTER: () => {
              counter++;
            }
          };
          if (!window.BlockLogic || !window.BlockLogic.runProgram) {
            alert('Run engine missing.');
            // Fallback to walker
            const steps = [];
            ws.getTopBlocks(false).forEach(b => buildStepsFromBlock(b, steps));
            if (!steps.length) { statusLabel.textContent = 'Ready'; return; }
            runSteps(steps, () => { statusLabel.textContent = 'Finished!'; setTimeout(() => statusLabel.textContent = 'Ready', 800); });
            return;
          }
          // Always use the animated walker for better UX
          const steps = [];
          ws.getTopBlocks(false).forEach(b => buildStepsFromBlock(b, steps));
          if (!steps.length) { 
            alert('Add some blocks to run your program.'); 
            statusLabel.textContent = 'Ready'; 
            return; 
          }
          console.log('Running', steps.length, 'steps');
          runSteps(steps, () => { 
            statusLabel.textContent = 'Finished!'; 
            setTimeout(() => statusLabel.textContent = 'Ready', 800); 
          });
        };

        resetBtn.onclick = () => { 
          player = { ...start }; 
          dir = 0; 
          draw(); 
          statusLabel.textContent = 'Ready'; 
          window.SoundManager?.play('click');
        };
        clearBtn.onclick = () => { 
          ws.clear(); 
          statusLabel.textContent = 'Ready'; 
          window.SoundManager?.play('click');
        };
        hintBtn.onclick = () => {
          showHintModal(levelId);
          window.SoundManager?.play('click');
        };
      }
    }, 0);

    // Theme unlocking based on level progress
    const progress = window.AppState?.progress || { maxLevelUnlocked: 1 };
    const forestUnlocked = progress.maxLevelUnlocked >= 5;  // Unlock at level 5
    const castleUnlocked = progress.maxLevelUnlocked >= 10; // Unlock at level 10
    const spaceUnlocked = progress.maxLevelUnlocked >= 15;  // Unlock at level 15

    // Theme selector
    const themeSelector = h('div', { class: 'theme-selector' },
      h('button', { 
        class: `theme-btn default ${currentTheme === 'default' ? 'active' : ''}`,
        onClick: () => {
          currentTheme = 'default';
          localStorage.setItem('mazeTheme', 'default');
          shell.className = 'maze-shell theme-default';
          window.SoundManager?.play('click');
        }
      }, '🎨 Default'),
      h('button', { 
        class: `theme-btn forest ${currentTheme === 'forest' ? 'active' : ''}`,
        disabled: !forestUnlocked,
        onClick: () => {
          if (!forestUnlocked) return;
          currentTheme = 'forest';
          localStorage.setItem('mazeTheme', 'forest');
          shell.className = 'maze-shell theme-forest';
          window.SoundManager?.play('click');
        },
        title: forestUnlocked ? 'Forest Theme' : '🔒 Unlock at Level 5'
      }, forestUnlocked ? '🌲 Forest' : '🔒 Forest'),
      h('button', { 
        class: `theme-btn castle ${currentTheme === 'castle' ? 'active' : ''}`,
        disabled: !castleUnlocked,
        onClick: () => {
          if (!castleUnlocked) return;
          currentTheme = 'castle';
          localStorage.setItem('mazeTheme', 'castle');
          shell.className = 'maze-shell theme-castle';
          window.SoundManager?.play('click');
        },
        title: castleUnlocked ? 'Castle Theme' : '🔒 Unlock at Level 10'
      }, castleUnlocked ? '🏰 Castle' : '🔒 Castle'),
      h('button', { 
        class: `theme-btn space ${currentTheme === 'space' ? 'active' : ''}`,
        disabled: !spaceUnlocked,
        onClick: () => {
          if (!spaceUnlocked) return;
          currentTheme = 'space';
          localStorage.setItem('mazeTheme', 'space');
          shell.className = 'maze-shell theme-space';
          window.SoundManager?.play('click');
        },
        title: spaceUnlocked ? 'Space Theme' : '🔒 Unlock at Level 15'
      }, spaceUnlocked ? '🚀 Space' : '🔒 Space')
    );

    shell.appendChild(header);
    shell.appendChild(themeSelector);
    shell.appendChild(gridEl);
    shell.appendChild(h('div', { class: 'toolbox-title' }, 'Coding Workspace'));
    shell.appendChild(actionBar);
    shell.appendChild(workspaceHost);
    root.appendChild(shell);

    draw();
  }

  window.UI = Object.assign({}, window.UI, { renderGame });
})();
