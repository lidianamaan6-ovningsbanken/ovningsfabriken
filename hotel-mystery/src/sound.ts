// Enkla ljudeffekter som syntetiseras i webbläsaren. Inga ljudfiler behövs.
let ctx: AudioContext | null = null;

const audio = () => {
  if (!ctx) ctx = new AudioContext();
  return ctx;
};

function tone(freq: number, start: number, dur: number, type: OscillatorType, gain: number) {
  const c = audio();
  const t0 = c.currentTime + start;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(c.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

const safe = (fn: () => void) => {
  try {
    fn();
  } catch {
    // Ljud är ett tillägg. Spelet fungerar utan det.
  }
};

export const sfx = {
  correct: () =>
    safe(() => {
      [523, 659, 784].forEach((f, i) => tone(f, i * 0.09, 0.35, 'sine', 0.2));
    }),
  wrong: () => safe(() => tone(170, 0, 0.3, 'sawtooth', 0.06)),
  click: () => safe(() => tone(880, 0, 0.05, 'square', 0.02)),
  unlock: () =>
    safe(() => {
      [392, 523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.7, 'triangle', 0.22));
    }),
};
