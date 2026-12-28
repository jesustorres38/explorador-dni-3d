const BASE = 'shrink-0 px-2.5 py-1 rounded-full text-xs font-mono whitespace-nowrap transition-all';
const IDLE = 'text-primary hover:bg-surface-container-high';
const ACTIVE = 'bg-primary-container text-on-primary';

/** Barra «Elementos» con un botón por cada parte. */
export function createPartsBar(root, parts, { onSelect }) {
  const buttons = new Map();

  for (const part of parts) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `${BASE} ${IDLE}`;
    btn.textContent = part.name;
    btn.title = part.side === 'front' ? 'Anverso' : 'Reverso';
    btn.addEventListener('click', () => onSelect(part.id));
    root.appendChild(btn);
    buttons.set(part.id, btn);
  }

  return {
    setSelected(id) {
      for (const [partId, btn] of buttons) {
        const active = partId === id;
        btn.className = `${BASE} ${active ? ACTIVE : IDLE}`;
        btn.setAttribute('aria-pressed', String(active));
        if (active) {
          // Centrar el botón dentro de la barra sin desplazar la página
          const delta = btn.getBoundingClientRect().left - root.getBoundingClientRect().left;
          root.scrollTo({ left: root.scrollLeft + delta - (root.clientWidth - btn.offsetWidth) / 2, behavior: 'smooth' });
        }
      }
    },
  };
}
