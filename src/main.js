import './styles.css';
import { PARTS, PARTS_BY_ID } from './data/parts.js';
import { setState, subscribe } from './state.js';
import { createScene } from './three/scene.js';
import { createInspector } from './ui/inspector.js';
import { createPartsBar } from './ui/partsBar.js';
import { createViewControls } from './ui/viewControls.js';
import { createExampleDialog } from './ui/exampleDialog.js';

async function waitForFonts() {
  // Las texturas se dibujan en canvas: necesitamos la fuente mono cargada antes
  try {
    await Promise.race([
      document.fonts.load('500 40px "JetBrains Mono"'),
      new Promise((resolve) => setTimeout(resolve, 1500)),
    ]);
  } catch {
    /* si falla, se usa la fuente de respaldo */
  }
}

/** Crea la escena 3D o, si el navegador no puede usar WebGL, muestra un aviso y devuelve null. */
function tryCreateScene(options) {
  try {
    return createScene(options);
  } catch (error) {
    console.error('No se pudo iniciar la escena 3D:', error);
    options.host.innerHTML = `
      <p role="status" class="absolute inset-x-6 top-1/2 -translate-y-1/2 mx-auto max-w-sm text-center text-sm leading-relaxed text-on-surface-variant">
        Tu navegador no puede mostrar la tarjeta en 3D. Puedes consultar todas las partes en la barra de elementos y en el glosario.
      </p>`;
    document.getElementById('view-controls').hidden = true;
    document.getElementById('drag-hint').hidden = true;
    return null;
  }
}

async function init() {
  await waitForFonts();

  const select = (id) => setState({ selectedId: id });

  const inspectorEl = document.getElementById('inspector');
  const floatingInspector = window.matchMedia('(min-width: 1024px)');
  const inspector = createInspector(inspectorEl, {
    onClose: () => select(null),
  });
  const partsBar = createPartsBar(document.getElementById('parts-bar'), PARTS, { onSelect: select });

  const scene = tryCreateScene({
    host: document.getElementById('canvas-host'),
    pinsLayer: document.getElementById('pins'),
    onSelect: select,
    // Hueco que ocupa el inspector cuando flota sobre el escenario (≥ lg)
    getRightInset: () => (floatingInspector.matches ? inspectorEl.offsetWidth + 40 : 0),
  });
  scene?.observe(inspectorEl);
  const viewControls = scene && createViewControls({ scene });

  subscribe((state) => {
    const part = state.selectedId ? PARTS_BY_ID[state.selectedId] : null;
    inspector.show(part);
    partsBar.setSelected(state.selectedId);
    if (scene) {
      scene.showSelection(part);
      // Si la parte está en la otra cara, girar la tarjeta hacia ella
      if (part && part.side !== scene.facing()) viewControls.setView(part.side);
    }
    // Enlace directo a la parte seleccionada (#can, #mrz…)
    history.replaceState(null, '', part ? `#${part.id}` : location.pathname + location.search);
  });

  inspector.show(null);
  createExampleDialog({
    trigger: document.getElementById('btn-open-example'),
    dialog: document.getElementById('example-dialog'),
  });
  const fromHash = location.hash.slice(1);
  if (PARTS_BY_ID[fromHash]) select(fromHash);

  /** Selecciona una parte y vuelve al escenario. */
  const reveal = (id) => {
    if (!PARTS_BY_ID[id]) return;
    select(id);
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById('stage').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  };

  // Cambios manuales de la URL (#can, #mrz…)
  window.addEventListener('hashchange', () => reveal(location.hash.slice(1)));

  // Enlaces del glosario y la FAQ. No basta con `hashchange`: si la parte ya está
  // seleccionada, el hash no cambia y el enlace no haría nada.
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[data-part]');
    if (!link || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    reveal(link.dataset.part);
  });
}

init();
