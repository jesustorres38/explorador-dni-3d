/** Utilidades compartidas para dibujar las caras del DNI en un canvas. */

// Proporción ID-1 (85,60 × 53,98 mm ≈ 1,586)
export const TEX_W = 2048;
export const TEX_H = 1292;

export const X = (n) => n * TEX_W;
export const Y = (n) => n * TEX_H;

export const FONT_SANS = '"Helvetica Neue", Arial, sans-serif';
export const FONT_MONO = '"JetBrains Mono", "Courier New", monospace';

/** Datos ficticios del titular (no corresponden a ninguna persona real). */
export const HOLDER = {
  surname1: 'GARCÍA',
  surname2: 'LÓPEZ',
  name: 'LUCÍA',
  sex: 'F',
  nationality: 'ESP',
  birth: '15 03 1990',
  issue: '10 05 2024',
  expiry: '10 05 2034',
  dni: '12345678Z',
  support: 'BAA123456',
  can: '804211',
  team: '28079X1AB',
  address: ['C. EJEMPLO 12 2 A', 'MADRID', 'MADRID'],
  birthplace: ['SEVILLA', 'SEVILLA'],
  parents: 'JOSÉ / MARÍA',
};

export function createCanvas() {
  const canvas = document.createElement('canvas');
  canvas.width = TEX_W;
  canvas.height = TEX_H;
  return canvas;
}

export function label(ctx, text, x, y, size = 0.024) {
  ctx.fillStyle = '#3b3f48';
  ctx.font = `700 ${Y(size)}px ${FONT_SANS}`;
  ctx.fillText(text, X(x), Y(y));
}

export function value(ctx, text, x, y, size = 0.046) {
  ctx.fillStyle = '#16181d';
  ctx.font = `500 ${Y(size)}px ${FONT_MONO}`;
  ctx.fillText(text, X(x), Y(y));
}

/** Líneas onduladas finas, imitando el fondo de seguridad (guilloche). */
export function guilloche(ctx, color, count = 70, amp = 0.025) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.6;
  for (let i = 0; i < count; i++) {
    const baseY = (i / count) * TEX_H * 1.2 - TEX_H * 0.1;
    ctx.beginPath();
    for (let x = 0; x <= TEX_W; x += 16) {
      const y = baseY + Math.sin(x / 140 + i * 0.35) * Y(amp) + Math.cos(x / 410 + i) * Y(amp * 0.6);
      x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.restore();
}

/** Rosetón de líneas concéntricas (motivo de seguridad). */
export function rosette(ctx, cx, cy, r, color) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.4;
  for (let k = 0; k < 36; k++) {
    ctx.beginPath();
    for (let a = 0; a <= Math.PI * 2 + 0.01; a += 0.04) {
      const rr = r * (0.55 + 0.45 * Math.sin(6 * a + k * 0.17));
      const px = X(cx) + Math.cos(a + k * 0.09) * rr;
      const py = Y(cy) + Math.sin(a + k * 0.09) * rr;
      a === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
    }
    ctx.stroke();
  }
  ctx.restore();
}

/** Silueta neutra para el retrato (no se usa ninguna cara real). */
export function portrait(ctx, x, y, w, h, alpha = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  const px = X(x), py = Y(y), pw = X(w), ph = Y(h);
  ctx.beginPath();
  ctx.roundRect(px, py, pw, ph, Y(0.015));
  ctx.clip();
  const bg = ctx.createLinearGradient(px, py, px, py + ph);
  bg.addColorStop(0, '#e9ecef');
  bg.addColorStop(1, '#c9cdd3');
  ctx.fillStyle = bg;
  ctx.fillRect(px, py, pw, ph);
  ctx.fillStyle = '#7d838c';
  // cabeza
  ctx.beginPath();
  ctx.ellipse(px + pw / 2, py + ph * 0.4, pw * 0.22, ph * 0.18, 0, 0, Math.PI * 2);
  ctx.fill();
  // hombros
  ctx.beginPath();
  ctx.ellipse(px + pw / 2, py + ph * 1.02, pw * 0.48, ph * 0.38, 0, Math.PI, 0);
  ctx.fill();
  ctx.restore();
}

/** Marca de agua ESPÉCIMEN para dejar claro que no es un documento real. */
export function specimen(ctx, x, y, angle = -0.45) {
  ctx.save();
  ctx.translate(X(x), Y(y));
  ctx.rotate(angle);
  ctx.fillStyle = 'rgba(30, 30, 30, 0.28)';
  ctx.font = `700 ${Y(0.065)}px ${FONT_SANS}`;
  ctx.textAlign = 'center';
  ctx.fillText('E S P É C I M E N', 0, 0);
  ctx.restore();
}

// ───────────── MRZ (OACI 9303, formato TD1) ─────────────

const MRZ_WEIGHTS = [7, 3, 1];

function mrzCharValue(c) {
  if (c === '<') return 0;
  if (c >= '0' && c <= '9') return c.charCodeAt(0) - 48;
  return c.charCodeAt(0) - 55; // A=10 … Z=35
}

export function mrzCheckDigit(str) {
  let sum = 0;
  for (let i = 0; i < str.length; i++) sum += mrzCharValue(str[i]) * MRZ_WEIGHTS[i % 3];
  return String(sum % 10);
}

const pad = (s, n) => (s + '<'.repeat(n)).slice(0, n);
const mrzText = (s) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().replace(/[^A-Z0-9]/g, '<');

/** Genera las tres líneas de la MRZ con dígitos de control correctos. */
export function buildMrz(h = HOLDER) {
  const doc = h.support;
  const dob = h.birth.split(' ').reverse().join('').slice(2); // AAMMDD
  const exp = h.expiry.split(' ').reverse().join('').slice(2);

  const line1 = 'IDESP' + doc + mrzCheckDigit(doc) + pad(h.dni, 15);
  const l2NoComposite = dob + mrzCheckDigit(dob) + h.sex + exp + mrzCheckDigit(exp) + 'ESP' + '<'.repeat(11);
  const composite = mrzCheckDigit(
    line1.slice(5, 30) + l2NoComposite.slice(0, 7) + l2NoComposite.slice(8, 15) + l2NoComposite.slice(18, 29),
  );
  const line2 = l2NoComposite + composite;
  const line3 = pad(`${mrzText(h.surname1)}<${mrzText(h.surname2)}<<${mrzText(h.name)}`, 30);
  return [line1, line2, line3];
}
