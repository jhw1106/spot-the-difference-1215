// DOUBLETAKE entry point: input wiring, the frame loop, and screenshot
// presets (?shot=cover|title|select|reef|complete) used to photograph the
// game exactly as a player sees it.
'use strict';
(() => {
  const canvas = document.getElementById('board');
  const ctx = canvas.getContext('2d');
  const st = Engine.state;

  const actions = {
    play() {
      Sound.unlock(); Sound.pageTurn();
      const next = Math.min(st.unlocked - 1, Engine.SCENES.length - 1);
      const firstUnfinished = Engine.SCENES.findIndex((scene, i) =>
        i < st.unlocked && !st.best[scene.id]);
      Engine.startLevel(firstUnfinished === -1 ? next : firstUnfinished);
    },
    scenes() { Sound.click(); st.screen = 'select'; },
    help() { Sound.click(); st.screen = 'help'; },
    back() { Sound.click(); st.screen = 'title'; },
    startScene(index) { Sound.unlock(); Sound.pageTurn(); Engine.startLevel(index); },
    hint() { Engine.useHint(); },
    blink() { Engine.useBlink(); },
    pause() {
      if (st.screen !== 'play') return;
      st.paused = !st.paused;
      Sound.click();
    },
    restart() { Sound.pageTurn(); Engine.startLevel(st.sceneIndex); },
    next() {
      if (st.sceneIndex + 1 < Engine.SCENES.length) {
        Sound.pageTurn();
        Engine.startLevel(st.sceneIndex + 1);
      }
    },
    mute() { Sound.unlock(); Sound.toggleMute(); },
  };

  function toCanvas(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) * canvas.width / rect.width,
      y: (event.clientY - rect.top) * canvas.height / rect.height,
    };
  }

  canvas.addEventListener('pointermove', event => {
    const pos = toCanvas(event);
    Render.mouse.x = pos.x;
    Render.mouse.y = pos.y;
  });
  canvas.addEventListener('pointerdown', event => {
    event.preventDefault();
    Sound.unlock();
    const pos = toCanvas(event);
    Render.mouse.x = pos.x;
    Render.mouse.y = pos.y;
    Render.mouse.down = true;
    // Buttons first, topmost last-drawn wins.
    const list = Render.buttons();
    for (let i = list.length - 1; i >= 0; i--) {
      const btn = list[i];
      if (pos.x >= btn.x && pos.x <= btn.x + btn.w && pos.y >= btn.y && pos.y <= btn.y + btn.h) {
        if (btn.action) btn.action();
        return;
      }
    }
    if (st.screen !== 'play' || st.paused) return;
    for (let variant = 0; variant < 2; variant++) {
      const px = Render.PANEL_X[variant];
      if (pos.x >= px && pos.x <= px + Render.PANEL_W &&
          pos.y >= Render.PANEL_Y && pos.y <= Render.PANEL_Y + Render.PANEL_H) {
        Engine.clickScene(pos.x - px, pos.y - Render.PANEL_Y, variant);
        return;
      }
    }
  });
  window.addEventListener('pointerup', () => { Render.mouse.down = false; });

  window.addEventListener('keydown', event => {
    const key = event.key.toLowerCase();
    if (key === 'm') { actions.mute(); return; }
    if (st.screen === 'play') {
      if (key === 'h') Engine.useHint();
      else if (key === 'b') Engine.useBlink();
      else if (key === 'p' || key === ' ') { event.preventDefault(); actions.pause(); }
      else if (key === 'r') actions.restart();
      else if (key === 'escape') actions.scenes();
    } else if (st.screen === 'title' && (key === 'enter' || key === ' ')) {
      event.preventDefault(); actions.play();
    } else if (st.screen === 'select') {
      const n = Number(key);
      if (n >= 1 && n <= Engine.SCENES.length && n <= st.unlocked) actions.startScene(n - 1);
      else if (key === 'escape') actions.back();
    } else if ((st.screen === 'complete' || st.screen === 'failed') && key === 'enter') {
      if (st.screen === 'complete' && st.sceneIndex + 1 < Engine.SCENES.length) actions.next();
      else actions.restart();
    } else if (st.screen === 'help' && key === 'escape') {
      actions.back();
    }
  });

  // Screenshot presets: honest mid-game states, nothing saved.
  function applyShotPreset(name) {
    if (name === 'cover') {
      Engine.startLevel(3); // Garden Tea
      st.found = new Set(['bird', 'stripe', 'cupcake', 'cushion', 'can']);
      st.score = 1480; st.streak = 3; st.bestStreak = 3;
      st.timeLeft = 121; st.elapsed = 74; st.hintsLeft = 2; st.hintsUsed = 1;
      st.hintId = 'hat';
      st.hintUntil = performance.now() + 60000;
      Engine.say('Found: a coral watering can. 3 to go — a hint shimmers…');
      Render.mouse.x = Render.PANEL_X[1] + 418;
      Render.mouse.y = Render.PANEL_Y + 326;
    } else if (name === 'reef') {
      Engine.startLevel(5); // The Quiet Reef
      st.found = new Set(['jelly', 'stripe', 'clam', 'starfish']);
      st.score = 1120; st.streak = 2;
      st.timeLeft = 164; st.elapsed = 76;
      Engine.say('Found: the clam holds a pearl. 6 to go.');
    } else if (name === 'select') {
      st.screen = 'select';
      st.unlocked = Engine.SCENES.length;
      st.best = {
        harbour: { score: 2310, stars: 3, time: 84 },
        bookshop: { score: 2480, stars: 3, time: 97 },
        camp: { score: 2650, stars: 2, time: 121 },
        garden: { score: 2890, stars: 2, time: 133 },
        rooftops: { score: 3120, stars: 1, time: 158 },
      };
    } else if (name === 'complete') {
      Engine.startLevel(1);
      st.found = new Set(Engine.scene().diffs.map(diff => diff.id));
      st.score = 1620; st.timeLeft = 68; st.elapsed = 97; st.misses = 1;
      st.bonusBreakdown = { timeBonus: 680, cleanBonus: 150, noHintBonus: 250 };
      st.finalScore = 2700; st.stars = 3;
      st.screen = 'complete';
      Engine.update(0); // seeds confetti state via complete path below
      st.confetti = [];
      const colours = ['#ffd94d', '#e87aa0', '#7ac9b8', '#a8c8ff', '#f28c5a'];
      for (let i = 0; i < 130; i++) {
        st.confetti.push({
          x: (i * 173) % 1280, y: (i * 97) % 640,
          vx: 0, vy: 60 + (i % 5) * 22, w: 7 + (i % 4) * 2, h: 10 + (i % 3) * 3,
          rot: i * 0.7, vr: 1.5, colour: colours[i % colours.length],
        });
      }
    } else if (name === 'title') {
      st.screen = 'title';
    }
  }
  const shot = new URLSearchParams(location.search).get('shot');
  if (shot) applyShotPreset(shot);

  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    Engine.update(dt);
    Render.draw(ctx, now, actions);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  // Small read-only handle for automated play-testing.
  window.DOUBLETAKE = {
    state() {
      return {
        screen: st.screen,
        scene: Engine.scene().id,
        found: [...st.found],
        remaining: Engine.remaining(),
        score: st.score,
        timeLeft: Math.round(st.timeLeft),
        hintsLeft: st.hintsLeft,
        unlocked: st.unlocked,
      };
    },
    buttons() {
      return Render.buttons().map(btn => ({
        id: btn.id, x: btn.x, y: btn.y, w: btn.w, h: btn.h, label: btn.label,
      }));
    },
    diffs() {
      return Engine.scene().diffs.map(diff => ({ id: diff.id, x: diff.x, y: diff.y, r: diff.r }));
    },
    panels: { x: Render.PANEL_X, y: Render.PANEL_Y },
  };
})();
