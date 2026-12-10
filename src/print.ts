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
export function landscape(
  canvas: HTMLCanvasElement,
  place: Place,
  seed: number,
  id: string,
  complete = false,
) {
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
  sceneArt(c, place, id, complete);
  for (let i = 0; i < 9500; i++) {
    const x = r() * w,
      y = r() * h;
    c.fillStyle = i % 2 ? '#2a342c0b' : '#f7e2bb18';
    c.fillRect(x, y, 1 + r() * 2, 1);
  }
}
const coats = ['#964c39', '#315c60', '#596639', '#664756', '#aa703d', '#456350', '#4a6179'];
export const brothers = ['Juhani', 'Tuomas', 'Aapo', 'Simeoni', 'Timo', 'Lauri', 'Eero'];
function figure(c: CanvasRenderingContext2D, x: number, y: number, name: string, size = 1) {
  c.save();
  c.translate(x, y);
  c.scale(size, size);
  x = 0;
  y = 0;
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
  c.fillStyle = '#3d3f32';
  c.fillRect(x + 2, y - tall + 5, 1.8, 2);
  c.fillStyle = '#d0b38b';
  c.fillRect(x - wide + 1, y - 14, wide * 2 - 2, 2);
  c.fillStyle = '#dcb48b';
  c.fillRect(x - wide - 1, y - 15, 3, 5);
  if (i === 2) {
    poly(c, '#e1d1ac', [
      [x + 2, y - 19],
      [x + 10, y - 21],
      [x + 10, y - 13],
      [x + 2, y - 12],
    ]);
  }
  if (i === 3) {
    poly(c, '#5e4935', [
      [x - 3, y - tall + 8],
      [x + 4, y - tall + 7],
      [x + 1, y - tall + 14],
    ]);
  }
  if (i === 5) {
    c.fillStyle = '#765a3e';
    c.fillRect(x + 8, y - 26, 2, 26);
  }
  if (i === 0) {
    poly(c, '#a78454', [
      [x - 6, y - tall + 3],
      [x - 3, y - tall + 3],
      [x - 4, y - tall + 11],
    ]);
  }
  if (i < 0) {
    poly(c, name === 'Anna' ? '#d2ba92' : '#a66f4d', [
      [x - 7, y - tall + 3],
      [x - 3, y - tall - 4],
      [x + 5, y - tall - 2],
      [x + 7, y - tall + 2],
      [x - 1, y - tall],
      [x - 7, y - tall + 12],
    ]);
  }
  c.restore();
}
export function board(
  canvas: HTMLCanvasElement,
  f: Field,
  s: Walk,
  lead: string,
  assist: boolean,
  id: string,
) {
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
    if (id === 'pakkanen') c.fillStyle = i % 3 ? '#dce4df' : '#cadad8';
    if (['ikkuna', 'valko'].includes(id)) c.fillStyle = i % 3 ? '#c5ad86' : '#bfa47b';
    c.fillRect(x, y, tileW, tileH);
    c.strokeStyle = '#8c9b7880';
    c.strokeRect(x + 0.5, y + 0.5, tileW - 1, tileH - 1);
    for (let k = 0; k < 6; k++) {
      c.fillStyle = '#84946a65';
      c.fillRect(x + r() * 63, y + r() * 43, 3, 1);
    }
    if (tiles[i] === '#') {
      if (['ikkuna', 'valko'].includes(id)) {
        c.fillStyle = '#795b43';
        c.fillRect(x + 6, y + 14, 58, 14);
        c.fillRect(x + 11, y + 25, 6, 12);
        c.fillRect(x + 51, y + 25, 6, 12);
      } else {
        spruce(c, x + 25, y + 40, 33, '#647855');
        spruce(c, x + 42, y + 34, 28, '#48664f');
      }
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
      if (id === 'valko') fire(c, x + 17, y + 40, 0.8);
      if (id === 'hiidenkivi') animal(c, x + 5, y + 39, 0.63, true);
      c.fillStyle = '#843226';
      c.font = 'bold 22px serif';
      c.fillText('!', x + 48, y + 21);
    }
    if (i === s.box) {
      if (id === 'hirsi') {
        poly(c, '#788171', [
          [x + 14, y + 35],
          [x + 18, y + 20],
          [x + 35, y + 11],
          [x + 53, y + 22],
          [x + 55, y + 35],
        ]);
      } else if (id === 'ikkuna') {
        c.fillStyle = '#845439';
        c.beginPath();
        c.ellipse(x + 34, y + 29, 15, 12, 0, 0, 7);
        c.fill();
        c.fillRect(x + 26, y + 12, 16, 6);
      } else {
        c.fillStyle = '#82522e';
        c.fillRect(x + 21, y + 12, 31, 24);
        c.strokeStyle = '#f0c992';
        c.strokeRect(x + 24, y + 15, 25, 18);
      }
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
    if (i === s.at) {
      if ((id === 'valko' && s.step > 0) || id === 'pakkanen') animal(c, x + 5, y + 42, 0.6);
      figure(c, x + 35, y + 40, lead);
    }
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

// Small cut-paper foregrounds connect the landscape to the actual episode.
function animal(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  ox = false,
  coat = '#bca17c',
) {
  c.save();
  c.translate(x, y);
  c.scale(size, size);
  poly(c, coat, [
    [0, -22],
    [27, -24],
    [35, -39],
    [44, -35],
    [49, -29],
    [40, -26],
    [35, -8],
    [27, -8],
    [25, 0],
    [22, 0],
    [21, -10],
    [8, -10],
    [6, 0],
    [3, 0],
    [4, -14],
    [-2, -16],
  ]);
  poly(c, '#53463a', [
    [0, -22],
    [-7, -9],
    [-6, -27],
    [2, -25],
  ]);
  if (ox) {
    poly(c, '#f1d59d', [
      [37, -35],
      [30, -42],
      [38, -39],
      [42, -35],
      [48, -41],
      [46, -34],
    ]);
  } else {
    poly(c, '#51493d', [
      [28, -25],
      [34, -41],
      [39, -42],
      [36, -37],
      [32, -23],
    ]);
  }
  c.restore();
}
function fire(c: CanvasRenderingContext2D, x: number, y: number, size: number) {
  c.save();
  c.translate(x, y);
  c.scale(size, size);
  poly(c, '#ae4936', [
    [0, 0],
    [3, -24],
    [10, -13],
    [17, -41],
    [19, -23],
    [28, -30],
    [23, -7],
    [30, -13],
    [27, 0],
  ]);
  poly(c, '#f0a750', [
    [5, 0],
    [11, -17],
    [14, -9],
    [19, -25],
    [20, -8],
    [23, -12],
    [21, 0],
  ]);
  c.restore();
}
function indoors(c: CanvasRenderingContext2D, snow: boolean) {
  c.fillStyle = '#604d3b';
  c.fillRect(0, 0, 900, 300);
  for (let j = 0; j < 12; j++) {
    c.fillStyle = j % 2 ? '#7f6346' : '#84684b';
    c.fillRect(0, j * 20 + 1, 900, 18);
  }
  for (let i = 0; i < 3; i++) {
    const x = 85 + i * 284;
    c.fillStyle = '#493e32';
    c.fillRect(x - 9, 24, 164, 103);
    c.fillStyle = snow ? '#b8cdca' : '#d7c68e';
    c.fillRect(x, 31, 145, 86);
    spruce(c, x + 42, 117, 65, '#667b68');
    spruce(c, x + 72, 117, 46, '#748770');
    c.fillStyle = '#604d3b';
    c.fillRect(x + 69, 29, 6, 89);
    c.fillRect(x, 70, 145, 5);
  }
  poly(c, '#584838', [
    [0, 213],
    [900, 213],
    [900, 300],
    [0, 300],
  ]);
  for (let j = 0; j < 20; j++) {
    c.fillStyle = '#76624a';
    c.fillRect(j * 54, 228, 40, 2);
  }
}
function sceneArt(c: CanvasRenderingContext2D, place: Place, id: string, complete: boolean) {
  if (
    [
      'koulu',
      'ikkuna',
      'opettaja',
      'tupa',
      'jukolat',
      'yli-impivaara',
      'vuohenkalma',
      'kahvit',
      'joulu',
      'jouluoljet',
      'ending',
    ].includes(id)
  ) {
    indoors(c, ['joulu', 'jouluoljet', 'ending', 'opettaja'].includes(id));
    const winterFeast = id === 'joulu' || id === 'jouluoljet' || id === 'ending';
    if (winterFeast) {
      const r = rand(17);
      for (let i = 0; i < 220; i++) {
        const x = r() * 900,
          y = 225 + r() * 75;
        poly(c, '#bd9b5b', [
          [x, y],
          [x + 13, y - 4],
          [x + 2, y + 2],
        ]);
      }
    }
    if (id === 'vuohenkalma') {
      figure(c, 408, 213, 'Anna', 2.4);
      figure(c, 514, 216, 'Eero', 2.3);
      c.fillStyle = '#d9c491';
      c.beginPath();
      c.ellipse(431, 189, 19, 10, 0.4, 0, 7);
      c.fill();
    } else if (id === 'kahvit') {
      figure(c, 232, 218, 'Mikko', 1.9);
      figure(c, 355, 218, 'Aapo', 1.9);
      figure(c, 396, 219, 'Hinrika', 1.8);
      figure(c, 515, 218, 'Juhani', 1.9);
      figure(c, 555, 219, 'Venla', 1.85);
      figure(c, 655, 218, 'Aapeli', 1.8);
      c.fillStyle = '#b9793f';
      c.beginPath();
      c.ellipse(247, 181, 14, 7, -0.5, 0, 7);
      c.fill();
      poly(c, '#dfb47d', [
        [240, 183],
        [269, 159],
        [272, 158],
        [244, 185],
      ]);
      poly(c, '#d7c6a9', [
        [231, 163],
        [255, 186],
        [255, 189],
        [229, 164],
      ]);
    } else if (id === 'yli-impivaara') {
      figure(c, 275, 218, 'Tuomas', 2.2);
      figure(c, 378, 222, 'Emäntä', 1.9);
      figure(c, 445, 231, 'Tyttö', 1.2);
      figure(c, 484, 226, 'Tyttö', 1.35);
      figure(c, 592, 218, 'Kulkija', 1.9);
    } else if (id === 'jukolat') {
      for (const [i, n] of ['Venla', 'Juhani', 'Simeoni', 'Aapo', 'Hinrika'].entries())
        figure(c, 245 + 96 * i, 218, n, 1.9);
    } else {
      brothers.forEach((b, i) => figure(c, 140 + i * 96, 218 + (i % 2) * 4, b, 1.9));
    }
    if (id === 'jouluoljet' || id === 'ending') {
      for (const [i, n] of ['Venla', 'Anna', 'Ulla', 'Hinrika'].entries())
        figure(c, 192 + 148 * i, 198, n, 1.5);
      figure(c, 99, 273, 'Lapsi', 0.9);
      figure(c, 134, 274, 'Lapsi', 1.05);
      figure(c, 788, 276, 'Lapsi', 0.88);
    }
    poly(c, '#a67a4c', [
      [160, 200],
      [728, 200],
      [783, 224],
      [124, 224],
    ]);
    c.fillStyle = '#463d30';
    c.fillRect(150, 224, 17, 45);
    c.fillRect(735, 224, 17, 45);
    for (let i = 0; i < 5; i++) {
      const x = 205 + i * 117;
      if (id === 'koulu' || id === 'opettaja' || id === 'ikkuna') {
        poly(c, '#a24e3b', [
          [x, 202],
          [x + 30, 201],
          [x + 35, 210],
          [x + 1, 211],
        ]);
      } else {
        c.fillStyle = '#cfb48a';
        c.beginPath();
        c.ellipse(x, 205, 16, 6, 0, 0, 7);
        c.fill();
      }
    }
    if (winterFeast) {
      for (const x of [299, 621]) {
        c.fillStyle = '#f0daab';
        c.fillRect(x, 182, 5, 21);
        fire(c, x - 1, 182, 0.24);
      }
    }
    return;
  }
  if (id === 'valko') {
    cabin(c, 385, 250, 138, '#493f37');
    for (let i = 0; i < 5; i++) fire(c, 386 + i * 29, 216 - (i % 2) * 7, 1.15);
    animal(c, 560, 270, 1.05);
    figure(c, 627, 269, 'Lauri', 1.45);
    return;
  }
  if (place === 'rock') {
    for (let i = 0; i < 9; i++)
      animal(
        c,
        191 + i * 67,
        257 + (i % 3) * 12,
        0.63 + (i % 2) * 0.13,
        true,
        ['#6c5343', '#9b6b44', '#594737'][i % 3],
      );
    brothers.forEach((b, i) => figure(c, 565 + i * 19, 209 - Math.sin(i / 2) * 12, b, 0.72));
    return;
  }
  if (id === 'pakkanen' || id === 'muutto') {
    animal(c, 446, 269, 1.12, false, '#d7cbb0');
    if (id === 'muutto') {
      c.fillStyle = '#81583d';
      c.fillRect(369, 237, 53, 18);
      for (const x of [377, 414]) {
        c.beginPath();
        c.arc(x, 257, 8, 0, 7);
        c.fill();
      }
    }
  }
  if (id === 'savu') {
    if (complete) {
      fire(c, 463, 265, 0.65);
      brothers.slice(0, 6).forEach((b, i) => figure(c, 315 + i * 39, 264 + (i % 2) * 7, b, 0.76));
    } else {
      c.strokeStyle = '#92a59b';
      c.lineWidth = 5;
      c.beginPath();
      c.moveTo(559, 219);
      c.bezierCurveTo(523, 173, 605, 168, 569, 137);
      c.stroke();
    }
    figure(c, 254, 274, 'Äiti', 1.4);
    return;
  }
  if (place === 'field') {
    for (let row = 0; row < 5; row++) {
      poly(c, '#967c4f', [
        [row * 65, 300],
        [233 + row * 34, 247],
        [241 + row * 34, 247],
        [row * 65 + 12, 300],
      ]);
    }
  }
  if (id === 'kaski') for (let i = 0; i < 4; i++) fire(c, 289 + i * 37, 267 + (i % 2) * 9, 0.65);
  if (id === 'simeoni') figure(c, 459, 255, 'Simeoni', 0.8);
  if (id === 'cover' || id === 'kutsut' || id === 'pakkanen') {
    brothers.forEach((b, i) => figure(c, 215 + i * 37, 277 - Math.sin(i * 0.4) * 11, b, 1.05));
  } else if (id === 'muutto') figure(c, 505, 272, 'Tuomas', 1.25);
  else if (id === 'kurra') {
    figure(c, 305, 266, 'Eero', 1.3);
    figure(c, 613, 250, 'Juhani', 1.1);
    c.fillStyle = '#573f30';
    c.beginPath();
    c.ellipse(480, 237, 11, 4, -0.36, 0, 7);
    c.fill();
  }
}

export function performance(canvas: HTMLCanvasElement, id: string, clock: number) {
  if (canvas.width !== 900) {
    canvas.width = 900;
    canvas.height = 300;
  }
  const c = canvas.getContext('2d');
  if (!c) return;
  c.clearRect(0, 0, 900, 300);
  if (id === 'pakkanen') {
    for (let i = 0; i < 42; i++) {
      const x = (i * 67 + clock * 14) % 900,
        y = (i * 31 + clock * (8 + (i % 6))) % 300;
      c.fillStyle = '#fcf1d8ce';
      c.fillRect(x, y, 2, 2);
    }
  }
  if (id === 'valko' || id === 'kaski') {
    for (let i = 0; i < 21; i++) {
      const phase = (clock * 0.5 + i * 0.107) % 1;
      c.fillStyle = 'rgba(250,177,76,' + String(1 - phase) + ')';
      c.fillRect(
        (id === 'valko' ? 390 : 290) + (i % 5) * 30 + phase * 12,
        (id === 'valko' ? 190 : 245) - phase * 65,
        2.4,
        4,
      );
    }
  }
  if (['jouluoljet', 'ending', 'joulu'].includes(id)) {
    c.fillStyle = 'rgba(255,221,133,' + String(0.12 + Math.sin(clock * 4) * 0.06) + ')';
    for (const x of [299, 621]) {
      c.beginPath();
      c.ellipse(x + 3, 177, 17, 28, 0, 0, 7);
      c.fill();
    }
  }
  if (id === 'kahvit' || id === 'vuohenkalma') {
    const k = (clock * 0.53) % 1;
    c.globalAlpha = 1 - k;
    c.fillStyle = '#efdbac';
    c.font = '20px Georgia';
    c.fillText('♪', (id === 'kahvit' ? 241 : 414) + k * 18, 134 - k * 18);
    c.globalAlpha = 1;
  }
}
