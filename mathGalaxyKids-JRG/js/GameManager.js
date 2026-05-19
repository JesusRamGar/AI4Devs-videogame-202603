/**
 * GameManager — núcleo del motor de MathGalaxyKids.
 *
 * Responsabilidades:
 *   · Registro de misiones (plugin system)
 *   · Ciclo de vida de cada misión: init → start → update → destroy
 *   · Gestión de pantallas (show/hide .screen)
 *   · Loop de animación (requestAnimationFrame) para misiones que usen update()
 *
 * Añadir una misión nueva = crear el archivo + llamar registerMiniGame.
 * No es necesario tocar este archivo.
 */
const GameManager = (() => {

  // ── Estado interno ───────────────────────────────────────────

  /** @type {Object.<string, typeof MiniGame>} */
  const _registry = {};

  /** @type {MiniGame|null} */
  let _activeGame = null;

  /** @type {HTMLElement|null} */
  let _container = null;

  let _rafId       = null;
  let _lastTime    = 0;
  let _initialized = false;

  // ── Inicialización ───────────────────────────────────────────

  /**
   * Conecta el motor al DOM. Llamar una vez en main.js.
   * @param {HTMLElement} containerEl  Div que contiene todas las pantallas
   */
  function init(containerEl) {
    if (_initialized) {
      console.warn('[Galaxy] GameManager already initialized.');
      return;
    }
    _container = containerEl;
    _initialized = true;
    console.log('[Galaxy] GameManager online.');
  }

  // ── Plugin system ────────────────────────────────────────────

  /**
   * Registra una misión en el hangar galáctico.
   *
   * Uso:
   *   GameManager.registerMiniGame('cohete', CoheteExplorador);
   *
   * @param {string}         id            Identificador único de la misión
   * @param {typeof MiniGame} MiniGameClass Clase que extiende MiniGame
   */
  function registerMiniGame(id, MiniGameClass) {
    if (typeof id !== 'string' || !id) {
      console.error('[Galaxy] registerMiniGame: id must be a non-empty string.');
      return;
    }
    if (typeof MiniGameClass !== 'function') {
      console.error(`[Galaxy] registerMiniGame(${id}): class required.`);
      return;
    }
    if (_registry[id]) {
      console.warn(`[Galaxy] Overwriting mission: ${id}`);
    }
    _registry[id] = MiniGameClass;
    console.log(`[Galaxy] Mission docked: ${id}`);
  }

  // ── Ciclo de vida ────────────────────────────────────────────

  /**
   * Lanza una misión registrada.
   * Destruye la misión activa antes de iniciar la nueva.
   *
   * @param {string} id  Id registrado con registerMiniGame()
   */
  function launchMiniGame(id) {
    if (!_registry[id]) {
      console.error(`[Galaxy] Unknown mission: ${id}`);
      return;
    }
    _destroyActive();

    _activeGame = new _registry[id]();
    _activeGame.init(_container);
    _activeGame.start();

    _startLoop();
    console.log(`[Galaxy] Mission launched: ${id}`);
  }

  function _destroyActive() {
    _stopLoop();
    if (_activeGame) {
      _activeGame.destroy();
      _activeGame = null;
      console.log('[Galaxy] Mission destroyed.');
    }
  }

  // ── RAF loop (solo activo cuando hay misión en curso) ────────

  function _startLoop() {
    _lastTime = performance.now();
    _rafId = requestAnimationFrame(_tick);
  }

  function _stopLoop() {
    if (_rafId !== null) {
      cancelAnimationFrame(_rafId);
      _rafId = null;
    }
  }

  function _tick(timestamp) {
    if (!_activeGame) return;

    const delta = timestamp - _lastTime;
    _lastTime = timestamp;

    _activeGame.update(delta);
    _rafId = requestAnimationFrame(_tick);
  }

  // ── Gestión de pantallas ─────────────────────────────────────

  /**
   * Muestra una pantalla y oculta el resto.
   * Las pantallas son elementos con clase .screen e id screen-<name>.
   *
   * @param {string} screenId  p.ej. 'hangar', 'game', 'results'
   */
  function showScreen(screenId) {
    if (!_container) return;
    _container.querySelectorAll('.screen').forEach(el => {
      el.classList.toggle('active', el.id === `screen-${screenId}`);
    });
  }

  // ── Fin de misión ────────────────────────────────────────────

  /**
   * Termina la misión activa y vuelve al hangar.
   * Llama a destroy(), detiene el loop RAF y muestra screen-hangar.
   */
  function endMission() {
    _destroyActive();
    showScreen('hangar');
  }

  // ── Consultas ────────────────────────────────────────────────

  /** @returns {string[]} IDs de todas las misiones registradas */
  function getRegistered() {
    return Object.keys(_registry);
  }

  /** @returns {boolean} */
  function isGameActive() {
    return _activeGame !== null;
  }

  // ── API pública ──────────────────────────────────────────────

  return {
    init,
    registerMiniGame,
    launchMiniGame,
    endMission,
    showScreen,
    getRegistered,
    isGameActive,
  };
})();
