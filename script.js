(() => {
  'use strict';

  // Single contact email constant — swap before publishing
  const EMAIL = 'hello@aditi.example';

  const ROWS = 22;
  const ROW_W = 280;
  const ROW_H = 124;
  const ROW_GAP = 6;
  const ROW_PITCH = ROW_H + ROW_GAP; // 130px
  const RADIUS = (ROWS * ROW_PITCH) / (2 * Math.PI); // ~455.18px
  const STEP_DEG = 360 / ROWS;

  const SKILLS = [
    'UI / UX',
    'Interaction design',
    'Motion design',
    'Prototyping',
    'Figma',
    'Framer',
    'Claude',
    'React',
    '3D',
  ];

  const PROJECTS = [
    { num: '01', id: 'funnelscope', title: 'FunnelScope', desc: 'Browser-local SQLite WASM funnel analytics & drop-off diagnostics.', url: 'https://funnelscope-flame.vercel.app' },
    { num: '02', id: 'zenwood', title: 'Zenwood', desc: 'A keyboard portfolio you can click through, key by key.', url: '#zenwood' },
    { num: '03', id: 'the-depot', title: 'The depot', desc: 'A claw that lifts a shipping container and unpacks my work.', url: '#the-depot' },
    { num: '04', id: 'the-shredder', title: 'The shredder', desc: 'Type a boring idea and watch it get shredded.', url: '#the-shredder' },
    { num: '05', id: 'look-closer', title: 'Look closer', desc: 'A magnifying glass with four hidden secrets.', url: '#look-closer' },
    { num: '06', id: 'garden-keys', title: 'Garden keys', desc: 'A turf keyboard where flowers grow on every key.', url: '#garden-keys' },
    { num: '07', id: 'key-ball', title: 'Key ball', desc: 'A ball of keycaps that spells PORTFOLIO.', url: '#key-ball' },
    { num: '08', id: 'paper-gun', title: 'Paper gun', desc: 'Hold the trigger and my work sprays out like money.', url: '#paper-gun' },
    { num: '09', id: 'the-tape', title: 'The tape', desc: 'A neon roll of tape you can drag anywhere.', url: '#the-tape' },
    { num: '10', id: 'the-clock', title: 'The clock', desc: 'A clock that spells PORTFOLIO. Every hour is a project.', url: '#the-clock' },
    { num: '11', id: 'slot-machine', title: 'Slot machine', desc: 'Drag the lever down and the reels spell out one of my projects.', url: '#slot-machine' },
    { num: '12', id: 'toast-bar', title: 'Toast bar', desc: 'Butter the toast, then drag on toppings. Every topping is a project.', url: '#toast-bar' },
    { num: '13', id: 'box-of-bold-ideas', title: 'Box of bold ideas', desc: 'Every box in the pile holds a piece of my work.', url: '#box-of-bold-ideas' },
    { num: '14', id: '12-doors', title: '12 doors', desc: 'Every door on my calendar hides a piece of my work.', url: '#12-doors' },
    { num: '15', id: 'flip-calendar', title: 'Flip calendar', desc: 'A flip calendar portfolio, 2026 edition.', url: '#flip-calendar' },
    { num: '16', id: '3d-ribbon-portfolio', title: '3D Ribbon Portfolio', desc: 'This site — a 22-row pure CSS 3D ribbon with zero WebGL.', url: 'https://github.com/AditiMondal25/Portfolio' },
  ];

  const INFO_ITEMS = {
    about: {
      kind: 'about',
      kicker: 'ABOUT ADITI',
      title: "Hi, I'm Aditi",
      desc: "A vibe coder with a curious mind. I build user-centred products people love to use.",
      cta: 'Click to read more',
    },
    stats50: {
      kind: 'about',
      kicker: 'TRACK RECORD',
      title: '50 apps built',
      desc: '50 apps built, 30 brands trusted me.',
      cta: 'Click to read more',
    },
    stats30: {
      kind: 'about',
      kicker: 'COLLABORATIONS',
      title: '30 brands',
      desc: '30 brands trusted me to craft playful, human products.',
      cta: 'Click to read more',
    },
    process: {
      kind: 'about',
      kicker: 'PROCESS',
      title: 'How I work',
      desc: 'Talk, sketch, build, launch. Then I polish it until it feels good.',
      cta: 'Click to read more',
    },
    skills: {
      kind: 'about',
      kicker: 'TOOLKIT',
      title: 'Skills & craft',
      desc: SKILLS.join(' · '),
      cta: 'Click to read more',
    },
    contact: {
      kind: 'contact',
      kicker: 'LET’S TALK',
      title: 'Want to be next?',
      desc: '50 apps built, 30 brands trusted me so far. Want to be next?',
      cta: 'Click to email me ↗',
      url: `mailto:${EMAIL}`,
    },
  };

  // 22 rows mixing wide and half-tile pairs across all 16 projects + info cards
  const ROW_SPECS = [
    [{ item: PROJECTS[0], style: 'type-stack', word: 'FUNNELSCOPE', dot: '#3fd13f' }],
    [
      { item: PROJECTS[2], style: 'event-poster', bg: '#ff6a1f', top: 'BUILD 03 · CONTAINER', lines: ['THE DEPOT', 'UNPACKING', 'BOLD WORK', 'BY HAND'] },
      { item: INFO_ITEMS.stats50, style: 'big-number', bg: '#2d5bff', num: '50', label: 'APPS BUILT' },
    ],
    [{ item: PROJECTS[3], style: 'sticker-pattern', pill: 'THE SHREDDER' }],
    [
      { item: PROJECTS[4], style: 'serif-card', bg: '#ff8fc8', label: 'BUILD 05', serif: 'Look closer' },
      { item: PROJECTS[5], style: 'brand-block', bg: '#2f8f4e', word: 'GARDEN', label: 'BUILD 06', serif: 'turf keys' },
    ],
    [{ item: PROJECTS[6], style: 'flame-bars', top: 'BUILD 07 · SPHERE', word: 'KEY BALL' }],
    [
      { item: INFO_ITEMS.about, style: 'serif-card', bg: '#f4ecdc', label: 'VIBE CODER', serif: "Hi, I'm Aditi" },
      { item: PROJECTS[7], style: 'type-stack', word: 'PAPERGUN', dot: '#ffe23a' },
    ],
    [{ item: PROJECTS[8], style: 'event-poster', bg: '#2d5bff', top: 'BUILD 09 · NEON', lines: ['THE TAPE', 'DRAG ANY', 'WHERE ON', 'SCREEN'] }],
    [
      { item: PROJECTS[9], style: 'ticket', title: 'THE CLOCK', code: 'Nº 010' },
      { item: INFO_ITEMS.stats30, style: 'big-number', bg: '#ff3b1f', num: '30', label: 'BRANDS TRUSTED' },
    ],
    [{ item: PROJECTS[10], style: 'brand-block', bg: '#ff3b1f', word: 'SLOTS', label: 'BUILD 11', serif: 'pull the lever' }],
    [
      { item: PROJECTS[11], style: 'serif-card', bg: '#ffe23a', label: 'BUILD 12', serif: 'Toast bar' },
      { item: INFO_ITEMS.process, style: 'event-poster', bg: '#3fd13f', top: 'WORKFLOW', lines: ['TALK', 'SKETCH', 'BUILD', 'POLISH'] },
    ],
    [{ item: PROJECTS[12], style: 'type-stack', word: 'BOLD BOX', dot: '#ff3b1f' }],
    [
      { item: PROJECTS[13], style: 'sticker-pattern', pill: '12 DOORS' },
      { item: INFO_ITEMS.skills, style: 'skill-tags', tags: SKILLS },
    ],
    [{ item: PROJECTS[14], style: 'flame-bars', top: 'BUILD 15 · 2026', word: 'CALENDAR' }],
    [
      { item: INFO_ITEMS.contact, style: 'ticket', title: 'NEXT BUILD?', code: 'EMAIL' },
      { item: PROJECTS[1], style: 'brand-block', bg: '#0d0d0d', word: 'ZENWOOD', label: 'KEY BY KEY', serif: 'build 02' },
    ],
    [{ item: PROJECTS[3], style: 'event-poster', bg: '#ff3b1f', top: 'BUILD 04 · INTERACTIVE', lines: ['SHRED', 'BORING', 'IDEAS', 'TODAY'] }],
    [
      { item: PROJECTS[5], style: 'serif-card', bg: '#3fd13f', label: 'TURF KEYS', serif: 'Garden keys' },
      { item: PROJECTS[7], style: 'sticker-pattern', pill: 'PAPER GUN' },
    ],
    [{ item: PROJECTS[8], style: 'type-stack', word: 'THE TAPE', dot: '#ff8fc8' }],
    [
      { item: PROJECTS[9], style: 'flame-bars', top: 'EVERY HOUR', word: 'CLOCK' },
      { item: PROJECTS[15], style: 'ticket', title: '3D RIBBON', code: 'Nº 016' },
    ],
    [{ item: PROJECTS[11], style: 'brand-block', bg: '#ff6a1f', word: 'TOASTBAR', label: 'BUILD 12', serif: 'butter & jam' }],
    [
      { item: PROJECTS[12], style: 'serif-card', bg: '#ff8fc8', label: 'BUILD 13', serif: 'Bold ideas' },
      { item: PROJECTS[2], style: 'type-stack', word: 'THE DEPOT', dot: '#2d5bff' },
    ],
    [{ item: INFO_ITEMS.skills, style: 'skill-tags', tags: SKILLS }],
    [
      { item: PROJECTS[13], style: 'event-poster', bg: '#2f8f4e', top: 'CALENDAR', lines: ['TWELVE', 'DOORS', 'OPEN', 'NOW'] },
      { item: PROJECTS[14], style: 'ticket', title: 'FLIP 2026', code: 'Nº 015' },
    ],
  ];

  // DOM refs
  const stage = document.getElementById('stage');
  const ribbonViewport = document.getElementById('ribbonViewport');
  const ribbonTilt = document.getElementById('ribbonTilt');
  const ribbonRing = document.getElementById('ribbonRing');
  const floorShadow = document.getElementById('floorShadow');

  const letsTalkBtn = document.getElementById('letsTalkBtn');
  const openWorkBtn = document.getElementById('openWorkBtn');
  const openAboutBtn = document.getElementById('openAboutBtn');
  const footerHint = document.getElementById('footerHint');

  const passingNum = document.getElementById('passingNum');
  const passingMeta = document.getElementById('passingMeta');
  const passingTitle = document.getElementById('passingTitle');
  const passingTitleText = document.getElementById('passingTitleText');
  const passingDesc = document.getElementById('passingDesc');

  const hoverPopup = document.getElementById('hoverPopup');
  const popupPoster = document.getElementById('popupPoster');
  const popupKicker = document.getElementById('popupKicker');
  const popupTitle = document.getElementById('popupTitle');
  const popupDesc = document.getElementById('popupDesc');
  const popupCta = document.getElementById('popupCta');

  const tileDialog = document.getElementById('tileDialog');
  const tileDialogPoster = document.getElementById('tileDialogPoster');
  const tileDialogKicker = document.getElementById('tileDialogKicker');
  const tileDialogTitle = document.getElementById('tileDialogTitle');
  const tileDialogDesc = document.getElementById('tileDialogDesc');
  const tileDialogAction = document.getElementById('tileDialogAction');

  const workDialog = document.getElementById('workDialog');
  const workList = document.getElementById('workList');

  const aboutDialog = document.getElementById('aboutDialog');
  const aboutSkills = document.getElementById('aboutSkills');
  const aboutEmailLink = document.getElementById('aboutEmailLink');

  // Wire single EMAIL constant
  letsTalkBtn.href = `mailto:${EMAIL}`;
  aboutEmailLink.href = `mailto:${EMAIL}`;
  aboutEmailLink.textContent = EMAIL;

  // Populate Work dialog & About skills
  PROJECTS.forEach((p) => {
    const isExt = p.url.startsWith('http');
    const li = document.createElement('li');
    li.className = 'work-item';
    li.innerHTML = `
      <a href="${p.url}"${isExt ? ' target="_blank" rel="noopener"' : ''}>
        <span class="work-num">${p.num}</span>
        <span>
          <span class="work-name">${p.title}</span>
          <span class="work-desc">${p.desc}</span>
        </span>
        <span class="work-arrow" aria-hidden="true">↗</span>
      </a>
    `;
    workList.appendChild(li);
  });

  SKILLS.forEach((s) => {
    const span = document.createElement('span');
    span.className = 'about-skill-pill';
    span.textContent = s;
    aboutSkills.appendChild(span);
  });

  // Sticker SVG pattern generator
  function stickerPatternSvg() {
    return `
      <svg class="sp-bg" viewBox="0 0 280 124" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <!-- Green blob + arrow circle -->
        <path d="M22 26c9-12 28-8 31 5s-8 23-21 21-19-14-10-26z" fill="#3fd13f"/>
        <circle cx="42" cy="34" r="11" fill="#fff" stroke="#0d0d0d" stroke-width="1.8"/>
        <path d="M38 38l8-8m0 0h-6m6 0v6" stroke="#0d0d0d" stroke-width="1.8" stroke-linecap="round"/>
        <!-- Flower -->
        <g transform="translate(230,28)">
          <circle cx="0" cy="-8" r="5" fill="#ff8fc8" stroke="#0d0d0d" stroke-width="1.4"/>
          <circle cx="8" cy="0" r="5" fill="#ff8fc8" stroke="#0d0d0d" stroke-width="1.4"/>
          <circle cx="0" cy="8" r="5" fill="#ff8fc8" stroke="#0d0d0d" stroke-width="1.4"/>
          <circle cx="-8" cy="0" r="5" fill="#ff8fc8" stroke="#0d0d0d" stroke-width="1.4"/>
          <circle cx="0" cy="0" r="4" fill="#ffe23a" stroke="#0d0d0d" stroke-width="1.4"/>
        </g>
        <!-- Keycap -->
        <g transform="translate(18,82) rotate(-8)">
          <rect width="26" height="24" rx="5" fill="#fff" stroke="#0d0d0d" stroke-width="1.8"/>
          <rect x="4" y="3" width="18" height="14" rx="3" fill="#f4ecdc" stroke="#0d0d0d" stroke-width="1.2"/>
        </g>
        <!-- Shredded strips -->
        <g transform="translate(124,10) rotate(6)">
          <rect x="0" y="0" width="5" height="24" rx="2" fill="#ff3b1f"/>
          <rect x="8" y="3" width="5" height="22" rx="2" fill="#2d5bff"/>
          <rect x="16" y="-2" width="5" height="25" rx="2" fill="#ffe23a"/>
        </g>
        <!-- Clock -->
        <g transform="translate(236,92)">
          <circle r="13" fill="#ffe23a" stroke="#0d0d0d" stroke-width="1.8"/>
          <path d="M0-7v7l5 3" stroke="#0d0d0d" stroke-width="1.8" stroke-linecap="round"/>
        </g>
        <!-- Extra keycap -->
        <g transform="translate(124,86) rotate(5)">
          <rect width="24" height="22" rx="5" fill="#2d5bff" stroke="#0d0d0d" stroke-width="1.6"/>
          <circle cx="12" cy="11" r="3" fill="#fff"/>
        </g>
      </svg>
    `;
  }

  function renderPosterHtml(spec) {
    switch (spec.style) {
      case 'type-stack':
        return `
          <div class="poster poster--type-stack">
            <span class="ts-line">${spec.word}</span>
            <span class="ts-line">${spec.word}</span>
            <span class="ts-line">${spec.word}</span>
            <span class="ts-line">${spec.word}</span>
            <span class="ts-dot" style="background:${spec.dot}"></span>
          </div>
        `;
      case 'flame-bars':
        return `
          <div class="poster poster--flame-bars">
            <div class="fb-top">${spec.top}</div>
            <div class="fb-word">${spec.word}</div>
          </div>
        `;
      case 'sticker-pattern':
        return `
          <div class="poster poster--sticker-pattern">
            ${stickerPatternSvg()}
            <span class="sp-pill">${spec.pill}</span>
          </div>
        `;
      case 'event-poster':
        return `
          <div class="poster poster--event-poster" style="background:${spec.bg}">
            <div class="ep-bar"><span>${spec.top}</span><span>2026</span></div>
            <div class="ep-body">
              ${spec.lines.map((l) => `<div class="ep-line">${l}</div>`).join('')}
            </div>
          </div>
        `;
      case 'brand-block':
        return `
          <div class="poster poster--brand-block">
            <div class="bb-head" style="background:${spec.bg}">
              <div class="bb-word">${spec.word}</div>
            </div>
            <div class="bb-foot">
              <span class="bb-label">${spec.label}</span>
              <span class="bb-serif">${spec.serif}</span>
            </div>
          </div>
        `;
      case 'serif-card':
        return `
          <div class="poster poster--serif-card" style="background:${spec.bg}">
            <div class="sc-label">${spec.label}</div>
            <div class="sc-title">${spec.serif}</div>
          </div>
        `;
      case 'big-number':
        return `
          <div class="poster poster--big-number" style="background:${spec.bg}">
            <div class="bn-num">${spec.num}</div>
            <div class="bn-label">${spec.label}</div>
          </div>
        `;
      case 'ticket':
        return `
          <div class="poster poster--ticket">
            <div class="tk-inner">
              <div class="tk-top"><span>${spec.code}</span><span>↗</span></div>
              <div class="tk-title">${spec.title}</div>
            </div>
          </div>
        `;
      case 'skill-tags':
        return `
          <div class="poster poster--skill-tags">
            <div class="st-wrap">
              ${spec.tags.map((t) => `<span class="st-tag">${t}</span>`).join('')}
            </div>
          </div>
        `;
      default:
        return '';
    }
  }

  // Build 22-row 3D ring
  const rowElements = [];
  const tileMetaMap = new WeakMap();

  ROW_SPECS.forEach((specs, rowIndex) => {
    const rowEl = document.createElement('div');
    rowEl.className = 'ribbon-row';
    rowEl.setAttribute('role', 'listitem');
    const rowAngle = -rowIndex * STEP_DEG;
    rowEl.style.transform = `rotateX(${rowAngle}deg) translateZ(${RADIUS.toFixed(2)}px)`;

    const isWide = specs.length === 1;
    specs.forEach((spec) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `tile ${isWide ? 'tile--wide' : 'tile--half'}`;
      btn.innerHTML = renderPosterHtml(spec);

      const item = spec.item;
      const isProject = Boolean(item.num);
      const meta = isProject
        ? {
            kind: 'project',
            num: item.num,
            kicker: `PROJECT ${item.num}`,
            title: item.title,
            desc: item.desc,
            url: item.url,
            cta: 'Click to open the build ↗',
            posterHtml: renderPosterHtml(spec),
            rowIndex,
          }
        : {
            kind: item.kind,
            kicker: item.kicker,
            title: item.title,
            desc: item.desc,
            url: item.url || null,
            cta: item.cta,
            posterHtml: renderPosterHtml(spec),
            rowIndex,
          };

      btn.setAttribute('aria-label', `${meta.kicker}: ${meta.title}. ${meta.desc}`);
      tileMetaMap.set(btn, meta);

      btn.addEventListener('focus', () => {
        focusedTile = btn;
        rotateRowToFront(rowIndex);
      });

      btn.addEventListener('blur', () => {
        if (focusedTile === btn) focusedTile = null;
      });

      btn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openTileDialog(btn, meta);
        }
      });

      rowEl.appendChild(btn);
    });

    ribbonRing.appendChild(rowEl);
    rowElements.push({ el: rowEl, rowIndex, specs });
  });

  // =========================================================
  // RESPONSIVE SCALE & TILT
  // =========================================================
  let currentScale = 1;
  let isPhone = false;

  function updateLayout() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    isPhone = vw <= 768;

    const rotZ = isPhone ? -6 : -10;
    const rotY = isPhone ? 20 : 32;

    const maxH = isPhone ? vh * 0.5 : vh * 0.74;
    const maxW = isPhone ? vw * 0.92 : vw < 1100 ? vw * 0.5 : vw * 0.4;

    // Projected bounding dimensions of tilted ring
    const diameter = 2 * RADIUS + ROW_H;
    const radZ = (Math.abs(rotZ) * Math.PI) / 180;
    const radY = (Math.abs(rotY) * Math.PI) / 180;

    const naturalH = diameter * Math.cos(radZ) + ROW_W * Math.sin(radZ);
    const naturalW =
      diameter * Math.sin(radZ) +
      ROW_W * Math.cos(radY) * Math.cos(radZ) +
      diameter * Math.sin(radY) * 0.12;

    currentScale = Math.min(maxH / naturalH, maxW / naturalW);
    ribbonTilt.style.transform = `scale(${currentScale.toFixed(4)}) rotateZ(${rotZ}deg) rotateY(${rotY}deg)`;

    const shadowW = naturalW * currentScale * 0.9;
    const shadowY = (naturalH * currentScale) * 0.5 + (isPhone ? 26 : 36);
    floorShadow.style.width = `${Math.round(shadowW)}px`;
    floorShadow.style.transform = `translate(-50%, ${Math.round(shadowY)}px)`;

    footerHint.textContent = isPhone
      ? 'SWIPE to spin · TAP a tile'
      : 'DRAG to spin · HOVER to peek · CLICK to open';
  }

  updateLayout();
  window.addEventListener('resize', updateLayout);

  // =========================================================
  // ANIMATION, DRAG, HOVER & SHADING
  // =========================================================
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const CALM_SPEED = reducedMotion ? 0 : 7; // deg/s
  let currentAngle = 0;
  let velocity = reducedMotion ? 0 : 160; // initial entrance spin
  let isDragging = false;
  let dragStartY = 0;
  let dragLastY = 0;
  let dragMoved = 0;
  let lastDragTime = 0;

  let pointerX = -9999;
  let pointerY = -9999;
  let pointerInside = false;
  let hoveredTile = null;
  let focusedTile = null;
  let targetAngle = null;
  let lastPassingId = null;

  function isAnyDialogOpen() {
    return tileDialog.open || workDialog.open || aboutDialog.open;
  }

  function rotateRowToFront(rowIndex) {
    const desired = rowIndex * STEP_DEG;
    const diff = ((((desired - currentAngle) % 360) + 540) % 360) - 180;
    targetAngle = currentAngle + diff;
  }

  // Pointer drag anywhere on stage
  stage.addEventListener('pointerdown', (e) => {
    if (isAnyDialogOpen()) return;
    if (e.target.closest('.frame-top, .frame-passing, dialog')) return;

    isDragging = true;
    targetAngle = null;
    dragStartY = e.clientY;
    dragLastY = e.clientY;
    dragMoved = 0;
    lastDragTime = performance.now();
    stage.classList.add('is-dragging');
  });

  window.addEventListener('pointermove', (e) => {
    pointerX = e.clientX;
    pointerY = e.clientY;
    pointerInside = e.pointerType === 'mouse';

    if (!isDragging) return;
    const dy = e.clientY - dragLastY;
    dragMoved += Math.abs(dy);
    dragLastY = e.clientY;

    const now = performance.now();
    const dt = Math.max(0.004, (now - lastDragTime) / 1000);
    lastDragTime = now;

    // Drag down -> ribbon turns down (positive rotateX)
    const degDelta = dy * 0.28;
    currentAngle += degDelta;
    velocity = degDelta / dt;
  });

  window.addEventListener('pointerup', (e) => {
    if (!isDragging) return;
    const wasClick = dragMoved < 6;
    isDragging = false;
    stage.classList.remove('is-dragging');

    if (wasClick) {
      const tile = findTileAtPoint(e.clientX, e.clientY);
      if (tile) {
        const meta = tileMetaMap.get(tile);
        if (meta) {
          if (e.pointerType === 'touch') {
            openTileDialog(tile, meta);
          } else {
            activateTile(tile, meta);
          }
        }
      }
    }
  });

  window.addEventListener('pointercancel', () => {
    isDragging = false;
    stage.classList.remove('is-dragging');
  });

  // Keyboard arrow navigation
  window.addEventListener('keydown', (e) => {
    if (isAnyDialogOpen()) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      targetAngle = (targetAngle ?? currentAngle) + STEP_DEG;
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      targetAngle = (targetAngle ?? currentAngle) - STEP_DEG;
    }
  });

  function findTileAtPoint(x, y) {
    if (x < 0 || y < 0) return null;
    const stack = document.elementsFromPoint(x, y);
    for (const el of stack) {
      if (el.closest && el.closest('.frame-top, .frame-passing, dialog')) {
        return null;
      }
      const tile = el.closest ? el.closest('.tile') : null;
      if (tile) return tile;
    }
    return null;
  }

  function updateHoverPopup(tile) {
    if (isPhone || !pointerInside || isDragging || isAnyDialogOpen() || !tile) {
      if (hoveredTile) {
        hoveredTile.classList.remove('is-hovered');
        hoveredTile = null;
      }
      hoverPopup.classList.remove('is-visible');
      hoverPopup.setAttribute('aria-hidden', 'true');
      return;
    }

    if (hoveredTile !== tile) {
      if (hoveredTile) hoveredTile.classList.remove('is-hovered');
      hoveredTile = tile;
      hoveredTile.classList.add('is-hovered');

      const meta = tileMetaMap.get(tile);
      if (meta) {
        popupPoster.innerHTML = meta.posterHtml;
        popupKicker.textContent = meta.kicker;
        popupTitle.textContent = meta.title;
        popupDesc.textContent = meta.desc;
        popupCta.textContent = meta.cta;
      }
    }

    const cardW = 300;
    const cardH = hoverPopup.offsetHeight || 260;
    const offset = 18;
    const pad = 14;

    let x = pointerX + offset;
    let y = pointerY + offset;
    if (x + cardW + pad > window.innerWidth) x = pointerX - cardW - offset;
    if (y + cardH + pad > window.innerHeight) y = pointerY - cardH - offset;
    x = Math.max(pad, x);
    y = Math.max(pad, y);

    hoverPopup.style.transform = `translate3d(${Math.round(x)}px, ${Math.round(y)}px, 0) scale(1)`;
    hoverPopup.classList.add('is-visible');
    hoverPopup.setAttribute('aria-hidden', 'false');
  }

  function updateShadingAndPassing() {
    let bestProject = null;
    let bestFacing = -2;

    for (const row of rowElements) {
      const worldDeg = currentAngle + -row.rowIndex * STEP_DEG;
      const rad = (worldDeg * Math.PI) / 180;
      const facing = Math.cos(rad); // 1 = front, 0 = edge, -1 = back

      let shade = 0.74;
      if (facing >= 0.35) {
        shade = 1;
      } else if (facing >= -0.2) {
        const t = (facing + 0.2) / 0.55;
        shade = 0.8 + t * 0.2;
      } else {
        const t = (facing + 1) / 0.8;
        shade = 0.74 + t * 0.06;
      }
      row.el.style.setProperty('--shade', shade.toFixed(3));

      if (facing > bestFacing) {
        for (const s of row.specs) {
          if (s.item.num) {
            bestFacing = facing;
            bestProject = s.item;
            break;
          }
        }
      }
    }

    if (bestProject && bestProject.id !== lastPassingId) {
      lastPassingId = bestProject.id;
      passingMeta.classList.add('is-swapping');
      window.setTimeout(() => {
        passingNum.textContent = bestProject.num;
        passingTitleText.textContent = bestProject.title;
        passingTitle.href = bestProject.url;
        if (bestProject.url.startsWith('http')) {
          passingTitle.target = '_blank';
          passingTitle.rel = 'noopener';
        } else {
          passingTitle.removeAttribute('target');
          passingTitle.removeAttribute('rel');
        }
        passingDesc.textContent = bestProject.desc;
        passingMeta.classList.remove('is-swapping');
      }, 110);
    }
  }

  // Main animation loop
  let prevTime = performance.now();
  function tick(now) {
    const dt = Math.min(0.05, (now - prevTime) / 1000);
    prevTime = now;

    const dialogOpen = isAnyDialogOpen();
    const hitTile = pointerInside && !isDragging && !dialogOpen ? findTileAtPoint(pointerX, pointerY) : null;
    updateHoverPopup(hitTile);

    if (!isDragging && !dialogOpen) {
      if (targetAngle !== null) {
        const diff = targetAngle - currentAngle;
        if (Math.abs(diff) < 0.08) {
          currentAngle = targetAngle;
          targetAngle = null;
        } else {
          currentAngle += diff * Math.min(1, dt * 8);
        }
      } else if (!focusedTile) {
        const targetSpeed = hitTile ? (reducedMotion ? 0 : 0.6) : CALM_SPEED;
        const easeRate = hitTile ? 10 : 1.9;
        velocity += (targetSpeed - velocity) * Math.min(1, dt * easeRate);
        currentAngle += velocity * dt;
      }
    }

    ribbonRing.style.transform = `rotateX(${currentAngle.toFixed(3)}deg)`;
    updateShadingAndPassing();
    requestAnimationFrame(tick);
  }

  // =========================================================
  // CLICKS & NATIVE DIALOGS
  // =========================================================
  let lastOpener = null;

  function openModal(dialog, opener) {
    lastOpener = opener || document.activeElement;
    dialog.showModal();
  }

  function closeModal(dialog) {
    dialog.close();
    if (lastOpener && typeof lastOpener.focus === 'function') {
      lastOpener.focus();
    }
    lastOpener = null;
  }

  function activateTile(tile, meta) {
    if (meta.kind === 'project' && meta.url) {
      if (meta.url.startsWith('http')) {
        window.open(meta.url, '_blank', 'noopener');
      } else {
        window.location.hash = meta.url.replace(/^#/, '');
      }
    } else if (meta.kind === 'contact') {
      window.location.href = `mailto:${EMAIL}`;
    } else {
      openModal(aboutDialog, tile);
    }
  }

  function openTileDialog(tile, meta) {
    tileDialogPoster.innerHTML = meta.posterHtml;
    tileDialogKicker.textContent = meta.kicker;
    tileDialogTitle.textContent = meta.title;
    tileDialogDesc.textContent = meta.desc;

    if (meta.kind === 'project') {
      tileDialogAction.textContent = 'Open the build ↗';
      tileDialogAction.href = meta.url;
      if (meta.url.startsWith('http')) {
        tileDialogAction.target = '_blank';
        tileDialogAction.rel = 'noopener';
      } else {
        tileDialogAction.removeAttribute('target');
        tileDialogAction.removeAttribute('rel');
      }
      tileDialogAction.onclick = () => closeModal(tileDialog);
    } else if (meta.kind === 'contact') {
      tileDialogAction.textContent = 'Email Aditi ↗';
      tileDialogAction.href = `mailto:${EMAIL}`;
      tileDialogAction.onclick = null;
    } else {
      tileDialogAction.textContent = 'Read full About ↗';
      tileDialogAction.href = '#about';
      tileDialogAction.onclick = (e) => {
        e.preventDefault();
        tileDialog.close();
        openModal(aboutDialog, tile);
      };
    }

    openModal(tileDialog, tile);
  }

  openWorkBtn.addEventListener('click', () => openModal(workDialog, openWorkBtn));
  openAboutBtn.addEventListener('click', () => openModal(aboutDialog, openAboutBtn));

  [tileDialog, workDialog, aboutDialog].forEach((dlg) => {
    dlg.querySelectorAll('[data-close-dialog]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(dlg));
    });

    dlg.addEventListener('click', (e) => {
      if (e.target === dlg) closeModal(dlg);
    });

    dlg.addEventListener('cancel', (e) => {
      e.preventDefault();
      closeModal(dlg);
    });
  });

  // Entrance trigger
  requestAnimationFrame(() => {
    ribbonViewport.classList.add('is-ready');
    document.body.classList.add('is-loaded');
    requestAnimationFrame(tick);
  });
})();
