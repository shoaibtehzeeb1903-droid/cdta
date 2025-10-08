(function(){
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

  function iconEmoji(emoji) {
    return h('span', { class: 'icon', ariaHidden: 'true' }, emoji);
  }

  function renderMenu(root, handlers) {
    const shell = renderShell('Code the Maze Adventure', 'A magical coding quest');

    const grid = h('div', { class: 'btn-grid' },
      h('button', { class: 'btn', onClick: () => { window.SoundManager?.play('click'); handlers.onStartAdventure(); } }, iconEmoji('🎮'), 'Start Adventure'),
      h('button', { class: 'btn', onClick: () => { window.SoundManager?.play('click'); handlers.onPlayGuest(); } }, iconEmoji('👤'), 'Play as Guest'),
      h('button', { class: 'btn secondary', onClick: () => { window.SoundManager?.play('click'); handlers.onAchievements(); } }, iconEmoji('🏆'), 'Achievements'),
      h('button', { class: 'btn info', onClick: () => { window.SoundManager?.play('click'); handlers.onHowToPlay(); } }, iconEmoji('📘'), 'How to Play'),
    );
    
    // Sound/Music toggles
    const state = window.GameState?.load();
    const soundToggle = h('button', { 
      class: 'btn', 
      style: 'margin-top: 20px; background: ' + (state?.soundEnabled ? '#4CAF50' : '#999'),
      onClick: () => {
        window.SoundManager?.toggle('sound');
        window.location.reload();
      }
    }, state?.soundEnabled ? '🔊 Sound: ON' : '🔇 Sound: OFF');
    
    const musicToggle = h('button', { 
      class: 'btn', 
      style: 'margin-top: 10px; background: ' + (state?.musicEnabled ? '#4CAF50' : '#999'),
      onClick: () => {
        window.SoundManager?.toggle('music');
        window.location.reload();
      }
    }, state?.musicEnabled ? '🎵 Music: ON' : '🎵 Music: OFF');

    const footer = h('div', { class: 'footer' },
      h('div', {}, '© Code the Maze Adventure')
    );

    shell.appendChild(grid);
    shell.appendChild(soundToggle);
    shell.appendChild(musicToggle);
    shell.appendChild(footer);
    root.appendChild(shell);
  }

  function renderLogin(root, handlers) {
    const shell = renderShell('Begin Your Quest', 'Sign in or play as guest');

    const form = h('form', { class: 'form', onSubmit: (e) => {
      e.preventDefault();
      const data = {
        username: e.target.elements.username.value.trim(),
        password: e.target.elements.password.value,
      };
      if (!data.username || !data.password) {
        alert('Please enter both username and password.');
        return;
      }
      handlers.onBegin?.(data);
    }},
      h('div', { class: 'field' },
        h('label', { class: 'label', for: 'username' }, 'Username'),
        h('input', { class: 'input', id: 'username', name: 'username', type: 'text', placeholder: 'e.g., SkyWizard7', required: true })
      ),
      h('div', { class: 'field' },
        h('label', { class: 'label', for: 'password' }, 'Password'),
        h('input', { class: 'input', id: 'password', name: 'password', type: 'password', placeholder: '••••••••', required: true })
      ),
      h('div', { class: 'actions' },
        h('button', { class: 'btn', type: 'submit', onClick: () => window.SoundManager?.play('click') }, iconEmoji('🚀'), 'Begin Quest'),
        h('button', { class: 'btn tertiary', type: 'button', onClick: () => { window.SoundManager?.play('click'); handlers.onBack(); } }, iconEmoji('⬅️'), 'Back')
      ),
      h('div', { class: 'hr' }),
      h('div', { class: 'actions' },
        h('button', { class: 'btn info', type: 'button', onClick: () => { window.SoundManager?.play('click'); handlers.onGuest(); } }, iconEmoji('🕹️'), 'Play as Guest')
      )
    );

    shell.appendChild(form);
    root.appendChild(shell);
  }

  function showHowToPlay() {
    const root = document.getElementById('modal-root');
    root.innerHTML = '';
    const overlay = h('div', { class: 'modal-overlay', role: 'dialog', 'aria-modal': 'true' });

    const close = () => { window.SoundManager?.play('click'); root.innerHTML = ''; };

    const modal = h('div', { class: 'modal' },
      h('button', { class: 'link-btn close', onClick: close }, 'Close'),
      h('h3', {}, 'How to Play'),
      h('div', { class: 'slides' },
        h('p', {}, '1. Pick a character and a level on the magical map.'),
        h('p', {}, '2. Use coding blocks to move, turn, and collect treasures.'),
        h('p', {}, '3. Press Run to watch your hero follow your code!'),
        h('p', {}, '4. Learn loops and decisions to solve trickier mazes.'),
        h('p', {}, '5. Earn treasures and unlock new heroes as you progress!')
      )
    );

    overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
    overlay.appendChild(modal);
    root.appendChild(overlay);
  }

  window.UI = { renderMenu, renderLogin, showHowToPlay };
})();
