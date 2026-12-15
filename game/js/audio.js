// DOUBLETAKE sound: every effect is synthesised with WebAudio, no samples.
// A soft marimba-ish palette suits the picture-book scenes: finds chime up
// a pentatonic ladder with the streak, misses thud low, hints shimmer.
'use strict';
const Sound = (() => {
  let ctx = null;
  let master = null;
  let muted = false;
  try { muted = localStorage.getItem('doubletake-muted') === '1'; } catch (e) { /* private mode */ }

  function ensure() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return true; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = muted ? 0 : 0.5;
    master.connect(ctx.destination);
    return true;
  }

  // One struck note: sine fundamental + a quiet octave, fast attack, long tail.
  function note(freq, at, dur, vol, type) {
    const t = ctx.currentTime + at;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(vol, t + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(gain); gain.connect(master);
    osc.start(t); osc.stop(t + dur + 0.05);
    const harm = ctx.createOscillator();
    const hg = ctx.createGain();
    harm.type = 'triangle';
    harm.frequency.setValueAtTime(freq * 2, t);
    hg.gain.setValueAtTime(vol * 0.28, t);
    hg.gain.exponentialRampToValueAtTime(0.0001, t + dur * 0.55);
    harm.connect(hg); hg.connect(master);
    harm.start(t); harm.stop(t + dur * 0.6);
  }

  // Filtered noise burst for paper / splash textures.
  function noise(at, dur, vol, cutoff) {
    const t = ctx.currentTime + at;
    const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ctx.createBufferSource(); src.buffer = buf;
    const filt = ctx.createBiquadFilter();
    filt.type = 'lowpass'; filt.frequency.value = cutoff;
    const gain = ctx.createGain(); gain.gain.value = vol;
    src.connect(filt); filt.connect(gain); gain.connect(master);
    src.start(t);
  }

  const LADDER = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51, 1567.98, 1760.0];

  // A slow, quiet pad underneath everything: four chords, one every four
  // seconds, with a sparse music-box note on top. Starts on first unlock.
  let musicTimer = null;
  let chordIndex = 0;
  const CHORDS = [
    [220.0, 261.63, 329.63],   // A minor
    [174.61, 220.0, 261.63],   // F major
    [196.0, 246.94, 293.66],   // G major
    [164.81, 196.0, 246.94],   // E minor
  ];
  function playChord() {
    if (!ctx) return;
    const chord = CHORDS[chordIndex % CHORDS.length];
    chordIndex += 1;
    for (const freq of chord) note(freq, 0, 4.4, 0.028, 'triangle');
    if (Math.random() < 0.75) {
      const top = LADDER[Math.floor(Math.random() * 6)];
      note(top, 1.1 + Math.random() * 1.6, 1.6, 0.022);
    }
  }
  function startMusic() {
    if (musicTimer || !ctx) return;
    playChord();
    musicTimer = setInterval(playChord, 4000);
  }

  return {
    unlock() { if (ensure()) startMusic(); },
    isMuted() { return muted; },
    toggleMute() {
      muted = !muted;
      try { localStorage.setItem('doubletake-muted', muted ? '1' : '0'); } catch (e) { /* ignore */ }
      if (master) master.gain.value = muted ? 0 : 0.5;
      return muted;
    },
    click() { if (ensure()) note(740, 0, 0.12, 0.10, 'triangle'); },
    // Find chime climbs the ladder with the current streak.
    found(streak) {
      if (!ensure()) return;
      const base = LADDER[Math.min(streak, LADDER.length - 1)];
      note(base, 0, 0.55, 0.20);
      note(base * 1.5, 0.07, 0.5, 0.12);
      noise(0, 0.08, 0.05, 5200);
    },
    miss() {
      if (!ensure()) return;
      note(146.83, 0, 0.28, 0.16, 'triangle');
      note(110, 0.02, 0.32, 0.12, 'sine');
      noise(0, 0.12, 0.06, 700);
    },
    hint() {
      if (!ensure()) return;
      [1567.98, 2093, 2637].forEach((f, i) => note(f, i * 0.09, 0.4, 0.07));
    },
    tick() { if (ensure()) note(1174.66, 0, 0.07, 0.05, 'square'); },
    pageTurn() { if (ensure()) noise(0, 0.22, 0.10, 2600); },
    win() {
      if (!ensure()) return;
      [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.51].forEach((f, i) =>
        note(f, i * 0.11, 0.7, 0.16));
      noise(0.1, 0.5, 0.04, 6000);
    },
    lose() {
      if (!ensure()) return;
      [392, 349.23, 311.13, 261.63].forEach((f, i) => note(f, i * 0.17, 0.55, 0.13, 'triangle'));
    },
    star(i) { if (ensure()) note(LADDER[4 + i], 0, 0.6, 0.18); },
  };
})();
