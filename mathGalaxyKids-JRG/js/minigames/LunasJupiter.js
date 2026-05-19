function _ljOptions(correct) {
  const opts = new Set([correct]);
  while (opts.size < 4) {
    const v = Math.floor(Math.random() * 10) + 1;
    if (v !== correct) opts.add(v);
  }
  return [...opts].sort(() => Math.random() - 0.5);
}

function _ljBoardHTML(board) {
  if (!board.length) return '<p class="board-empty">Sin registros aún 🌌</p>';
  return board.map((e, i) => `
    <div class="board-row">
      <span class="board-pos">${i + 1}</span>
      <span class="board-alias">${e.alias}</span>
      <span class="board-score">⭐ ${e.score}</span>
    </div>`).join('');
}

class LunasJupiter extends MiniGame {

  init(container) {
    super.init(container);
    this._root = document.createElement('div');
    this._root.id = 'screen-lunas';
    this._root.className = 'screen';
    container.appendChild(this._root);
    GameManager.showScreen('lunas');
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
    Math.random() > 0.5 ? this._buildComparison() : this._buildCount();
  }

  _buildCount() {
    const count   = Math.floor(Math.random() * 10) + 1;
    const correct = count;
    const opts    = _ljOptions(correct);

    this._root.innerHTML = `
      <div class="lunas-game">
        <div class="game-header">
          <span class="game-progress">Pregunta ${this._qIndex} / 10</span>
          <span class="game-score-badge">⭐ <span id="lj-score">${ScoreManager.getScore()}</span></span>
        </div>
        <div id="lj-moon" class="lj-moon">${'🌕'.repeat(count)}</div>
        <p class="question-text"><strong>¿Cuántas lunas orbitan este planeta?</strong></p>
        <div id="lj-feedback" class="lj-feedback"></div>
        <div class="answer-grid">
          ${opts.map(v =>
            `<button class="btn-galaxy answer-btn" data-val="${v}">${v}</button>`
          ).join('')}
        </div>
      </div>`;

    this._root.querySelectorAll('.answer-btn').forEach(btn => {
      btn.addEventListener('click', () => this._onAnswer(+btn.dataset.val, correct));
    });
  }

  _buildComparison() {
    let a, b;
    do {
      a = Math.floor(Math.random() * 9) + 1;
      b = Math.floor(Math.random() * 9) + 1;
    } while (a === b);

    const askMore  = Math.random() > 0.5;
    const correct  = askMore ? (a > b ? 'A' : 'B') : (a < b ? 'A' : 'B');
    const question = askMore
      ? '¿Cuál planeta tiene <strong>más</strong> lunas?'
      : '¿Cuál planeta tiene <strong>menos</strong> lunas?';

    this._root.innerHTML = `
      <div class="lunas-game">
        <div class="game-header">
          <span class="game-progress">Pregunta ${this._qIndex} / 10</span>
          <span class="game-score-badge">⭐ <span id="lj-score">${ScoreManager.getScore()}</span></span>
        </div>
        <div id="lj-moon" class="lj-moon lj-compare">
          <div class="lj-planet">
            <span class="lj-label">Planeta A</span>
            <span class="moon-group">${'🌕'.repeat(a)}</span>
          </div>
          <div class="lj-vs">vs</div>
          <div class="lj-planet">
            <span class="lj-label">Planeta B</span>
            <span class="moon-group">${'🌕'.repeat(b)}</span>
          </div>
        </div>
        <p class="question-text">${question}</p>
        <div id="lj-feedback" class="lj-feedback"></div>
        <div class="answer-grid answer-grid-2">
          <button class="btn-galaxy answer-btn" data-val="A">Planeta A</button>
          <button class="btn-galaxy answer-btn" data-val="B">Planeta B</button>
        </div>
      </div>`;

    this._root.querySelectorAll('.answer-btn').forEach(btn => {
      btn.addEventListener('click', () => this._onAnswer(btn.dataset.val, correct));
    });
  }

  _onAnswer(selected, correct) {
    const isCorrect  = selected === correct;
    const gridEl     = this._root.querySelector('.answer-grid');
    const moonEl     = this._root.querySelector('#lj-moon');
    const feedbackEl = this._root.querySelector('#lj-feedback');
    const scoreEl    = this._root.querySelector('#lj-score');

    gridEl.querySelectorAll('button').forEach(b => b.disabled = true);

    if (isCorrect) {
      const r = ScoreManager.addCorrect();
      scoreEl.textContent = r.score;
      feedbackEl.textContent = r.bonusLabel || '¡Correcto! 🌕';
      feedbackEl.className = 'lj-feedback lj-ok';
      gridEl.querySelector(`[data-val="${selected}"]`).classList.add('answer-correct');
      moonEl.classList.add('moon-orbit');
      for (let i = 0; i < 6; i++) {
        const sp = document.createElement('span');
        sp.className = 'moon-particle';
        sp.textContent = '🌕';
        sp.style.setProperty('--angle', `${i * 60}deg`);
        sp.style.setProperty('--del', `${(i * 0.06).toFixed(2)}s`);
        moonEl.appendChild(sp);
        setTimeout(() => sp.remove(), 950);
      }
    } else {
      ScoreManager.addIncorrect();
      feedbackEl.textContent = '¡Las lunas siguen orbitando! 🌕';
      feedbackEl.className = 'lj-feedback lj-ko';
      gridEl.querySelector(`[data-val="${selected}"]`).classList.add('answer-wrong');
      gridEl.querySelector(`[data-val="${correct}"]`).classList.add('answer-correct');
      moonEl.classList.add('moon-fall');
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
          <label class="alias-label" for="lj-alias">Nombre de astronauta</label>
          <input id="lj-alias" class="alias-input" type="text"
            placeholder="ASTRONAUTA" maxlength="12" autocomplete="off" spellcheck="false">
          <button id="lj-save" class="btn-galaxy">Guardar en Hall of Fame</button>
        </div>
        <div id="lj-board" class="leaderboard">
          <div class="board-title">Hall of Fame Galáctico</div>
          ${_ljBoardHTML(ScoreManager.loadLeaderboard())}
        </div>
        <button id="lj-return" class="btn-galaxy btn-return">🚀 Nueva misión</button>
      </div>`;

    const input = this._root.querySelector('#lj-alias');
    input.addEventListener('input', () => {
      input.value = input.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
    });

    this._root.querySelector('#lj-save').addEventListener('click', () => {
      const alias = input.value.trim();
      if (alias.length < 2) { input.focus(); input.style.borderColor = '#ff4444'; return; }
      const board = ScoreManager.saveToLeaderboard(alias);
      this._root.querySelector('#lj-board').innerHTML =
        `<div class="board-title">Hall of Fame Galáctico</div>${_ljBoardHTML(board)}`;
      this._root.querySelector('#lj-save').disabled = true;
      input.disabled = true;
    });

    this._root.querySelector('#lj-return').addEventListener('click', () => {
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
