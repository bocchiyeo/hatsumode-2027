/**
 * Procedural Web Audio synthesizer for shrine foley sounds:
 * wooden omikuji box rattle, bamboo stick slide, soft suzu bell chime,
 * paper unfold rustle, and Musubidokoro knot tie.
 * Zero external audio assets required.
 */

let sharedCtx: AudioContext | null = null;
let muted = false;

function getCtx(): AudioContext | null {
  if (muted || typeof window === 'undefined') return null;
  const AudioCtor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtor) return null;
  if (!sharedCtx) {
    sharedCtx = new AudioCtor();
  }
  if (sharedCtx.state === 'suspended') {
    sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

export function setAudioMuted(nextMuted: boolean): void {
  muted = nextMuted;
}

export function isAudioMuted(): boolean {
  return muted;
}

/** Wooden cylinder rattle with dry bamboo taps inside */
export function playShakeTick(): void {
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime;
  for (let i = 0; i < 3; i++) {
    const t = now + i * 0.055;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'triangle';
    const baseFreq = 310 + Math.random() * 210;
    osc.frequency.setValueAtTime(baseFreq, t);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.45, t + 0.045);

    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(900 + Math.random() * 500, t);
    filter.Q.value = 3.2;

    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(0.11, t + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.065);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.07);
  }
}

/** Crisp bamboo stick sliding out of wooden tube */
export function playStickDraw(): void {
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime;
  const bufferSize = Math.floor(ctx.sampleRate * 0.22);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(1600, now);
  filter.frequency.exponentialRampToValueAtTime(2800, now + 0.18);
  filter.Q.value = 2.6;

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.12, now + 0.04);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  noise.start(now);

  // Subtle wood clack at end
  const osc = ctx.createOscillator();
  const oGain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(640, now + 0.16);
  osc.frequency.exponentialRampToValueAtTime(280, now + 0.24);
  oGain.gain.setValueAtTime(0.001, now + 0.16);
  oGain.gain.linearRampToValueAtTime(0.09, now + 0.17);
  oGain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
  osc.connect(oGain);
  oGain.connect(ctx.destination);
  osc.start(now + 0.16);
  osc.stop(now + 0.27);
}

/** Bright gentle shrine bell (suzu) chime on slip reveal */
export function playSuzuChime(): void {
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime;
  const partials = [
    { freq: 880, amp: 0.065, dur: 1.4 },
    { freq: 1318.5, amp: 0.045, dur: 1.15 },
    { freq: 1760, amp: 0.025, dur: 0.9 },
    { freq: 2637, amp: 0.015, dur: 0.65 },
  ];

  for (const p of partials) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(p.freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(p.amp, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + p.dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + p.dur + 0.05);
  }
}

/** Soft paper fold / tie knot whisper */
export function playTieKnot(): void {
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime;
  const bufferSize = Math.floor(ctx.sampleRate * 0.14);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    const env = Math.sin((i / bufferSize) * Math.PI);
    data[i] = (Math.random() * 2 - 1) * env;
  }
  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'highpass';
  filter.frequency.value = 1800;

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.06, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  noise.start(now);
}
