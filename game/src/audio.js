// The Keeper's Last Light — audio: tiny sounds synthesized with WebAudio.
// No audio files, no network: a click, a chime for a solved puzzle, a low
// swell for the ending. Sound starts only after the player's first gesture.

let audioContext = null;

export function ensureAudio() {
  if (audioContext) return audioContext;
  try {
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return null;
    audioContext = new Ctor();
  } catch (err) {
    audioContext = null;
  }
  return audioContext;
}

function playTone(freq, seconds, type, gainValue, delaySeconds) {
  const ctx = ensureAudio();
  if (!ctx) return;
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  const start = ctx.currentTime + (delaySeconds || 0);
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  oscillator.type = type || 'sine';
  oscillator.frequency.setValueAtTime(freq, start);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(gainValue || 0.12, start + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + seconds);
  oscillator.connect(gain);
  gain.connect(ctx.destination);
  oscillator.start(start);
  oscillator.stop(start + seconds + 0.05);
}

export function playClick() {
  playTone(660, 0.08, 'triangle', 0.08, 0);
}

export function playPickup() {
  playTone(520, 0.12, 'sine', 0.1, 0);
  playTone(780, 0.16, 'sine', 0.1, 0.09);
}

export function playSpark() {
  playTone(1180, 0.1, 'square', 0.05, 0);
  playTone(880, 0.18, 'triangle', 0.1, 0.07);
  playTone(1320, 0.22, 'sine', 0.1, 0.14);
}

export function playUnlock() {
  playTone(392, 0.16, 'triangle', 0.11, 0);
  playTone(523, 0.16, 'triangle', 0.11, 0.12);
  playTone(659, 0.28, 'triangle', 0.11, 0.24);
}

export function playWinSwell() {
  playTone(262, 0.9, 'sine', 0.1, 0);
  playTone(330, 0.9, 'sine', 0.1, 0.15);
  playTone(392, 1.1, 'sine', 0.1, 0.3);
  playTone(523, 1.4, 'sine', 0.12, 0.45);
}
