const VIEW_ACTIVE = 'bg-primary-container text-on-primary font-bold shadow-sm';
const VIEW_IDLE = 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high';

/** Botones de vista (Anverso/Perspectiva/Reverso). */
export function createViewControls({ scene }) {
  const viewButtons = [...document.querySelectorAll('[data-view]')];
  let activeView = 'angle';

  function paint() {
    for (const btn of viewButtons) {
      const active = btn.dataset.view === activeView;
      VIEW_ACTIVE.split(' ').forEach((c) => btn.classList.toggle(c, active));
      VIEW_IDLE.split(' ').forEach((c) => btn.classList.toggle(c, !active));
      btn.setAttribute('aria-pressed', String(active));
    }
  }

  function setView(view) {
    activeView = view;
    scene.setView(view);
    paint();
  }

  for (const btn of viewButtons) btn.addEventListener('click', () => setView(btn.dataset.view));

  paint();

  return { setView };
}
