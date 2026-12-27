let context = null;
let muted = false;

function playTone(frequency, duration, type = 'sine', volume = 0.15, delay = 0) {
  if (muted) return;
  context = context || new AudioContext();
  if (context.state === 'suspended') context.resume();

  const start = context.currentTime + delay;
  const oscillator = context.createOscillator();
  const gain = context.createGain();

  oscillator.type = type;
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(volume, start);
  gain.gain.exponentialRampToValueAtTime(0.001, start + duration);

  oscillator.connect(gain).connect(context.destination);
  oscillator.start(start);
  oscillator.stop(start + duration);
}

function playNotes(notes, gap, type, volume) {
  notes.forEach((note, index) => playTone(note, gap * 1.8, type, volume, index * gap));
}

export const sounds = {
  jump: () => playNotes([330, 494], 0.06, 'square', 0.06),
  coin: () => playNotes([988, 1319], 0.07, 'square', 0.07),
  diya: () => playNotes([523, 659, 784, 1047], 0.09, 'triangle', 0.18),
  stomp: () => playNotes([220, 147], 0.08, 'sawtooth', 0.12),
  hurt: () => playNotes([196, 131, 98], 0.1, 'sawtooth', 0.14),
  power: () => playNotes([440, 554, 659, 880], 0.07, 'sine', 0.18),
  win: () => playNotes([523, 659, 784, 659, 784, 1047], 0.16, 'triangle', 0.2),
};

const MELODY = [392, 440, 523, 440, 587, 523, 440, 392, 330, 392, 440, 392];
let step = 0;

export function playMusicNote() {
  playTone(MELODY[step % MELODY.length], 0.7, 'sine', 0.05);
  step += 1;
}

export function toggleMute() {
  muted = !muted;
  return muted;
}