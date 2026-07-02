let audioContext = null;
let enabled = true;

function init() {
  if (!audioContext && typeof window !== 'undefined') {
    try {
      audioContext = new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) {}
  }
  return audioContext;
}

export function setSoundEnabled(val) { enabled = val; }
export function isSoundEnabled() { return enabled; }

function tone(freq, duration, type = 'sine', volume = 0.08) {
  if (!enabled) return;
  const ctx = init();
  if (!ctx) return;
  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch (e) {}
}

export function playClick() { tone(800, 0.05, 'square', 0.04); }
export function playHover() { tone(1200, 0.02, 'sine', 0.02); }
export function playSuccess() {
  tone(523, 0.08, 'sine', 0.06);
  setTimeout(() => tone(659, 0.08, 'sine', 0.06), 70);
  setTimeout(() => tone(784, 0.12, 'sine', 0.06), 140);
}
export function playError() { tone(200, 0.2, 'sawtooth', 0.05); }
export function playBoot() {
  tone(330, 0.1, 'sine', 0.06);
  setTimeout(() => tone(440, 0.1, 'sine', 0.06), 100);
  setTimeout(() => tone(554, 0.1, 'sine', 0.06), 200);
  setTimeout(() => tone(659, 0.2, 'sine', 0.06), 300);
}
export function playSend() { tone(600, 0.08, 'sine', 0.05); }