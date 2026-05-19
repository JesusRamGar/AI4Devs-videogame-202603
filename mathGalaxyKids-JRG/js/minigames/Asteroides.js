function _asOptions(correct) {
  const opts = new Set([correct]);
  while (opts.size < 4) opts.add(Math.floor(Math.random() * 11));
  return [...opts].sort(() => Math.random() - 0.5);
}

function _asBoardHTML(board) {
  if (!board.length) return '<p class="board-empty">Sin registros aún 🌌</p>';
  return board.map((e, i) => `
    <div class="board-row">
      <span class="board-pos">${i + 1}</span>
      <span class="board-alias">${e.alias}</span>
      <span class="board-score">⭐ ${e.score}</span>
    </div>`).join('');
}

class Asteroides extends MiniGame {

  init(container) {
    super.init(container);
    this._root = document.createElement('div');
    this._root.id = 'screen-asteroides';
    this._root.className = 'screen';
    container.appendChild(this._root);
    GameManager.showScreen('asteroides');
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

    const a       = Math.floor(Math.random() * 10) + 1;        // 1–10
    const b       = Math.floor(Math.random() * a) + 1;          // 1–a (resultado ≥ 0)
    const correct = a - b;

    this._root.innerHTML = `
      <div class="asteroides-game">
        <div class="game-header">
          <span class="game-progress">Pregunta ${this._qIndex} / 10</span>
          <span class="game-score-badge">⭐ <span id="as-score">${ScoreManager.getScore()}</span></span>
        </div>
        <div id="as-asteroid" class="as-asteroid">🪨</div>
        <p class="question-text">
          Había <span class="rock-group">${'🪨'.repeat(a)}</span><br>
          asteroides. El láser destruyó <span class="rock-group">${'🪨'.repeat(b)}</span>.<br>
          <strong>¿Cuántos quedan?</strong>
        </p>
        <div id="as-feedback" class="as-feedback"></div>
        <div class="answer-grid">
          ${_asOptions(correct).map(v =>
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
    const asteroidEl = this._root.querySelector('#as-asteroid');
    const feedbackEl = this._root.querySelector('#as-feedback');
    const scoreEl    = this._root.querySelector('#as-score');

    gridEl.querySelectorAll('button').forEach(b => b.disabled = true);

    if (selected === correct) {
      const r = ScoreManager.addCorrect();
      scoreEl.textContent = r.score;
      feedbackEl.textContent = r.bonusLabel || '¡Destruido! 💥';
      feedbackEl.className = 'as-feedback as-ok';
      gridEl.querySelector(`[data-val="${selected}"]`).classList.add('answer-correct');
      asteroidEl.classList.add('asteroid-explode');
      for (let i = 0; i < 6; i++) {
        const sp = document.createElement('span');
        sp.className = 'rock-particle';
        sp.textContent = '💥';
        sp.style.setProperty('--angle', `${i * 60}deg`);
        sp.style.setProperty('--del', `${(i * 0.06).toFixed(2)}s`);
        asteroidEl.appendChild(sp);
        setTimeout(() => sp.remove(), 950);
      }
    } else {
      ScoreManager.addIncorrect();
      feedbackEl.textContent = '¡Los asteroides rebotan! 🪨';
      feedbackEl.className = 'as-feedback as-ko';
      gridEl.querySelector(`[data-val="${selected}"]`).classList.add('answer-wrong');
      gridEl.querySelector(`[data-val="${correct}"]`).classList.add('answer-correct');
      asteroidEl.classList.add('asteroid-bounce');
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
          <label class="alias-label" for="as-alias">Nombre de astronauta</label>
          <input id="as-alias" class="alias-input" type="text"
            placeholder="ASTRONAUTA" maxlength="12" autocomplete="off" spellcheck="false">
          <button id="as-save" class="btn-galaxy">Guardar en Hall of Fame</button>
        </div>
        <div id="as-board" class="leaderboard">
          <div class="board-title">Hall of Fame Galáctico</div>
          ${_asBoardHTML(ScoreManager.loadLeaderboard())}
        </div>
        <button id="as-return" class="btn-galaxy btn-return">🚀 Nueva misión</button>
      </div>`;

    const input = this._root.querySelector('#as-alias');
    input.addEventListener('input', () => {
      input.value = input.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
    });

    this._root.querySelector('#as-save').addEventListener('click', () => {
      const alias = input.value.trim();
      if (alias.length < 2) { input.focus(); input.style.borderColor = '#ff4444'; return; }
      const board = ScoreManager.saveToLeaderboard(alias);
      this._root.querySelector('#as-board').innerHTML =
        `<div class="board-title">Hall of Fame Galáctico</div>${_asBoardHTML(board)}`;
      this._root.querySelector('#as-save').disabled = true;
      input.disabled = true;
    });

    this._root.querySelector('#as-return').addEventListener('click', () => {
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
