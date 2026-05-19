/**
 * ScoreManager — puntuación, racha y Hall of Fame galáctico.
 *
 * Tabla de puntos (del GDD):
 *   Respuesta correcta          → +10 ⭐
 *   Racha ×3 "órbita perfecta"  → +5 ⭐ extra
 *   Racha ×5 "velocidad de escape" → +10 ⭐ extra
 *   Respuesta incorrecta        → 0 (sin penalización)
 *
 * Rangos finales:
 *   0–40   → Cadete espacial 🚀
 *   50–80  → Piloto galáctico 🌙
 *   90–100+ → Comandante del cosmos ⭐
 */
const ScoreManager = (() => {
  const STORAGE_KEY = 'mathgalaxy_leaderboard';
  const MAX_ENTRIES = 10;

  let _score = 0;
  let _streak = 0;

  // ── Puntuación en partida ────────────────────────────────────

  function reset() {
    _score = 0;
    _streak = 0;
  }

  /** Registra respuesta correcta. Devuelve { score, streak, bonusLabel }. */
  function addCorrect() {
    _score += 10;
    _streak++;

    let bonusLabel = null;

    if (_streak === 3) {
      _score += 5;
      bonusLabel = '¡Órbita perfecta! +5⭐';
    } else if (_streak === 5) {
      _score += 10;
      bonusLabel = '¡Velocidad de escape! +10⭐';
    }

    return { score: _score, streak: _streak, bonusLabel };
  }

  /** Registra respuesta incorrecta. Rompe racha. */
  function addIncorrect() {
    _streak = 0;
    return { score: _score, streak: _streak };
  }

  function getScore()  { return _score; }
  function getStreak() { return _streak; }

  // ── Rangos ───────────────────────────────────────────────────

  const RANKS = [
    { min: 90,  label: 'Comandante del cosmos', icon: '⭐' },
    { min: 50,  label: 'Piloto galáctico',       icon: '🌙' },
    { min: 0,   label: 'Cadete espacial',        icon: '🚀' },
  ];

  function getRank(score = _score) {
    return RANKS.find(r => score >= r.min) || RANKS[RANKS.length - 1];
  }

  // ── Leaderboard (localStorage) ───────────────────────────────

  /**
   * Guarda entrada en el Hall of Fame.
   * @param {string} alias  2–12 chars [A-Z0-9], se fuerza a mayúsculas
   * @returns {Array} board actualizado
   */
  function saveToLeaderboard(alias) {
    const entry = {
      alias: alias.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12),
      score: _score,
      date:  Date.now(),
    };

    let board = loadLeaderboard();
    board.push(entry);
    board.sort((a, b) => b.score - a.score || b.date - a.date);
    board = board.slice(0, MAX_ENTRIES);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(board));
    } catch (e) {
      console.warn('[Galaxy] Leaderboard write failed:', e);
    }

    return board;
  }

  function loadLeaderboard() {
    try {
      const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (!Array.isArray(data)) return [];
      return data.filter(e =>
        e !== null &&
        typeof e === 'object' &&
        typeof e.alias === 'string' && e.alias.length >= 1 &&
        typeof e.score === 'number' && isFinite(e.score) &&
        typeof e.date  === 'number' && isFinite(e.date)
      );
    } catch (e) {
      return [];
    }
  }

  // ── API pública ──────────────────────────────────────────────

  return {
    reset,
    addCorrect,
    addIncorrect,
    getScore,
    getStreak,
    getRank,
    saveToLeaderboard,
    loadLeaderboard,
  };
})();
