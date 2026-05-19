/**
 * main.js — arranque de MathGalaxyKids.
 *
 * Orden de arranque:
 *   1. Generar campo de estrellas estático
 *   2. Inicializar GameManager con el contenedor del DOM
 *   3. Registrar minijuegos
 *   4. Pintar hangar
 */

const MISSION_META = {
  cohete:     { name: 'Cohete Explorador', icon: '🚀', desc: 'Sumas · operandos 1–9' },
  asteroides: { name: 'Asteroides',        icon: '🪨', desc: 'Restas · minuendo 1–10' },
  lunas:      { name: 'Lunas de Júpiter',  icon: '🌕', desc: 'Conteo · comparación 1–10' },
};

document.addEventListener('DOMContentLoaded', () => {

  _generateStarfield(160);

  GameManager.init(document.getElementById('game-container'));

  // ── Registrar misiones (descomentar al añadir cada archivo) ──
  GameManager.registerMiniGame('cohete',     CoheteExplorador);
  GameManager.registerMiniGame('asteroides', Asteroides);
  GameManager.registerMiniGame('lunas',      LunasJupiter);

  _renderHangar();

  console.log(
    '%c🚀 MathGalaxyKids v0.2',
    'color:#ffd700;font-weight:bold;font-size:14px'
  );
  console.log(
    `[Galaxy] Engine ready. Missions registered: ${GameManager.getRegistered().length}`
  );

});

// ── Generador de campo estelar ───────────────────────────────────────────────

/**
 * Crea estrellas estáticas con variedad de tamaño y opacidad.
 * Sin dependencias externas — solo DOM + CSS.
 * @param {number} count  Número de estrellas a generar
 */
function _generateStarfield(count) {
  const field    = document.getElementById('starfield');
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < count; i++) {
    const star = document.createElement('div');
    star.className = 'star';

    const size    = Math.random() * 2.2 + 0.6;
    const opacity = Math.random() * 0.55 + 0.2;
    const dur     = (Math.random() * 3 + 1.5).toFixed(1);
    const del     = (Math.random() * 6).toFixed(1);

    star.style.cssText = [
      `left:${(Math.random() * 100).toFixed(2)}vw`,
      `top:${(Math.random() * 100).toFixed(2)}vh`,
      `width:${size.toFixed(1)}px`,
      `height:${size.toFixed(1)}px`,
      `--o:${opacity.toFixed(2)}`,
      `--dur:${dur}s`,
      `--del:${del}s`,
    ].join(';');

    fragment.appendChild(star);
  }

  field.appendChild(fragment);
}

// ── Pantalla Hangar (placeholder v0.1) ───────────────────────────────────────

function _renderHangar() {
  const missions = GameManager.getRegistered();
  const countEl  = document.getElementById('mission-count');
  const listEl   = document.getElementById('mission-list');

  countEl.textContent = missions.length;

  if (!missions.length) {
    listEl.textContent = '— Sin misiones activas —';
    return;
  }

  listEl.innerHTML = missions.map(id => {
    const m = MISSION_META[id] || { name: id, icon: '🎮', desc: '' };
    return `
      <button class="mission-card" data-id="${id}">
        <div class="mission-card-icon">${m.icon}</div>
        <div class="mission-card-info">
          <div class="mission-card-name">${m.name}</div>
          <div class="mission-card-desc">${m.desc}</div>
        </div>
        <span class="mission-card-arrow">▶</span>
      </button>`;
  }).join('');

  listEl.querySelectorAll('.mission-card').forEach(btn => {
    btn.addEventListener('click', () => GameManager.launchMiniGame(btn.dataset.id));
  });
}
