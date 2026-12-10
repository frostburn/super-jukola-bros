import type { Place, Field } from './story';
import { danger, distance, target, type Walk } from './field';

const palette: Record<Place, [string, string, string, string]> = {
  forest: ['#e9b360', '#e6ce93', '#77815b', '#26483d'],
  farm: ['#f0aa69', '#ecd6a5', '#82926b', '#314d42'],
  road: ['#df926b', '#eed5a6', '#a18f61', '#495343'],
  winter: ['#e7b6ac', '#dae2d5', '#8cabb0', '#385661'],
  rock: ['#dca678', '#e5c992', '#9b9378', '#4d5350'],
  night: ['#293f52', '#8398a4', '#586c71', '#243e43'],
  field: ['#dda055', '#f0d091', '#949556', '#405d4c'],
  feast: ['#ce8370', '#edc99c', '#87917c', '#374e47'],
};
function rand(seed: number) {
  let n = seed;
  return () => {
    n = (n * 1664525 + 1013904223) >>> 0;
    return n / 4294967296;
  };
}
function poly(c: CanvasRenderingContext2D, color: string, pts: number[][]) {
  c.fillStyle = color;
  c.beginPath();
  for (const [i, p] of pts.entries())
    if (i === 0) c.moveTo(p[0]!, p[1]!);
    else c.lineTo(p[0]!, p[1]!);
  c.closePath();
  c.fill();
}
function spruce(c: CanvasRenderingContext2D, x: number, y: number, h: number, color: string) {
  c.fillStyle = color;
  c.fillRect(x - h * 0.018, y - h * 0.78, h * 0.036, h * 0.78);
  for (let i = 0; i < 5; i++) {
    const top = y - h + i * h * 0.13,
      w = h * (0.075 + 0.027 * i);
    poly(c, color, [
      [x, top],
      [x + w, top + h * 0.29],
      [x + w * 0.37, top + h * 0.25],
      [x + w * 0.46, top + h * 0.3],
      [x - w, top + h * 0.3],
      [x - w * 0.5, top + h * 0.2],
    ]);
  }
}
function cabin(c: CanvasRenderingContext2D, x: number, y: number, w: number, ink: string) {
  c.fillStyle = '#ab6848';
  c.fillRect(x, y - w * 0.39, w, w * 0.39);
  for (let i = 1; i < 6; i++) {
    c.fillStyle = '#764e3b';
    c.fillRect(x - 2, y - i * w * 0.066, w + 4, 2);
  }
  poly(c, ink, [
    [x - 8, y - w * 0.38],
    [x + w * 0.27, y - w * 0.67],
    [x + w * 0.85, y - w * 0.66],
    [x + w + 8, y - w * 0.38],
  ]);
  c.fillStyle = ink;
  c.fillRect(x + w * 0.65, y - w * 0.84, w * 0.08, w * 0.25);
  c.fillRect(x + w * 0.18, y - w * 0.27, w * 0.15, w * 0.27);
  c.fillStyle = '#e7c37a';
  c.fillRect(x + w * 0.58, y - w * 0.28, w * 0.17, w * 0.12);
}
export function landscape(canvas: HTMLCanvasElement, place: Place, seed: number) {
  const c = canvas.getContext('2d');
  if (!c) return;
  const w = 900,
    h = 300;
  canvas.width = w;
  canvas.height = h;
  const [sky, light, hill, ink] = palette[place],
    r = rand(123 + seed);
  const grad = c.createLinearGradient(0, 0, 0, 240);
  grad.addColorStop(0, sky);
  grad.addColorStop(1, light);
  c.fillStyle = grad;
  c.fillRect(0, 0, w, h);
  c.fillStyle = place === 'night' ? '#f4e3ba' : '#f9d79c';
  c.beginPath();
  c.arc(630 + (seed % 100), 82, 42, 0, 7);
  c.fill();
  for (let i = 0; i < 75; i++) {
    const x = r() * w,
      y = r() * 148;
    c.fillStyle = '#fff3cd45';
    c.fillRect(x, y, r() * 85 + 4, 1 + r() * 2);
  }
  for (let k = 0; k < 3; k++) {
    const pts: number[][] = [[0, h]];
    for (let x = 0; x <= w; x += 6) {
      const y =
        144 +
        k * 40 +
        21 * Math.sin(x / (100 + k * 18) + seed * 0.21 + k) +
        18 * Math.cos(x / 176 + k);
      pts.push([x, y]);
    }
    pts.push([w, h]);
    c.globalAlpha = 0.48 + k * 0.23;
    poly(c, k === 2 ? ink : hill, pts);
    for (let i = 0; i < 130; i++) {
      const x = r() * w,
        y =
          144 +
          k * 40 +
          21 * Math.sin(x / (100 + k * 18) + seed * 0.21 + k) +
          18 * Math.cos(x / 176 + k);
      spruce(c, x, y, 5 + r() * (9 + k * 13), k === 2 ? ink : hill);
    }
    c.globalAlpha = 1;
  }
  const snowy = place === 'winter' || place === 'feast';
  const land = snowy
    ? '#d8dcce'
    : place === 'night'
      ? '#52625b'
      : place === 'rock'
        ? '#a3987c'
        : '#acaa75';
  poly(c, land, [
    [0, 258],
    [160, 249],
    [350, 255],
    [520, 236],
    [740, 221],
    [900, 236],
    [900, 300],
    [0, 300],
  ]);
  for (let i = 0; i < 390; i++) {
    const x = r() * w,
      y = 263 + r() * 39;
    c.fillStyle = snowy ? '#8faaa37a' : '#5c714d75';
    c.fillRect(x, y, 3 + r() * 11, 1);
  }
  poly(c, snowy ? '#adc0b8' : '#d2b88a', [
    [340, 300],
    [492, 265],
    [652, 248],
    [698, 232],
    [713, 232],
    [667, 252],
    [542, 274],
    [475, 300],
  ]);
  if (['farm', 'field', 'feast', 'winter'].includes(place)) {
    cabin(c, 576, 237, 85, ink);
    cabin(c, 686, 232, 54, ink);
  }
  if (place === 'rock')
    poly(c, '#696c61', [
      [516, 256],
      [547, 214],
      [607, 187],
      [687, 196],
      [719, 235],
      [755, 251],
    ]);
  for (const [x, y, size] of [
    [43, 285, 163],
    [106, 269, 118],
    [841, 258, 123],
    [887, 276, 175],
  ])
    spruce(c, x!, y!, size!, ink);
  for (let i = 0; i < 9500; i++) {
    const x = r() * w,
      y = r() * h;
    c.fillStyle = i % 2 ? '#2a342c0b' : '#f7e2bb18';
    c.fillRect(x, y, 1 + r() * 2, 1);
  }
}
const coats = ['#964c39', '#315c60', '#596639', '#664756', '#aa703d', '#456350', '#4a6179'];
export const brothers = ['Juhani', 'Tuomas', 'Aapo', 'Simeoni', 'Timo', 'Lauri', 'Eero'];
function figure(c: CanvasRenderingContext2D, x: number, y: number, name: string) {
  const i = brothers.indexOf(name),
    tall = [31, 32, 36, 32, 28, 30, 25][i] ?? 31,
    wide = i === 1 ? 10 : 7;
  c.fillStyle = '#273e3c';
  c.fillRect(x - 6, y - 9, 4, 9);
  c.fillRect(x + 2, y - 9, 4, 9);
  poly(c, coats[i] ?? '#9a4533', [
    [x - wide + 2, y - tall + 9],
    [x + wide - 2, y - tall + 9],
    [x + wide + 3, y - 7],
    [x - wide - 2, y - 7],
  ]);
  c.fillStyle = '#e6b07f';
  c.fillRect(x - 4, y - tall + 2, 9, 9);
  c.fillStyle = i === 3 ? '#3d372e' : '#8c6841';
  c.fillRect(x - 5, y - tall, 10, 5);
  if (i === 0 || i === 5 || i < 0) {
    c.fillStyle = '#35483d';
    c.fillRect(x - 7, y - tall + 1, 14, 3);
    c.fillRect(x - 4, y - tall - 3, 8, 4);
  }
}
export function board(canvas: HTMLCanvasElement, f: Field, s: Walk, lead: string, assist: boolean) {
  const c = canvas.getContext('2d');
  if (!c) return;
  canvas.width = 630;
  canvas.height = 235;
  const r = rand(221),
    tileW = 70,
    tileH = 47,
    tiles = f.rows.join('');
  for (let i = 0; i < 45; i++) {
    const x = (i % 9) * tileW,
      y = Math.floor(i / 9) * tileH;
    c.fillStyle = (i + Math.floor(i / 9)) % 3 === 0 ? '#d5d4b0' : '#dedcbc';
    c.fillRect(x, y, tileW, tileH);
    c.strokeStyle = '#8c9b7880';
    c.strokeRect(x + 0.5, y + 0.5, tileW - 1, tileH - 1);
    for (let k = 0; k < 6; k++) {
      c.fillStyle = '#84946a65';
      c.fillRect(x + r() * 63, y + r() * 43, 3, 1);
    }
    if (tiles[i] === '#') {
      spruce(c, x + 25, y + 40, 33, '#647855');
      spruce(c, x + 42, y + 34, 28, '#48664f');
    }
    if (tiles[i] === '~') {
      c.fillStyle = '#a57b553f';
      c.fillRect(x + 1, y + 1, 68, 45);
    }
    const next = target(f, s);
    if (i === next && (f.rule !== 'track' || assist || distance(i, s.at) <= 1)) {
      c.strokeStyle = '#8d442e';
      c.lineWidth = 2;
      c.strokeRect(x + 8, y + 6, 54, 35);
      c.lineWidth = 1;
      c.fillStyle = '#87432c';
      c.font = 'bold 19px Georgia';
      c.fillText(String(s.step + 1), x + 13, y + 29);
    }
    if (i === danger(f, s.turn + 1)) {
      c.fillStyle = '#843226';
      c.font = 'bold 22px serif';
      c.fillText('!', x + 48, y + 21);
    }
    if (i === s.box) {
      c.fillStyle = '#82522e';
      c.fillRect(x + 21, y + 12, 31, 24);
      c.strokeStyle = '#f0c992';
      c.strokeRect(x + 24, y + 15, 25, 18);
    }
    if (f.rule === 'track' && !s.done && i === target(f, s)) {
      c.strokeStyle = ['#687d78', '#785037', '#75644f'][s.step % 3]!;
      c.lineWidth = 2;
      if (s.step === 0) {
        for (let j = 0; j < 3; j++) {
          c.beginPath();
          c.moveTo(x + 38 + j * 3, y + 30 - j * 4);
          c.bezierCurveTo(x + 25, y + 18, x + 55, y + 20, x + 45 + j * 4, y + 4);
          c.stroke();
        }
      } else if (s.step === 1) {
        c.font = 'bold 22px Georgia';
        c.fillStyle = '#695142';
        c.fillText('♪', x + 38, y + 24);
      } else {
        for (let j = 0; j < 3; j++) {
          c.beginPath();
          c.arc(x + 37, y + 28, 4 + j * 4, 3.8, 5.7);
          c.stroke();
        }
      }
      c.lineWidth = 1;
    }
    if (i === s.at) figure(c, x + 35, y + 40, lead);
  }
}
export function ensemble(canvas: HTMLCanvasElement, lead: string) {
  const c = canvas.getContext('2d');
  if (!c) return;
  canvas.width = 340;
  canvas.height = 50;
  (lead === 'Äiti' ? brothers.slice(0, 6) : brothers).forEach((b, i) => {
    c.globalAlpha = b === lead ? 1 : 0.75;
    figure(c, 25 + i * 48, 45, b);
  });
  c.globalAlpha = 1;
}
