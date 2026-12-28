import * as THREE from 'three';

const TAU = Math.PI * 2;
const DRAG_SPEED = 0.008;
const CLICK_TOLERANCE_PX = 5;
const MAX_TILT_X = 1.1;

/** Ángulo `base + 2πk` más cercano a `current`, para girar siempre por el camino corto. */
function nearest(current, base) {
  return base + Math.round((current - base) / TAU) * TAU;
}

/**
 * Rotación de la tarjeta: arrastre (ratón y táctil), presets de vista
 * y balanceo suave en reposo.
 *
 * @param {HTMLElement} dom      elemento que recibe los eventos (el canvas)
 * @param {THREE.Object3D} pivot objeto que se rota
 * @param {{ onTap?: (e: PointerEvent) => void, onHover?: (e: PointerEvent) => void }} handlers
 */
export function createControls(dom, pivot, { onTap, onHover } = {}) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const target = { x: 0.15, y: -0.3 };
  pivot.rotation.set(target.x, target.y, 0);

  let idleSway = !reduceMotion;
  let pointer = null; // { id, startX, startY, lastX, lastY, dragging }

  dom.addEventListener('pointerdown', (e) => {
    if (pointer) return;
    pointer = { id: e.pointerId, startX: e.clientX, startY: e.clientY, lastX: e.clientX, lastY: e.clientY, dragging: false };
    dom.setPointerCapture(e.pointerId);
  });

  dom.addEventListener('pointermove', (e) => {
    if (!pointer) {
      if (e.pointerType === 'mouse') onHover?.(e);
      return;
    }
    if (e.pointerId !== pointer.id) return;
    if (!pointer.dragging && Math.hypot(e.clientX - pointer.startX, e.clientY - pointer.startY) > CLICK_TOLERANCE_PX) {
      pointer.dragging = true;
      idleSway = false;
      dom.classList.add('is-dragging');
    }
    if (pointer.dragging) {
      target.y += (e.clientX - pointer.lastX) * DRAG_SPEED;
      target.x = THREE.MathUtils.clamp(target.x + (e.clientY - pointer.lastY) * DRAG_SPEED, -MAX_TILT_X, MAX_TILT_X);
    }
    pointer.lastX = e.clientX;
    pointer.lastY = e.clientY;
  });

  const endPointer = (e, cancelled) => {
    if (!pointer || e.pointerId !== pointer.id) return;
    const wasTap = !pointer.dragging && !cancelled;
    pointer = null;
    dom.classList.remove('is-dragging');
    if (wasTap) onTap?.(e);
  };
  dom.addEventListener('pointerup', (e) => endPointer(e, false));
  dom.addEventListener('pointercancel', (e) => endPointer(e, true));

  /** Orienta la tarjeta: 'front' | 'back' | 'angle'. */
  function setView(view) {
    idleSway = false;
    const cur = pivot.rotation.y;
    if (view === 'front') {
      target.y = nearest(cur, 0);
      target.x = 0;
    } else if (view === 'back') {
      target.y = nearest(cur, Math.PI);
      target.x = 0;
    } else {
      // Perspectiva: inclinada mostrando la cara que esté más de frente
      const base = facing() === 'back' ? Math.PI : 0;
      target.y = nearest(cur, base) - 0.45;
      target.x = 0.18;
    }
  }

  const _normal = new THREE.Vector3();
  /** Cara que mira a la cámara (que está en +Z). */
  function facing() {
    _normal.set(0, 0, 1).applyQuaternion(pivot.quaternion);
    return _normal.z >= 0 ? 'front' : 'back';
  }

  function update(dt, elapsed) {
    if (idleSway) {
      target.y = Math.sin(elapsed * 0.5) * 0.35 - 0.2;
      target.x = Math.cos(elapsed * 0.4) * 0.08 + 0.1;
    }
    // Interpolación independiente de los FPS
    const k = 1 - Math.pow(0.001, dt);
    pivot.rotation.y += (target.y - pivot.rotation.y) * k;
    pivot.rotation.x += (target.x - pivot.rotation.x) * k;
  }

  return { setView, facing, update, reduceMotion };
}
