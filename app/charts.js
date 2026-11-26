// NusaStat charts: small canvas chart helpers, drawn by hand.
// No library is vendored: the site's first load stays a few kilobytes and
// every chart is drawn from the data in data.js. Each function takes a
// <canvas> element and a series, sizes itself to its box at device pixel
// ratio, and draws axes, gridlines and labels in the site's type.

const INK = '#12324f';
const MUTED = '#5d6f7d';
const TEAL = '#0e7c6b';
const AMBER = '#e8a33d';
const LIGHT_TEAL = '#7fb8ad';
const GRID = '#dfe6e4';

function setup(canvas, height) {
  const ratio = window.devicePixelRatio || 1;
  const width = canvas.clientWidth || canvas.parentElement.clientWidth || 600;
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  canvas.style.height = height + 'px';
  const ctx = canvas.getContext('2d');
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.font = '12px system-ui, -apple-system, "Segoe UI", sans-serif';
  return { ctx, width, height };
}

function niceMax(value) {
  if (value <= 0) return 1;
  const power = Math.pow(10, Math.floor(Math.log10(value)));
  const scaled = value / power;
  const step = scaled <= 1 ? 1 : scaled <= 2 ? 2 : scaled <= 5 ? 5 : 10;
  return step * power;
}

function gridlines(ctx, box, max, ticks) {
  ctx.strokeStyle = GRID;
  ctx.fillStyle = MUTED;
  ctx.lineWidth = 1;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (let i = 0; i <= ticks; i++) {
    const value = (max / ticks) * i;
    const y = box.bottom - (value / max) * box.height;
    ctx.beginPath();
    ctx.moveTo(box.left, y);
    ctx.lineTo(box.right, y);
    ctx.stroke();
    ctx.fillText(String(Math.round(value * 100) / 100), box.left - 8, y);
  }
}

