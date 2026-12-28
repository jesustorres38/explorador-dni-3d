import {
  TEX_W, TEX_H, X, Y, FONT_SANS, FONT_MONO, HOLDER,
  createCanvas, label, value, guilloche, rosette, specimen, buildMrz,
} from './common.js';

/** Contorno muy simplificado de la península ibérica (coordenadas normalizadas). */
const IBERIA = [
  [0.715, 0.09], [0.76, 0.07], [0.82, 0.08], [0.87, 0.1], [0.905, 0.12], [0.94, 0.15],
  [0.915, 0.2], [0.89, 0.25], [0.875, 0.3], [0.85, 0.34], [0.81, 0.37], [0.77, 0.38],
  [0.74, 0.36], [0.72, 0.33], [0.725, 0.27], [0.71, 0.21], [0.705, 0.14],
];

/** Dibuja el reverso del DNI 4.0. */
export function drawBack() {
  const canvas = createCanvas();
  const ctx = canvas.getContext('2d');

  const bg = ctx.createLinearGradient(0, 0, TEX_W, TEX_H);
  bg.addColorStop(0, '#f3efe6');
  bg.addColorStop(0.5, '#f7f5ef');
  bg.addColorStop(1, '#efe6d6');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, TEX_W, TEX_H);
  guilloche(ctx, 'rgba(190, 140, 80, 0.09)', 60, 0.02);
  rosette(ctx, 0.2, 0.32, Y(0.26), 'rgba(120, 150, 190, 0.10)');

  // Mapa de España (fondo)
  ctx.save();
  ctx.fillStyle = 'rgba(236, 140, 70, 0.55)';
  ctx.beginPath();
  IBERIA.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(X(px), Y(py)) : ctx.lineTo(X(px), Y(py))));
  ctx.closePath();
  ctx.fill();
  // Baleares y Canarias, esquemáticas
  [[0.955, 0.24, 0.012], [0.97, 0.22, 0.007], [0.4, 0.5, 0.008], [0.43, 0.51, 0.006], [0.46, 0.5, 0.007]].forEach(([cx, cy, r]) => {
    ctx.beginPath();
    ctx.arc(X(cx), Y(cy), Y(r * 1.6), 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();

  // Letras «DNI» de fondo
  ctx.save();
  ctx.fillStyle = 'rgba(120, 120, 120, 0.18)';
  ctx.font = `800 ${Y(0.12)}px ${FONT_SANS}`;
  ctx.fillText('DNI', X(0.17), Y(0.3));
  ctx.restore();

  // Ventana transparente
  ctx.save();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
  ctx.strokeStyle = 'rgba(120, 130, 140, 0.6)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(X(0.195), Y(0.18), X(0.05), Y(0.035), 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = 'rgba(40, 40, 40, 0.7)';
  ctx.font = `500 ${Y(0.022)}px ${FONT_MONO}`;
  ctx.textAlign = 'center';
  // Visto desde detrás, el grabado aparece invertido
  ctx.translate(X(0.195), Y(0.188));
  ctx.scale(-1, 1);
  ctx.fillText(HOLDER.support, 0, 0);
  ctx.restore();

  // Chip (contactos dorados)
  const cx = X(0.12), cy = Y(0.33), cw = X(0.15), ch = Y(0.19);
  const gold = ctx.createLinearGradient(cx, cy, cx + cw, cy + ch);
  gold.addColorStop(0, '#f6dc8c');
  gold.addColorStop(0.5, '#d4a643');
  gold.addColorStop(1, '#b98a2e');
  ctx.fillStyle = gold;
  ctx.beginPath();
  ctx.roundRect(cx, cy, cw, ch, Y(0.02));
  ctx.fill();
  ctx.strokeStyle = '#8a6420';
  ctx.lineWidth = Y(0.004);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx + cw * 0.5, cy);
  ctx.lineTo(cx + cw * 0.5, cy + ch);
  for (const f of [0.33, 0.66]) {
    ctx.moveTo(cx, cy + ch * f);
    ctx.lineTo(cx + cw * 0.35, cy + ch * f);
    ctx.moveTo(cx + cw * 0.65, cy + ch * f);
    ctx.lineTo(cx + cw, cy + ch * f);
  }
  ctx.rect(cx + cw * 0.35, cy + ch * 0.28, cw * 0.3, ch * 0.44);
  ctx.stroke();

  // Equipo expedidor (vertical)
  ctx.save();
  ctx.translate(X(0.055), Y(0.57));
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = '#3b3f48';
  ctx.font = `700 ${Y(0.022)}px ${FONT_SANS}`;
  ctx.fillText('EQUIPO', 0, -Y(0.035));
  ctx.fillStyle = '#16181d';
  ctx.font = `500 ${Y(0.038)}px ${FONT_MONO}`;
  ctx.fillText(HOLDER.team, 0, Y(0.01));
  ctx.restore();

  // Domicilio
  label(ctx, 'DOMICILIO', 0.3, 0.08);
  HOLDER.address.forEach((line, i) => value(ctx, line, 0.3, 0.13 + i * 0.045));

  // Lugar de nacimiento
  label(ctx, 'LUGAR DE NACIMIENTO', 0.3, 0.33);
  HOLDER.birthplace.forEach((line, i) => value(ctx, line, 0.3, 0.38 + i * 0.045));

  // Hijo/a de
  label(ctx, 'HIJO/A DE', 0.3, 0.49);
  value(ctx, HOLDER.parents, 0.3, 0.535);

  // MRZ: 30 caracteres por línea con avance fijo
  ctx.fillStyle = '#111317';
  ctx.font = `500 ${Y(0.068)}px ${FONT_MONO}`;
  const lines = buildMrz();
  const startX = X(0.045);
  const advance = X(0.91) / 30;
  lines.forEach((line, row) => {
    const y = Y(0.71 + row * 0.095);
    [...line].forEach((ch, i) => ctx.fillText(ch, startX + i * advance, y));
  });

  specimen(ctx, 0.79, 0.52, -0.2);

  return canvas;
}
