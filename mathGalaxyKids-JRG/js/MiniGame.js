/**
 * MiniGame — contrato base para todas las misiones del sistema solar.
 *
 * Cada misión (CoheteExplorador, Asteroides, LunasJupiter…) extiende esta clase
 * e implementa los métodos que necesite. GameManager llama al ciclo de vida
 * en orden: init → start → [update*] → destroy.
 */
class MiniGame {
  /**
   * @param {HTMLElement} container  Nodo del DOM donde la misión renderiza su UI
   */
  init(container) {
    this.container = container;
  }

  /** Lanza la lógica de la misión (preguntas, timers, eventos…) */
  start() {}

  /**
   * Tick del motor. Llamado en cada frame si la misión lo necesita.
   * @param {number} delta  Milisegundos desde el tick anterior
   */
  update(delta) {}

  /** Limpia DOM, event listeners y cualquier estado persistente. */
  destroy() {
    if (this.container) {
      this.container.innerHTML = '';
    }
  }
}
