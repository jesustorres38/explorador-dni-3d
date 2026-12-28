import { escapeHtml } from '../utils/html.js';

const SIDE_LABEL = { front: 'Anverso', back: 'Reverso' };

function emptyTemplate() {
  return `
    <div class="flex items-start gap-3">
      <div class="w-10 h-10 shrink-0 rounded-xl bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center">
        <span class="material-symbols-outlined text-[20px]" aria-hidden="true">touch_app</span>
      </div>
      <div>
        <div class="font-mono text-[11px] text-secondary font-bold tracking-wide uppercase">Inspector</div>
        <h2 class="text-base font-bold text-primary leading-tight">Selecciona una parte del DNI</h2>
        <p class="mt-2 text-sm text-on-surface-variant leading-relaxed">
          Pulsa un punto sobre la tarjeta, haz clic directamente en una zona o elige un elemento de la barra inferior.
        </p>
      </div>
    </div>`;
}

function partTemplate(part) {
  return `
    <div class="flex items-start justify-between gap-3 mb-3 border-b border-surface-container-high/60 pb-3">
      <div class="flex items-center gap-2.5">
        <div class="w-10 h-10 shrink-0 rounded-xl bg-primary-container text-secondary-fixed flex items-center justify-center shadow-sm">
          <span class="material-symbols-outlined text-[20px]" aria-hidden="true">${escapeHtml(part.icon)}</span>
        </div>
        <div>
          <div class="font-mono text-[11px] text-secondary font-bold tracking-wide uppercase">${escapeHtml(part.category)}</div>
          <h2 id="inspector-title" class="text-base font-bold text-primary leading-tight">${escapeHtml(part.name)}</h2>
        </div>
      </div>
      <div class="flex items-center gap-1 shrink-0">
        <span class="px-2 py-0.5 rounded-full font-mono text-[10px] font-semibold bg-secondary-fixed text-on-secondary-fixed">${SIDE_LABEL[part.side]}</span>
        <button type="button" data-action="close" class="p-1 rounded-lg text-on-surface-variant hover:bg-surface-container-high" aria-label="Cerrar">
          <span class="material-symbols-outlined text-[18px]" aria-hidden="true">close</span>
        </button>
      </div>
    </div>
    <dl class="space-y-3">
      <div>
        <dt class="font-mono text-[11px] font-bold text-primary uppercase mb-1">¿Qué es?</dt>
        <dd class="text-sm text-on-surface-variant leading-relaxed">${escapeHtml(part.what)}</dd>
      </div>
      <div class="bg-surface-container-low/70 p-3 rounded-xl border border-surface-container-high/50">
        <dt class="font-mono text-[11px] font-bold text-secondary uppercase mb-1 flex items-center gap-1">
          <span class="material-symbols-outlined text-[15px]" aria-hidden="true">lightbulb</span> ¿Para qué se usa?
        </dt>
        <dd class="text-sm text-on-surface leading-relaxed">${escapeHtml(part.usage)}</dd>
      </div>
    </dl>`;
}

/** Panel con la explicación de la parte seleccionada. */
export function createInspector(root, { onClose }) {
  root.addEventListener('click', (e) => {
    if (e.target.closest('[data-action="close"]')) onClose();
  });

  return {
    show(part) {
      root.innerHTML = part ? partTemplate(part) : emptyTemplate();
    },
  };
}
