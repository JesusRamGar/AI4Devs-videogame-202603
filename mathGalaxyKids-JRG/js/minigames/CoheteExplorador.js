const _CE_PLANETS = [
  ['Marte',    '🔴'],
  ['Venus',    '🟡'],
  ['La Luna',  '🌕'],
  ['Júpiter',  '🟠'],
  ['Saturno',  '🪐'],
  ['Neptuno',  '🔵'],
];

function _cePickPlanets() {
  const i = Math.floor(Math.random() * _CE_PLANETS.length);
  let j;
  do { j = Math.floor(Math.random() * _CE_PLANETS.length); } while (j === i);
  return [_CE_PLANETS[i], _CE_PLANETS[j]];
}

function _ceOptions(correct) {
  const opts = new Set([correct]);
  while (opts.size < 4) opts.add(Math.floor(Math.random() * 10) + 1);
  return [...opts].sort(() => Math.random() - 0.5);
}

function _ceBoardHTML(board) {
  if (!board.length) return '<p class="board-empty">Sin registros aún 🌌</p>';
  return board.map((e, i) => `
    <div class="board-row">
      <span class="board-pos">${i + 1}</span>
      <span class="board-alias">${e.alias}</span>
      <span class="board-score">⭐ ${e.score}</span>
    </div>`).join('');
}

class CoheteExplorador extends MiniGame {

  init(container) {
    super.init(container);
    this._root = document.createElement('div');
    this._root.id = 'screen-cohete';
    this._root.className = 'screen';
    container.appendChild(this._root);
    GameManager.showScreen('cohete');
  }

  start() {
    ScoreManager.reset();
    this._qIndex    = 0;
    this._destroyed = false;
    this._showQuestion();
  }

  _showQuestion() {
    if (this._qIndex >= 10) { this._showResults(); return; }
    this._qIndex++;

    const a      = Math.floor(Math.random() * 9) + 1;
    const b      = Math.floor(Math.random() * Math.min(9, 10 - a)) + 1;
    const correct = a + b;
    const [[p1, e1], [p2, e2]] = _cePickPlanets();

    this._root.innerHTML = `
      <div class="cohete-game">
        <div class="game-header">
          <span class="game-progress">Pregunta ${this._qIndex} / 10</span>
          <span class="game-score-badge">⭐ <span id="ce-score">${ScoreManager.getScore()}</span></span>
        </div>
        <div id="ce-rocket" class="ce-rocket">🚀</div>
        <p class="question-text">
          El cohete recogió <span class="star-group">${'⭐'.repeat(a)}</span><br>
          en ${p1} ${e1} y <span class="star-group">${'⭐'.repeat(b)}</span><br>
          en ${p2} ${e2}.<br>
          <strong>¿Cuántas ⭐ lleva?</strong>
        </p>
        <div id="ce-feedback" class="ce-feedback"></div>
        <div class="answer-grid">
          ${_ceOptions(correct).map(v =>
            `<button class="btn-galaxy answer-btn" data-val="${v}">${v}</button>`
          ).join('')}
        </div>
      </div>`;

    this._root.querySelectorAll('.answer-btn').forEach(btn => {
      btn.addEventListener('click', () => this._onAnswer(+btn.dataset.val, correct));
    });
  }

  _onAnswer(selected, correct) {
    const gridEl     = this._root.querySelector('.answer-grid');
    const rocketEl   = this._root.querySelector('#ce-rocket');
    const feedbackEl = this._root.querySelector('#ce-feedback');
    const scoreEl    = this._root.querySelector('#ce-score');

    gridEl.querySelectorAll('button').forEach(b => b.disabled = true);

    if (selected === correct) {
      const r = ScoreManager.addCorrect();
      scoreEl.textContent = r.score;
      feedbackEl.textContent = r.bonusLabel || '¡Correcto! ⭐';
      feedbackEl.className = 'ce-feedback ce-ok';
      gridEl.querySelector(`[data-val="${selected}"]`).classList.add('answer-correct');
      rocketEl.classList.add('rocket-launch');
      for (let i = 0; i < 8; i++) {
        const sp = document.createElement('span');
        sp.className = 'star-particle';
        sp.textContent = '⭐';
        sp.style.setProperty('--angle', `${i * 45}deg`);
        sp.style.setProperty('--del', `${(i * 0.05).toFixed(2)}s`);
        rocketEl.appendChild(sp);
        setTimeout(() => sp.remove(), 950);
      }
    } else {
      ScoreManager.addIncorrect();
      feedbackEl.textContent = '¡Casi! El cohete sigue volando 🚀';
      feedbackEl.className = 'ce-feedback ce-ko';
      gridEl.querySelector(`[data-val="${selected}"]`).classList.add('answer-wrong');
      gridEl.querySelector(`[data-val="${correct}"]`).classList.add('answer-correct');
      rocketEl.classList.add('rocket-wobble');
    }

    setTimeout(() => {
      if (!this._destroyed) this._showQuestion();
    }, 1300);
  }

  _showResults() {
    const score = ScoreManager.getScore();
    const rank  = ScoreManager.getRank(score);

    this._root.innerHTML = `
      <div class="results-screen">
        <div class="results-icon">${rank.icon}</div>
        <h2 class="results-title">¡Misión completada!</h2>
        <div class="results-score">⭐ ${score}</div>
        <div class="results-score-label">Estrellas recogidas</div>
        <div class="results-rank">${rank.label}</div>
        <div class="results-alias-form">
          <label class="alias-label" for="ce-alias">Nombre de astronauta</label>
          <input id="ce-alias" class="alias-input" type="text"
            placeholder="ASTRONAUTA" maxlength="12" autocomplete="off" spellcheck="false">
          <button id="ce-save" class="btn-galaxy">Guardar en Hall of Fame</button>
        </div>
        <div id="ce-board" class="leaderboard">
          <div class="board-title">Hall of Fame Galáctico</div>
          ${_ceBoardHTML(ScoreManager.loadLeaderboard())}
        </div>
        <button id="ce-return" class="btn-galaxy btn-return">🚀 Nueva misión</button>
      </div>`;

    const input = this._root.querySelector('#ce-alias');
    input.addEventListener('input', () => {
      input.value = input.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
    });

    this._root.querySelector('#ce-save').addEventListener('click', () => {
      const alias = input.value.trim();
      if (alias.length < 2) { input.focus(); input.style.borderColor = '#ff4444'; return; }
      const board = ScoreManager.saveToLeaderboard(alias);
      this._root.querySelector('#ce-board').innerHTML =
        `<div class="board-title">Hall of Fame Galáctico</div>${_ceBoardHTML(board)}`;
      this._root.querySelector('#ce-save').disabled = true;
      input.disabled = true;
    });

    this._root.querySelector('#ce-return').addEventListener('click', () => {
      GameManager.endMission();
    });
  }

  destroy() {
    this._destroyed = true;
    if (this._root) {
      this._root.remove();
      this._root = null;
    }
  }
}
