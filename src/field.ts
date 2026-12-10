import type { Field } from './story';
export const width = 9;
export type Walk = {
  at: number;
  box: number;
  step: number;
  turn: number;
  cold: number;
  done: boolean;
  lost: boolean;
  note: string;
};
export function begin(f: Field): Walk {
  const tiles = f.rows.join('');
  return {
    at: tiles.indexOf('@'),
    box: tiles.indexOf('$'),
    step: 0,
    turn: 0,
    cold: 0,
    done: false,
    lost: false,
    note: '',
  };
}
export function distance(a: number, b: number) {
  return (
    Math.abs((a % width) - (b % width)) + Math.abs(Math.floor(a / width) - Math.floor(b / width))
  );
}
export function target(f: Field, s: Walk) {
  return f.rows.join('').indexOf(String(s.step + 1));
}
export function danger(f: Field, turn: number) {
  const route = [...f.rows.join('')].flatMap((t, i) => (t === '~' ? [i] : []));
  if (!route.length) return -1;
  return route[turn % route.length] ?? -1;
}
export function walk(f: Field, s: Walk, key: string, assist: boolean): Walk {
  if (s.done || s.lost) return s;
  const t = target(f, s),
    tiles = f.rows.join('');
  if (key === 'use') {
    if (f.rule === 'relay' && s.at !== t)
      return { ...s, cold: 0, note: 'Ratsastajat vaihtuvat. Levänneet pääsevät taas juoksuun.' };
    if ((f.rule === 'haul' ? s.box : s.at) !== t)
      return {
        ...s,
        note:
          f.rule === 'haul'
            ? 'Työnnä kuorma merkitylle paikalle.'
            : f.rule === 'track'
              ? signal(f, s, assist)
              : 'Mene ensin merkin kohdalle.',
      };
    const step = s.step + 1;
    return {
      ...s,
      step,
      done: step === f.clues.length,
      note: f.clues[s.step]?.found ?? '',
      cold: 0,
    };
  }
  const delta: Record<string, number> = { left: -1, right: 1, up: -width, down: width };
  const offset = delta[key];
  if (offset === undefined) return s;
  const at = s.at + offset;
  if (at < 0 || at >= tiles.length || distance(s.at, at) !== 1 || tiles[at] === '#')
    return { ...s, note: 'Siitä ei pääse. Kierrä este.' };
  let box = s.box;
  if (at === box) {
    const next = box + offset;
    if (next < 0 || next >= tiles.length || distance(box, next) !== 1 || tiles[next] === '#')
      return { ...s, note: 'Kuorma ottaa kiinni. Lähesty toiselta sivulta.' };
    box = next;
  }
  const turn = s.turn + 1,
    cold = s.cold + 1;
  if (!assist && (at === danger(f, turn) || (f.rule === 'relay' && cold > 5)))
    return {
      ...s,
      at,
      box,
      turn,
      cold,
      lost: true,
      note:
        f.rule === 'relay'
          ? 'Juoksijan jalat kangistuvat. Kokeile vaihtaa ratsastajia matkalla.'
          : (f.hazard ?? 'Tie') + ' sulkee tien. Tarkkaile seuraavaa askelta.',
    };
  return { ...s, at, box, turn, cold, note: '' };
}
export function signal(f: Field, s: Walk, assist = false) {
  const dest = target(f, s),
    d = distance(dest, s.at),
    label = f.clues[s.step]?.label ?? '';
  if (d === 0) return label + ' on tässä. Tutki paikkaa.';
  if (!assist) {
    const bands = [
      [
        'Latvojen ylle kohoaa sininen juova.',
        'Savu kaartuu kuusten välissä.',
        'Tuhka tuoksuu jo polulla.',
      ],
      [
        'Kaukana joku hyräilee.',
        'Sävel erottuu metsän huminasta.',
        'Äiti tuntee jo poikansa äänen.',
      ],
      [
        'Metsä vastaa vaimealla kumulla.',
        'Kivi kumahtaa kuusikon takana.',
        'Tuomaan pauke tuntuu jaloissa.',
      ],
    ];
    return (bands[s.step] ?? bands[0]!)[d < 3 ? 2 : d < 5 ? 1 : 0]!;
  }
  const x = (dest % width) - (s.at % width),
    y = Math.floor(dest / width) - Math.floor(s.at / width);
  return (
    label +
    ' · ' +
    (d < 3 ? 'lähellä' : 'kauempana') +
    ' ' +
    [y < 0 ? 'pohjoisessa' : y > 0 ? 'etelässä' : '', x < 0 ? 'lännessä' : x > 0 ? 'idässä' : '']
      .filter(Boolean)
      .join(' ja ') +
    '.'
  );
}
