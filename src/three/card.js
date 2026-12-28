import * as THREE from 'three';
import { drawFront } from './textures/front.js';
import { drawBack } from './textures/back.js';
import { TEX_W, TEX_H } from './textures/common.js';

// Dimensiones de la tarjeta en unidades de escena (proporción ID-1)
export const CARD_W = 4.8;
export const CARD_H = CARD_W / (85.6 / 53.98);
export const CARD_D = 0.035;
const RADIUS = 0.17;

function roundedRectShape(w, h, r) {
  const s = new THREE.Shape();
  const x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

/** Plano con esquinas redondeadas y UV 0–1 sobre todo el rectángulo. */
function facePlaneGeometry(shape) {
  const geo = new THREE.ShapeGeometry(shape, 12);
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    uv.setXY(i, (pos.getX(i) + CARD_W / 2) / CARD_W, (pos.getY(i) + CARD_H / 2) / CARD_H);
  }
  uv.needsUpdate = true;
  return geo;
}

/**
 * Textura de una cara = canvas base + resaltado de la parte seleccionada.
 * Se recompone sólo cuando cambia la selección.
 */
function createFace(drawBase, maxAnisotropy) {
  const base = drawBase();
  const canvas = document.createElement('canvas');
  canvas.width = TEX_W;
  canvas.height = TEX_H;
  const ctx = canvas.getContext('2d');
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;

  function render(region) {
    ctx.clearRect(0, 0, TEX_W, TEX_H);
    ctx.drawImage(base, 0, 0);
    if (region) {
      const pad = 8;
      const x = region.x * TEX_W - pad, y = region.y * TEX_H - pad;
      const w = region.w * TEX_W + pad * 2, h = region.h * TEX_H + pad * 2;
      ctx.save();
      ctx.fillStyle = 'rgba(0, 180, 216, 0.14)';
      ctx.strokeStyle = 'rgba(0, 119, 182, 0.95)';
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 18);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    texture.needsUpdate = true;
  }

  render(null);
  return { texture, render };
}

export function createCard(renderer) {
  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  const shape = roundedRectShape(CARD_W, CARD_H, RADIUS);
  const group = new THREE.Group();

  // Cuerpo de policarbonato (cantos)
  const bodyGeo = new THREE.ExtrudeGeometry(shape, { depth: CARD_D, bevelEnabled: false, curveSegments: 12 });
  bodyGeo.translate(0, 0, -CARD_D / 2);
  const body = new THREE.Mesh(
    bodyGeo,
    new THREE.MeshStandardMaterial({ color: 0xe9edf2, roughness: 0.35, metalness: 0.05 }),
  );
  group.add(body);

  const faceGeo = facePlaneGeometry(shape);
  const faceMaterial = (map) =>
    new THREE.MeshPhysicalMaterial({ map, roughness: 0.38, metalness: 0.0, clearcoat: 0.7, clearcoatRoughness: 0.2 });

  const front = createFace(drawFront, maxAniso);
  const frontMesh = new THREE.Mesh(faceGeo, faceMaterial(front.texture));
  frontMesh.position.z = CARD_D / 2 + 0.0005;
  frontMesh.userData.side = 'front';
  group.add(frontMesh);

  const back = createFace(drawBack, maxAniso);
  const backMesh = new THREE.Mesh(faceGeo, faceMaterial(back.texture));
  backMesh.position.z = -CARD_D / 2 - 0.0005;
  backMesh.rotation.y = Math.PI;
  backMesh.userData.side = 'back';
  group.add(backMesh);

  /** Resalta la región de una parte (o nada si `part` es null). */
  function highlight(part) {
    front.render(part?.side === 'front' ? part.region : null);
    back.render(part?.side === 'back' ? part.region : null);
  }

  /**
   * Punto local (en el grupo de la tarjeta) donde va el pin de una parte:
   * `part.pin` si existe; si no, el borde izquierdo de la región, a media altura,
   * para no tapar el contenido.
   */
  function anchorFor(part) {
    const { x: cx, y: cy } = part.pin ?? { x: part.region.x, y: part.region.y + part.region.h / 2 };
    const x = (cx - 0.5) * CARD_W;
    const y = (0.5 - cy) * CARD_H;
    // El reverso está girado 180° en Y, así que su eje X queda invertido
    return part.side === 'front'
      ? new THREE.Vector3(x, y, CARD_D / 2 + 0.01)
      : new THREE.Vector3(-x, y, -CARD_D / 2 - 0.01);
  }

  return { group, faces: [frontMesh, backMesh], highlight, anchorFor };
}
