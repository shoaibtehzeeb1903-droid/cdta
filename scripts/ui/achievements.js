// Achievements UI
(function(){
  const h = (tag, props = {}, ...children) => {
    const el = document.createElement(tag);
    Object.entries(props || {}).forEach(([k, v]) => {
      if (k === 'class') el.className = v;
      else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.substring(2).toLowerCase(), v);
      else if (k === 'html') el.innerHTML = v;
      else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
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

  function renderAchievements(root, { onBack }) {
    const state = window.GameState?.load();
    const allAchievements = window.GameState?.getAchievements() || [];
    
    const shell = renderShell('🏆 Achievements', `Total Stars: ${state?.totalStars || 0} ⭐`);
    
    const container = h('div', { style: { padding: '20px' } });
    
    // Progress summary
    const summary = h('div', { 
      style: { 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '20px',
        borderRadius: '12px',
        color: 'white',
        marginBottom: '20px',
        textAlign: 'center'
      }
    },
      h('h2', { style: { margin: '0 0 10px 0' } }, 'Your Progress'),
      h('div', { style: { fontSize: '18px' } }, 
        `Levels Completed: ${state?.completedLevels?.length || 0}/15`
      ),
      h('div', { style: { fontSize: '18px', marginTop: '5px' } }, 
        `Achievements: ${state?.achievements?.length || 0}/${allAchievements.length}`
      )
    );
    container.appendChild(summary);
    
    // Achievement grid
    const grid = h('div', { 
      style: { 
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: '15px',
        marginBottom: '20px'
      }
    });
    
    allAchievements.forEach(achievement => {
      const unlocked = state?.achievements?.includes(achievement.id);
      
      const card = h('div', {
        style: {
          background: unlocked ? 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' : '#e0e0e0',
          padding: '20px',
          borderRadius: '12px',
          textAlign: 'center',
          opacity: unlocked ? '1' : '0.5',
          transition: 'transform 0.2s',
          cursor: 'pointer'
        }
      },
        h('div', { style: { fontSize: '48px', marginBottom: '10px' } }, achievement.icon),
        h('h3', { style: { margin: '0 0 8px 0', color: unlocked ? 'white' : '#666' } }, achievement.name),
        h('p', { style: { margin: '0', fontSize: '14px', color: unlocked ? 'rgba(255,255,255,0.9)' : '#999' } }, achievement.desc),
        unlocked ? h('div', { style: { marginTop: '10px', fontSize: '12px', color: 'rgba(255,255,255,0.8)' } }, '✓ Unlocked!') : null
      );
      
      card.addEventListener('mouseenter', () => {
        if (unlocked) card.style.transform = 'scale(1.05)';
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = 'scale(1)';
      });
      card.addEventListener('click', () => {
        if (unlocked) window.SoundManager?.play('star');
      });
      
      grid.appendChild(card);
    });
    
    container.appendChild(grid);
    
    // Back button
    const actions = h('div', { class: 'actions' },
      h('button', { class: 'btn tertiary', onClick: () => { window.SoundManager?.play('click'); onBack(); } }, '⬅️ Back to Menu')
    );
    
    shell.appendChild(container);
    shell.appendChild(actions);
    root.appendChild(shell);
  }

  window.UI = Object.assign({}, window.UI, { renderAchievements });
})();
