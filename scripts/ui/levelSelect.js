(function(){
  const levels = [
    { id: 1, stage: 'Beginner', name: 'Straight Path' },
    { id: 2, stage: 'Beginner', name: 'Simple Turns' },
    { id: 3, stage: 'Beginner', name: 'Small Detour' },
    { id: 4, stage: 'Beginner', name: 'Mini Loop' },
    { id: 5, stage: 'Beginner', name: 'Two Paths' },
    { id: 6, stage: 'Intermediate', name: 'Zigzag Path' },
    { id: 7, stage: 'Intermediate', name: 'Square Loop' },
    { id: 8, stage: 'Intermediate', name: 'Double Turn' },
    { id: 9, stage: 'Intermediate', name: 'Spiral Path' },
    { id: 10, stage: 'Intermediate', name: 'Long Journey' },
    { id: 11, stage: 'Advanced', name: 'The Maze' },
    { id: 12, stage: 'Advanced', name: 'Cross Roads' },
    { id: 13, stage: 'Advanced', name: 'U-Turn Challenge' },
    { id: 14, stage: 'Advanced', name: 'Snake Path' },
    { id: 15, stage: 'Advanced', name: 'Grand Finale' },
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

  function section(title) {
    return h('h3', { class: 'subtitle', style: 'margin: 12px 0 6px; font-weight: 800;' }, title);
  }

  function renderLevelSelect(root, { progress, onPickLevel, onBack }) {
    const shell = renderShell('Select a Level', `Hero: ${progress?.selectedCharacter ?? '—'}`);

    const container = h('div', {});

    const makeGrid = (items) => {
      const grid = h('div', { class: 'btn-grid' });
      items.forEach(lv => {
        // Developer mode: Check if URL has ?dev=true to unlock all levels
        const devMode = window.location.search.includes('dev=true');
        const unlocked = devMode || (progress?.maxLevelUnlocked ?? 1) >= lv.id;
        
        // Show stars if level is completed
        const stars = progress?.levelStars?.[lv.id] || 0;
        const starText = stars > 0 ? ' ' + '⭐'.repeat(stars) : '';
        
        const btn = h('button', { class: 'btn', onClick: () => { if (unlocked) { window.SoundManager?.play('click'); onPickLevel?.(lv.id); } } }, `${unlocked ? '🗺️' : '🔒'} ${lv.id}. ${lv.name}${starText}`);
        if (!unlocked) btn.style.opacity = 0.6;
        grid.appendChild(btn);
      });
      return grid;
    };

    const beginner = levels.filter(l => l.stage === 'Beginner');
    const intermediate = levels.filter(l => l.stage === 'Intermediate');
    const advanced = levels.filter(l => l.stage === 'Advanced');

    container.appendChild(section('Beginner (1–5) — Learn Basics'));
    container.appendChild(makeGrid(beginner));

    container.appendChild(section('Intermediate (6–10) — More Logic'));
    container.appendChild(makeGrid(intermediate));

    container.appendChild(section('Advanced (11–15) — Strategy & Challenge'));
    container.appendChild(makeGrid(advanced));

    const actions = h('div', { class: 'actions' },
      h('button', { class: 'btn tertiary', onClick: () => { window.SoundManager?.play('click'); onBack(); } }, '⬅️ Back')
    );

    shell.appendChild(container);
    shell.appendChild(actions);
    root.appendChild(shell);
  }

  window.UI = Object.assign({}, window.UI, { renderLevelSelect });
})();
