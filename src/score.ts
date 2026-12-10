import type { Place } from './story';
import { play } from './sound';
// Original five-note material. A descending answer in winter gives way to
// two voices in the gathering. These tunes are not historical hymn settings.
const scales: Record<Place, number[]> = {
  forest: [62, 65, 67, 69, 67],
  farm: [62, 64, 67, 69, 67],
  road: [62, 67, 69, 72, 69],
  winter: [69, 67, 65, 62, 57],
  night: [62, 57, 60, 65, 62],
  rock: [57, 62, 63, 60, 57],
  field: [62, 65, 69, 72, 74],
  feast: [62, 67, 69, 74, 72, 69, 67, 62],
};
export function motif(place: Place, volume: number, lullaby = false) {
  const notes = lullaby ? [69, 67, 65, 62, 64, 62] : scales[place];
  const beat = lullaby ? 0.42 : place === 'feast' ? 0.27 : 0.22;
  play(
    notes.map((n, i) => ({ hz: 440 * 2 ** ((n - 69) / 12), at: i * beat, duration: beat * 2.15 })),
    volume,
    'music',
  );
  if (place === 'feast')
    play(
      [
        { hz: 146.83, at: 0, duration: 1.55 },
        { hz: 196, at: 1.1, duration: 1.2 },
      ],
      volume * 0.45,
      'music',
    );
}
