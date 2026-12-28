import {
  TEX_W, TEX_H, X, Y, FONT_SANS, FONT_MONO, HOLDER,
  createCanvas, label, value, guilloche, rosette, portrait, specimen,
} from './common.js';

/** Dibuja el anverso del DNI 4.0. */
export function drawFront() {
  const canvas = createCanvas();
  const ctx = canvas.getContext('2d');

  // Fondo: degradado cálido-frío con fondo de seguridad
  const bg = ctx.createLinearGradient(0, 0, TEX_W, TEX_H);
  bg.addColorStop(0, '#fbeedc');
  bg.addColorStop(0.35, '#f4f1ea');
  bg.addColorStop(0.65, '#e3eef5');
  bg.addColorStop(1, '#f6e9d8');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, TEX_W, TEX_H);
  guilloche(ctx, 'rgba(70, 120, 170, 0.10)');
  rosette(ctx, 0.62, 0.5, Y(0.32), 'rgba(200, 120, 60, 0.08)');

  // Franja roja-amarilla diagonal (motivo de la bandera)
  ctx.save();
  ctx.globalAlpha = 0.18;
  ctx.fillStyle = '#c60b1e';
  ctx.fillRect(0, Y(0.25), X(0.36), Y(0.04));
  ctx.restore();

  // Bandera UE con «ES»
  ctx.fillStyle = '#003399';
  ctx.fillRect(X(0.05), Y(0.08), X(0.1), Y(0.12));
  ctx.fillStyle = '#ffcc00';
  const fcx = X(0.1), fcy = Y(0.14), fr = Y(0.042);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(fcx + Math.cos(a) * fr, fcy + Math.sin(a) * fr, Y(0.006), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#ffffff';
  ctx.font = `700 ${Y(0.032)}px ${FONT_SANS}`;
  ctx.textAlign = 'center';
  ctx.fillText('ES', fcx, fcy + Y(0.012));
  ctx.textAlign = 'left';

  // Bandera de España
  ctx.fillStyle = '#c60b1e';
  ctx.fillRect(X(0.18), Y(0.085), X(0.11), Y(0.11));
  ctx.fillStyle = '#ffc400';
  ctx.fillRect(X(0.18), Y(0.085) + Y(0.11) / 4, X(0.11), Y(0.11) / 2);

  // Título
  ctx.fillStyle = '#1f3c88';
  ctx.font = `800 ${Y(0.068)}px ${FONT_SANS}`;
  ctx.fillText('REINO DE ESPAÑA', X(0.33), Y(0.145));
  ctx.fillStyle = '#c0262d';
  ctx.font = `700 ${Y(0.03)}px ${FONT_SANS}`;
  ctx.fillText('DOCUMENTO NACIONAL DE IDENTIDAD', X(0.33), Y(0.185));

  // Símbolo OACI de chip
  ctx.fillStyle = '#1f3c88';
  ctx.beginPath();
  ctx.roundRect(X(0.875), Y(0.085), X(0.065), Y(0.07), Y(0.008));
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = Y(0.006);
  ctx.beginPath();
  ctx.arc(X(0.9075), Y(0.12), Y(0.018), 0, Math.PI * 2);
  ctx.moveTo(X(0.882), Y(0.12));
  ctx.lineTo(X(0.8895), Y(0.12));
  ctx.moveTo(X(0.9255), Y(0.12));
  ctx.lineTo(X(0.933), Y(0.12));
  ctx.stroke();

  // Número pequeño bajo las banderas
  ctx.fillStyle = '#16181d';
  ctx.font = `500 ${Y(0.034)}px ${FONT_MONO}`;
  ctx.fillText(HOLDER.dni, X(0.05), Y(0.245));

  // Número de DNI
  ctx.fillStyle = '#16181d';
  ctx.font = `700 ${Y(0.03)}px ${FONT_SANS}`;
  ctx.fillText('DNI', X(0.4), Y(0.262));
  ctx.font = `600 ${Y(0.064)}px ${FONT_MONO}`;
  ctx.fillText(HOLDER.dni, X(0.445), Y(0.268));

  // Ventana transparente (vista desde el anverso)
  ctx.save();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
  ctx.strokeStyle = 'rgba(120, 130, 140, 0.6)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(X(0.815), Y(0.215), X(0.05), Y(0.035), 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = 'rgba(40, 40, 40, 0.7)';
  ctx.font = `500 ${Y(0.022)}px ${FONT_MONO}`;
  ctx.textAlign = 'center';
  ctx.fillText(HOLDER.support, X(0.815), Y(0.223));
  ctx.restore();

  // Fotografía
  portrait(ctx, 0.04, 0.29, 0.31, 0.63);

  // Datos de filiación
  label(ctx, 'APELLIDOS', 0.4, 0.315);
  value(ctx, HOLDER.surname1, 0.4, 0.36);
  value(ctx, HOLDER.surname2, 0.4, 0.405);
  label(ctx, 'NOMBRE', 0.4, 0.445);
  value(ctx, HOLDER.name, 0.4, 0.49);

  label(ctx, 'SEXO', 0.4, 0.525);
  value(ctx, HOLDER.sex, 0.4, 0.57);
  label(ctx, 'NACIONALIDAD', 0.5, 0.525);
  value(ctx, HOLDER.nationality, 0.5, 0.57);
  label(ctx, 'NACIMIENTO', 0.78, 0.525);
  value(ctx, HOLDER.birth, 0.78, 0.57);

  // Fechas
  label(ctx, 'EMISIÓN', 0.4, 0.61);
  value(ctx, HOLDER.issue, 0.4, 0.655);
  label(ctx, 'VALIDEZ', 0.58, 0.61);
  value(ctx, HOLDER.expiry, 0.58, 0.655);

  // Número de soporte
  label(ctx, 'NUM SOPORTE', 0.4, 0.695);
  value(ctx, HOLDER.support, 0.4, 0.74);

  // Firma
  ctx.save();
  ctx.strokeStyle = '#1b1b1b';
  ctx.lineWidth = Y(0.006);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(X(0.45), Y(0.86));
  ctx.bezierCurveTo(X(0.47), Y(0.78), X(0.5), Y(0.9), X(0.53), Y(0.82));
  ctx.bezierCurveTo(X(0.56), Y(0.76), X(0.58), Y(0.88), X(0.61), Y(0.84));
  ctx.bezierCurveTo(X(0.64), Y(0.8), X(0.67), Y(0.86), X(0.72), Y(0.83));
  ctx.stroke();
  ctx.restore();

  // Imagen secundaria + fecha de validez corta
  portrait(ctx, 0.835, 0.6, 0.08, 0.11, 0.45);
  ctx.fillStyle = '#16181d';
  ctx.font = `500 ${Y(0.034)}px ${FONT_MONO}`;
  ctx.textAlign = 'center';
  ctx.fillText(HOLDER.expiry.replace(/ /g, '').replace(/^(\d{4})\d{2}(\d{2})$/, '$1$2'), X(0.875), Y(0.755));
  ctx.textAlign = 'left';

  // CAN
  ctx.fillStyle = '#16181d';
  ctx.font = `600 ${Y(0.062)}px ${FONT_MONO}`;
  ctx.fillText(HOLDER.can, X(0.78), Y(0.885));

  // Pie bilingüe
  ctx.fillStyle = '#16181d';
  ctx.font = `700 ${Y(0.022)}px ${FONT_SANS}`;
  ctx.fillText('DOCUMENTO NACIONAL DE IDENTIDAD / NATIONAL IDENTITY CARD', X(0.39), Y(0.95));

  specimen(ctx, 0.68, 0.42);

  return canvas;
}
