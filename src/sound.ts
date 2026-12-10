let engine: AudioContext | undefined;
export function ring(notes: number[], volume: number) {
  if (volume <= 0) return;
  try {
    engine ??= new AudioContext();
    void engine.resume().catch(() => {});
    const now = engine.currentTime;
    notes.forEach((note, i) => {
      const osc = engine!.createOscillator(),
        gain = engine!.createGain(),
        t = now + 0.14 * i;
      osc.type = 'triangle';
      osc.frequency.value = note;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, volume * 0.09), t + 0.016);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.32);
      osc.connect(gain);
      gain.connect(engine!.destination);
      osc.start(t);
      osc.stop(t + 0.34);
    });
  } catch {
    /* Audio is optional on devices without Web Audio. */
  }
}
export function hush() {
  if (engine) void engine.suspend().catch(() => {});
}
