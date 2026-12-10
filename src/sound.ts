let engine: AudioContext | undefined;
const active = new Set<OscillatorNode>();
export function play(
  notes: { hz: number; at: number; duration: number }[],
  volume: number,
  voice: 'music' | 'effect',
) {
  if (volume <= 0) return;
  try {
    engine ??= new AudioContext();
    void engine.resume().catch(() => {});
    const start = engine.currentTime + 0.012;
    for (const n of notes) {
      const osc = engine.createOscillator(),
        gain = engine.createGain(),
        t = start + n.at;
      osc.type = voice === 'music' ? 'sine' : 'triangle';
      osc.frequency.value = n.hz;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(
        Math.max(0.0002, volume * (voice === 'music' ? 0.16 : 0.085)),
        t + 0.018,
      );
      gain.gain.exponentialRampToValueAtTime(0.0001, t + n.duration);
      osc.connect(gain);
      gain.connect(engine.destination);
      active.add(osc);
      osc.onended = () => {
        active.delete(osc);
        osc.disconnect();
        gain.disconnect();
      };
      osc.start(t);
      osc.stop(t + n.duration + 0.01);
    }
  } catch {
    /* Playback may be unavailable. All cues also have visible equivalents. */
  }
}
export function ring(notes: number[], volume: number) {
  play(
    notes.map((hz, i) => ({ hz, at: i * 0.14, duration: 0.32 })),
    volume,
    'effect',
  );
}
export function hush() {
  for (const osc of active) {
    try {
      osc.stop();
    } catch {
      /* Already ended. */
    }
  }
  active.clear();
  if (engine) void engine.suspend().catch(() => {});
}