// Line chart with filled area: points are {x: label, y: number}.
export function lineChart(canvas, points, options = {}) {
  const { ctx, width, height } = setup(canvas, options.height || 240);
  const box = { left: 46, right: width - 14, top: 14, bottom: height - 30 };
  box.width = box.right - box.left;
  box.height = box.bottom - box.top;
  const values = points.map((p) => p.y);
  const max = niceMax(Math.max(...values) * 1.05);
  const min = Math.min(0, Math.min(...values));
  const span = max - min;
  gridlines(ctx, box, max, 4);
  const px = (i) => box.left + (i / (points.length - 1)) * box.width;
  const py = (v) => box.bottom - ((v - min) / span) * box.height;

  ctx.beginPath();
  ctx.moveTo(px(0), py(points[0].y));
  points.forEach((p, i) => ctx.lineTo(px(i), py(p.y)));
  ctx.lineTo(px(points.length - 1), box.bottom);
  ctx.lineTo(px(0), box.bottom);
  ctx.closePath();
  ctx.fillStyle = 'rgba(14, 124, 107, 0.12)';
  ctx.fill();

  ctx.beginPath();
  points.forEach((p, i) => (i === 0 ? ctx.moveTo(px(i), py(p.y)) : ctx.lineTo(px(i), py(p.y))));
  ctx.strokeStyle = options.color || TEAL;
  ctx.lineWidth = 2.5;
  ctx.lineJoin = 'round';
  ctx.stroke();

  ctx.fillStyle = options.color || TEAL;
  points.forEach((p, i) => {
    ctx.beginPath();
    ctx.arc(px(i), py(p.y), 3.5, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.fillStyle = MUTED;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  points.forEach((p, i) => {
    if (i % 2 === 0 || i === points.length - 1) ctx.fillText(String(p.x), px(i), box.bottom + 10);
  });
  ctx.textAlign = 'left';
  ctx.fillStyle = INK;
  ctx.font = 'bold 12px system-ui, -apple-system, "Segoe UI", sans-serif';
  ctx.fillText(options.unit || '', box.left, 2);
}

// Vertical bars: items are {label, value}. The biggest bar is highlighted.
export function barChart(canvas, items, options = {}) {
  const { ctx, width, height } = setup(canvas, options.height || 240);
  const box = { left: 40, right: width - 10, top: 14, bottom: height - 30 };
  box.width = box.right - box.left;
  box.height = box.bottom - box.top;
  const max = niceMax(Math.max(...items.map((d) => d.value)) * 1.08);
  gridlines(ctx, box, max, 4);
  const slot = box.width / items.length;
  const barWidth = Math.min(46, slot * 0.62);
  items.forEach((d, i) => {
    const x = box.left + slot * i + (slot - barWidth) / 2;
    const h = (d.value / max) * box.height;
    const y = box.bottom - h;
    ctx.fillStyle = i === items.length - 1 ? AMBER : TEAL;
    ctx.fillRect(x, y, barWidth, h);
    ctx.fillStyle = INK;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.font = 'bold 12px system-ui, -apple-system, "Segoe UI", sans-serif';
    ctx.fillText(options.format ? options.format(d.value) : String(d.value), x + barWidth / 2, y - 5);
    ctx.font = '12px system-ui, -apple-system, "Segoe UI", sans-serif';
    ctx.fillStyle = MUTED;
    ctx.textBaseline = 'top';
    ctx.fillText(d.label, x + barWidth / 2, box.bottom + 8);
  });
}

// Horizontal bars, good for ranked lists: items are {label, value}.
export function hbarChart(canvas, items, options = {}) {
  const rowHeight = options.rowHeight || 30;
  const height = options.height || items.length * rowHeight + 16;
  const { ctx, width } = setup(canvas, height);
  const labelWidth = options.labelWidth || 170;
  const barLeft = labelWidth + 10;
  const barRight = width - 56;
  const max = niceMax(Math.max(...items.map((d) => d.value)) * 1.05);
  ctx.font = '12px system-ui, -apple-system, "Segoe UI", sans-serif';
  items.forEach((d, i) => {
    const y = 8 + i * rowHeight;
    const barWidth = ((d.value / max) * (barRight - barLeft));
    ctx.fillStyle = MUTED;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(d.label, labelWidth, y + rowHeight / 2 - 6);
    ctx.fillStyle = i % 2 === 0 ? TEAL : LIGHT_TEAL;
    ctx.fillRect(barLeft, y, Math.max(2, barWidth), rowHeight - 12);
    ctx.fillStyle = INK;
    ctx.textAlign = 'left';
    ctx.font = 'bold 12px system-ui, -apple-system, "Segoe UI", sans-serif';
    ctx.fillText(options.format ? options.format(d.value) : String(d.value), barLeft + barWidth + 8, y + rowHeight / 2 - 6);
    ctx.font = '12px system-ui, -apple-system, "Segoe UI", sans-serif';
  });
}

// Population pyramid: rows are {band, male, female} shares of the population.
export function pyramidChart(canvas, rows, options = {}) {
  const rowHeight = options.rowHeight || 22;
  const height = rows.length * rowHeight + 34;
  const { ctx, width } = setup(canvas, height);
  const max = Math.max(...rows.map((r) => Math.max(r.male, r.female))) * 1.08;
  const center = width / 2;
  const gap = 30; // centre gutter where the age-band labels sit
  const half = (width - 90) / 2 - gap;
  ctx.font = '12px system-ui, -apple-system, "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = INK;
  ctx.font = 'bold 12px system-ui, -apple-system, "Segoe UI", sans-serif';
  ctx.fillText('Male', center - gap - half / 2, 12);
  ctx.fillText('Female', center + gap + half / 2, 12);
  ctx.font = '12px system-ui, -apple-system, "Segoe UI", sans-serif';
  rows.forEach((r, i) => {
    const y = 22 + i * rowHeight;
    const maleW = (r.male / max) * half;
    const femaleW = (r.female / max) * half;
    ctx.fillStyle = TEAL;
    ctx.fillRect(center - gap - maleW, y, maleW, rowHeight - 5);
    ctx.fillStyle = AMBER;
    ctx.fillRect(center + gap, y, femaleW, rowHeight - 5);
    ctx.fillStyle = INK;
    ctx.textAlign = 'center';
    ctx.fillText(r.band, center, y + (rowHeight - 5) / 2 + 4);
    ctx.fillStyle = MUTED;
    ctx.textAlign = 'right';
    ctx.fillText(r.male.toFixed(1) + '%', center - gap - maleW - 6, y + (rowHeight - 5) / 2 + 4);
    ctx.textAlign = 'left';
    ctx.fillText(r.female.toFixed(1) + '%', center + gap + femaleW + 6, y + (rowHeight - 5) / 2 + 4);
  });
}
