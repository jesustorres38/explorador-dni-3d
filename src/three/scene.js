import * as THREE from 'three';
import { createCard, CARD_W, CARD_H } from './card.js';
import { createControls } from './controls.js';
import { createPicker } from './picking.js';
import { createHotspots } from './hotspots.js';
import { PARTS } from '../data/parts.js';

/**
 * Monta la escena 3D dentro de `host` y devuelve la API que usa la UI.
 */
export function createScene({ host, pinsLayer, onSelect, getRightInset = () => 0 }) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  camera.position.set(0, 0, 9);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  host.appendChild(renderer.domElement);

  // Iluminación
  scene.add(new THREE.AmbientLight(0xffffff, 1.6));
  const key = new THREE.DirectionalLight(0xe0f2fe, 1.6);
  key.position.set(5, 8, 7);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0x9fd3ff, 0.6);
  fill.position.set(-6, -4, 4);
  scene.add(fill);
  const backLight = new THREE.DirectionalLight(0xffffff, 1.2);
  backLight.position.set(0, 2, -8);
  scene.add(backLight);
  const holo = new THREE.PointLight(0xa5b4fc, 6, 12);
  holo.position.set(2, 2, 4);
  scene.add(holo);

  // pivot: rotación del usuario · card.group: flotación
  const pivot = new THREE.Group();
  scene.add(pivot);
  const card = createCard(renderer);
  pivot.add(card.group);

  const canvas = renderer.domElement;
  const pick = createPicker(camera, card.faces, canvas);

  const controls = createControls(canvas, pivot, {
    onTap: (e) => {
      const part = pick(e);
      if (part) onSelect(part.id);
    },
    onHover: (e) => canvas.classList.toggle('is-hovering-part', Boolean(pick(e))),
  });

  const hotspots = createHotspots({ layer: pinsLayer, parts: PARTS, card, camera, onSelect });

  // Ajuste al tamaño del contenedor: encaja la tarjeta con margen en el hueco
  // que deja libre el inspector flotante (getRightInset) y la centra en él.
  function resize() {
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    camera.aspect = w / h;

    const inset = Math.min(getRightInset(), w * 0.45);
    const freeAspect = (w - inset) / h;
    const tanHalf = Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2);
    const distForHeight = CARD_H / 0.62 / (2 * tanHalf);
    const distForWidth = CARD_W / 0.8 / (2 * tanHalf * freeAspect);
    camera.position.z = Math.max(distForHeight, distForWidth);

    // Desplaza el centro de la imagen hacia la izquierda la mitad del hueco ocupado
    if (inset > 0) camera.setViewOffset(w, h, inset / 2, 0, w, h);
    else camera.clearViewOffset();
    camera.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  resize();

  const clock = new THREE.Clock();

  renderer.setAnimationLoop(() => {
    const dt = Math.min(clock.getDelta(), 0.1);
    const t = clock.elapsedTime;

    controls.update(dt, t);
    if (!controls.reduceMotion) {
      card.group.position.y = Math.sin(t * 1.5) * 0.06;
      holo.position.x = Math.sin(t * 2.0) * 3;
      holo.position.y = Math.cos(t * 1.8) * 2;
    }

    scene.updateMatrixWorld();
    hotspots.update();

    renderer.render(scene, camera);
  });

  return {
    /** Vuelve a encajar la tarjeta (p. ej. si cambia el tamaño del inspector). */
    observe: (el) => ro.observe(el),
    setView: controls.setView,
    facing: controls.facing,
    /** Refleja la selección en la escena (resaltado y pin activo). */
    showSelection(part) {
      card.highlight(part);
      hotspots.setSelected(part?.id ?? null);
    },
  };
}
