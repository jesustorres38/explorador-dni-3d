import * as THREE from 'three';
import { partAt } from '../data/parts.js';

/** Convierte un evento de puntero en la parte del DNI que hay debajo (o null). */
export function createPicker(camera, faces, dom) {
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();

  return function pick(event) {
    const rect = dom.getBoundingClientRect();
    ndc.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    const hit = raycaster.intersectObjects(faces, false)[0];
    if (!hit?.uv) return null;
    // UV con origen abajo-izquierda → región con origen arriba-izquierda
    return partAt(hit.object.userData.side, hit.uv.x, 1 - hit.uv.y);
  };
}
