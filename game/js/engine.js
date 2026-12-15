// DOUBLETAKE engine: game state, scoring, timer, hints and saved progress.
// Rendering and input live elsewhere; this file only decides what is true.
'use strict';
const Engine = (() => {
  const SCENES = [...ScenesA, ...ScenesB];
  const SAVE_KEY = 'doubletake-progress-v1';

  const state = {
    screen: 'title',        // title | select | play | complete | failed | help
    sceneIndex: 0,
    found: new Set(),       // diff ids found this attempt
    score: 0,
    streak: 0,
    bestStreak: 0,
    misses: 0,
    hintsLeft: 3,
    hintsUsed: 0,
    blinkCharges: 2,
    blinkUntil: 0,
    timeLeft: 0,
    timeTotal: 0,
    elapsed: 0,
    lastFindAt: 0,
    message: '',
    messageAt: 0,
    hintId: null,           // diff id currently being hinted
    hintUntil: 0,
    shakeUntil: 0,
    flashMiss: null,        // {x, y, panel, until} in scene coords
    rings: [],              // expanding find rings {x, y, born, panel}
    floaters: [],           // rising score text {x, y, text, born, colour, panel}
    confetti: [],
    stars: 0,
    finalScore: 0,
    unlocked: 1,
    best: {},               // sceneId -> {score, stars, time}
    paused: false,
    tickSecond: -1,
  };

  function load() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return;
      const data = JSON.parse(raw);
      if (Number.isInteger(data.unlocked)) state.unlocked = Math.min(SCENES.length, Math.max(1, data.unlocked));
      if (data.best && typeof data.best === 'object') state.best = data.best;
    } catch (e) { /* fresh start */ }
  }
  function save() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify({ unlocked: state.unlocked, best: state.best }));
    } catch (e) { /* storage unavailable */ }
  }
  load();

  function scene() { return SCENES[state.sceneIndex]; }
  function remaining() { return scene().diffs.length - state.found.size; }

  function startLevel(index) {
    state.sceneIndex = index;
    const sc = scene();
    state.found = new Set();
    state.score = 0;
    state.streak = 0;
    state.bestStreak = 0;
    state.misses = 0;
    state.hintsLeft = 3;
    state.hintsUsed = 0;
    state.blinkCharges = 2;
    state.blinkUntil = 0;
    state.timeTotal = sc.time;
    state.timeLeft = sc.time;
    state.elapsed = 0;
    state.lastFindAt = 0;
    state.hintId = null;
    state.flashMiss = null;
    state.rings = [];
    state.floaters = [];
    state.confetti = [];
    state.paused = false;
    state.tickSecond = -1;
    state.screen = 'play';
    say(`${sc.title} — find ${sc.diffs.length} differences. Click either picture.`);
  }

  function say(text) {
    state.message = text;
    state.messageAt = performance.now();
  }

  // A click in scene coordinates on either panel. Returns 'found'|'miss'|'done'.
  function clickScene(x, y, panel) {
    if (state.screen !== 'play' || state.paused) return 'ignored';
    const now = performance.now();
    const sc = scene();
    // Nearest unfound difference within its radius wins.
    let bestDiff = null, bestDist = Infinity;
    for (const diff of sc.diffs) {
      if (state.found.has(diff.id)) continue;
      const dist = Math.hypot(x - diff.x, y - diff.y);
      if (dist <= diff.r && dist < bestDist) { bestDiff = diff; bestDist = dist; }
    }
    if (bestDiff) {
      state.found.add(bestDiff.id);
      const sinceFind = state.elapsed - state.lastFindAt;
      state.lastFindAt = state.elapsed;
      state.streak += 1;
      state.bestStreak = Math.max(state.bestStreak, state.streak);
      const precision = Math.round(60 * (1 - bestDist / bestDiff.r));
      const speed = sinceFind < 6 ? 80 : sinceFind < 12 ? 40 : sinceFind < 20 ? 15 : 0;
      const streakBonus = Math.min(120, (state.streak - 1) * 30);
      const gained = 200 + precision + speed + streakBonus;
      state.score += gained;
      if (state.hintId === bestDiff.id) state.hintId = null;
      state.rings.push({ x: bestDiff.x, y: bestDiff.y, born: now, panel: 0 });
      state.rings.push({ x: bestDiff.x, y: bestDiff.y, born: now, panel: 1 });
      state.floaters.push({
        x: bestDiff.x, y: bestDiff.y - 34, text: `+${gained}`, born: now,
        colour: '#ffe9a3', panel,
      });
      Sound.found(state.streak);
      if (remaining() === 0) { completeLevel(); return 'done'; }
      say(`Found: ${bestDiff.label}. ${remaining()} to go.`);
      return 'found';
    }
    // Clicking an already-found difference is a gentle no-op, not a miss.
    for (const diff of sc.diffs) {
      if (state.found.has(diff.id) && Math.hypot(x - diff.x, y - diff.y) <= diff.r) {
        say(`Already found: ${diff.label}.`);
        return 'ignored';
      }
    }
    state.misses += 1;
    state.streak = 0;
    state.score = Math.max(0, state.score - 75);
    state.timeLeft = Math.max(0, state.timeLeft - 5);
    state.shakeUntil = now + 320;
    state.flashMiss = { x, y, panel, until: now + 650 };
    state.floaters.push({ x, y: y - 26, text: '-75 · -5s', born: now, colour: '#ff9e8a', panel });
    Sound.miss();
    say('Not there. Five seconds gone — look again, slowly.');
    if (state.timeLeft <= 0) failLevel();
    return 'miss';
  }

  function useHint() {
    if (state.screen !== 'play' || state.paused) return false;
    if (state.hintsLeft <= 0) { say('No hints left in this scene.'); return false; }
    const left = scene().diffs.filter(diff => !state.found.has(diff.id));
    if (!left.length) return false;
    const pick = left[Math.floor(Math.random() * left.length)];
    state.hintsLeft -= 1;
    state.hintsUsed += 1;
    state.score = Math.max(0, state.score - 150);
    state.hintId = pick.id;
    state.hintUntil = performance.now() + 2600;
    Sound.hint();
    say('A shimmer marks the neighbourhood of one difference. (-150)');
    return true;
  }

  // Blink comparator: the twin flickers over the original for a moment, so
  // changed spots seem to jump. Two charges per scene keeps it a treat,
  // not a solution.
  function useBlink() {
    if (state.screen !== 'play' || state.paused) return false;
    if (state.blinkCharges <= 0) { say('No blinks left in this scene.'); return false; }
    state.blinkCharges -= 1;
    state.blinkUntil = performance.now() + 1800;
    Sound.hint();
    say('Blink! Watch the original — whatever jumps has changed.');
    return true;
  }

  function completeLevel() {
    const timeBonus = Math.round(state.timeLeft) * 10;
    const cleanBonus = state.misses === 0 ? 400 : state.misses <= 2 ? 150 : 0;
    const noHintBonus = state.hintsUsed === 0 ? 250 : 0;
    state.finalScore = state.score + timeBonus + cleanBonus + noHintBonus;
    state.bonusBreakdown = { timeBonus, cleanBonus, noHintBonus };
    const frac = state.timeLeft / state.timeTotal;
    state.stars = frac > 0.42 && state.misses <= 2 ? 3 : frac > 0.18 ? 2 : 1;
    const sc = scene();
    const prev = state.best[sc.id];
    if (!prev || state.finalScore > prev.score) {
      state.best[sc.id] = {
        score: state.finalScore,
        stars: Math.max(state.stars, prev ? prev.stars : 0),
        time: Math.round(state.elapsed),
      };
    }
    state.unlocked = Math.max(state.unlocked, Math.min(SCENES.length, state.sceneIndex + 2));
    save();
    state.screen = 'complete';
    burstConfetti();
    Sound.win();
  }

  function failLevel() {
    state.screen = 'failed';
    Sound.lose();
  }

  function burstConfetti() {
    const colours = ['#ffd94d', '#e87aa0', '#7ac9b8', '#a8c8ff', '#f28c5a', '#c9b8f2'];
    state.confetti = [];
    for (let i = 0; i < 150; i++) {
      state.confetti.push({
        x: Math.random() * 1280, y: -30 - Math.random() * 320,
        vx: (Math.random() - 0.5) * 70, vy: 90 + Math.random() * 150,
        w: 6 + Math.random() * 7, h: 9 + Math.random() * 9,
        rot: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 7,
        colour: colours[i % colours.length],
      });
    }
  }

  // Advance clocks and transient effects. dt in seconds.
  function update(dt) {
    const now = performance.now();
    state.rings = state.rings.filter(ring => now - ring.born < 900);
    state.floaters = state.floaters.filter(fl => now - fl.born < 1400);
    if (state.flashMiss && now > state.flashMiss.until) state.flashMiss = null;
    if (state.hintId && now > state.hintUntil) state.hintId = null;
    if (state.screen === 'complete') {
      for (const piece of state.confetti) {
        piece.x += piece.vx * dt;
        piece.y += piece.vy * dt;
        piece.rot += piece.vr * dt;
        if (piece.y > 760) { piece.y = -24; piece.x = Math.random() * 1280; }
      }
    }
    if (state.screen !== 'play' || state.paused) return;
    state.elapsed += dt;
    state.timeLeft = Math.max(0, state.timeLeft - dt);
    const whole = Math.ceil(state.timeLeft);
    if (whole <= 10 && whole > 0 && whole !== state.tickSecond) {
      state.tickSecond = whole;
      Sound.tick();
    }
    if (state.timeLeft <= 0) failLevel();
  }

  function totalStars() {
    return SCENES.reduce((sum, sc) => sum + (state.best[sc.id] ? state.best[sc.id].stars : 0), 0);
  }

  return { SCENES, state, scene, remaining, startLevel, clickScene, useHint, useBlink,
           update, say, totalStars, save };
})();
