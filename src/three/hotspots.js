import * as THREE from 'three';
import { escapeHtml } from '../utils/html.js';

/**
 * Pines HTML anclados a puntos 3D de la tarjeta. En cada frame se proyectan
 * a pantalla y se ocultan si su cara no mira a la cámara.
 */
export function createHotspots({ layer, parts, card, camera, onSelect }) {
  const pins = parts.map((part) => {
    const anchor = card.anchorFor(part);
    const normal = new THREE.Vector3(0, 0, part.side === 'front' ? 1 : -1);

    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'pin group pointer-events-auto -ml-4 -mt-4 w-8 h-8 flex items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary';
    el.setAttribute('aria-label', part.name);
    el.setAttribute('aria-pressed', 'false');
    el.dataset.partId = part.id;
    el.innerHTML = `
      <span class="pin-ring absolute w-8 h-8 rounded-full bg-secondary/30"></span>
      <span class="pin-dot relative w-6 h-6 rounded-full bg-primary-container text-secondary-fixed flex items-center justify-center shadow-lg transition-transform group-hover:scale-125">
        <span class="material-symbols-outlined text-[14px]" aria-hidden="true">${escapeHtml(part.icon)}</span>
      </span>
      <span class="absolute left-9 top-1/2 -translate-y-1/2 bg-primary text-on-primary text-[11px] font-mono px-2 py-0.5 rounded shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity pointer-events-none">${escapeHtml(part.name)}</span>`;
    el.addEventListener('click', () => onSelect(part.id));
    layer.appendChild(el);

    return { part, el, anchor, normal, world: new THREE.Vector3(), worldNormal: new THREE.Vector3(), hidden: null };
  });

  const toCamera = new THREE.Vector3();
  const normalMatrix = new THREE.Matrix3();

  function update() {
    const { clientWidth: w, clientHeight: h } = layer;
    const matrix = card.group.matrixWorld;
    normalMatrix.getNormalMatrix(matrix);

    for (const pin of pins) {
      pin.world.copy(pin.anchor).applyMatrix4(matrix);
      pin.worldNormal.copy(pin.normal).applyMatrix3(normalMatrix).normalize();
      toCamera.copy(camera.position).sub(pin.world).normalize();
      // Ocultar si la cara está de espaldas o muy de canto
      const hidden = pin.worldNormal.dot(toCamera) < 0.2;

      if (hidden !== pin.hidden) {
        pin.hidden = hidden;
        pin.el.dataset.hidden = String(hidden);
        pin.el.tabIndex = hidden ? -1 : 0;
      }
      if (hidden) continue;

      pin.world.project(camera);
      const x = (pin.world.x * 0.5 + 0.5) * w;
      const y = (-pin.world.y * 0.5 + 0.5) * h;
      pin.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    }
  }

  function setSelected(id) {
    for (const pin of pins) pin.el.setAttribute('aria-pressed', String(pin.part.id === id));
  }

  return { update, setSelected };
}
