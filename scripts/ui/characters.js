(function(){
  const characters = [
    { id: 'wizard', name: 'Wizard', emoji: '🧙‍♂️', unlockAtLevel: 1 },
    { id: 'knight', name: 'Knight', emoji: '🛡️', unlockAtLevel: 3 },
    { id: 'elf', name: 'Elf', emoji: '🏹', unlockAtLevel: 5 },
    { id: 'adventurer', name: 'Adventurer', emoji: '🧭', unlockAtLevel: 7 },
    { id: 'fox', name: 'Fox', emoji: '🦊', unlockAtLevel: 9 },
    { id: 'dragon', name: 'Dragon', emoji: '🐉', unlockAtLevel: 11 },
    { id: 'fairy', name: 'Fairy', emoji: '🧚‍♀️', unlockAtLevel: 13 },
    { id: 'robot', name: 'Robot', emoji: '🤖', unlockAtLevel: 15 },
  ];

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

  function renderShell(titleText, subtitleText) {
    const logo = h('div', { class: 'logo-badge' });
    const header = h('div', { class: 'header' },
      logo,
      h('div', {},
        h('h1', { class: 'title' }, titleText),
        subtitleText ? h('p', { class: 'subtitle' }, subtitleText) : null
      )
    );
    return h('div', { class: 'shell' }, header);
  }

  function renderCharacters(root, { progress, onSelect, onBack }) {
    const shell = renderShell('🌟 Choose Your Hero! 🌟', 'Pick your coding companion for this adventure');
    
    // Add a fun instruction banner
    const banner = h('div', { 
      style: 'background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 15px; border-radius: 12px; text-align: center; margin: 20px 0; font-size: 16px; font-weight: 600;'
    }, '✨ Click on a hero to start your coding journey! ✨');
    
    const grid = h('div', { class: 'char-grid' });

    characters.forEach(char => {
      const unlocked = (progress?.maxLevelUnlocked ?? 1) >= char.unlockAtLevel;

      const card = h('div', { class: 'char-card', onClick: () => {
        if (!unlocked) return;
        window.SoundManager?.play('click');
        onSelect?.(char.id);
      } },
        h('div', { class: 'char-emoji', role: 'img', 'aria-label': char.name }, char.emoji),
        h('div', { class: 'char-name' }, char.name),
        !unlocked ? h('div', { class: 'char-lock' }, `🔒 Unlock at Level ${char.unlockAtLevel}`) : 
                    h('div', { style: 'color: #4CAF50; font-size: 12px; margin-top: 5px;' }, '✓ Available')
      );

      if (!unlocked) card.classList.add('locked');
      if (progress?.selectedCharacter === char.id) {
        card.classList.add('selected');
        // Add a special glow effect for selected character
        card.style.boxShadow = '0 0 20px rgba(102, 126, 234, 0.8)';
        card.style.border = '3px solid #667eea';
      }
      
      // Add hover effect for unlocked cards
      if (unlocked) {
        card.addEventListener('mouseenter', () => {
          card.style.transform = 'scale(1.05) translateY(-5px)';
          card.style.boxShadow = '0 8px 16px rgba(0,0,0,0.2)';
        });
        card.addEventListener('mouseleave', () => {
          if (progress?.selectedCharacter !== char.id) {
            card.style.transform = 'scale(1)';
            card.style.boxShadow = '';
          }
        });
      }

      grid.appendChild(card);
    });

    const actions = h('div', { class: 'actions' },
      h('button', { class: 'btn tertiary', onClick: () => { window.SoundManager?.play('click'); onBack(); } }, '⬅️ Back')
    );

    shell.appendChild(banner);
    shell.appendChild(grid);
    shell.appendChild(actions);
    root.appendChild(shell);
  }

  window.UI = Object.assign({}, window.UI, { renderCharacters });
})();
