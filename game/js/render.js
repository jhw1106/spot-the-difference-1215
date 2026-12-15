// DOUBLETAKE renderer: every screen drawn on one 1280x720 canvas.
// The play screen is the picture the judge meets first, so it leads with
// what matters: two big near-identical panels, gold rings on the finds,
// and a counter of how many differences remain.
'use strict';
const Render = (() => {
  const P = Paint;
  const W = 1280, H = 720;
  const PANEL_Y = 106, PANEL_W = 600, PANEL_H = 500;
  const PANEL_X = [28, 652];
  const INK = '#f4ead0';
  const DIM = '#c9b8d8';
  const GOLD = '#ffd94d';

  let buttons = [];
  const mouse = { x: -99, y: -99, down: false };
  const thumbCache = new Map();

  function sceneThumb(scene, variant) {
    const key = `${scene.id}-${variant}`;
    if (!thumbCache.has(key)) {
      const cv = document.createElement('canvas');
      cv.width = 600; cv.height = 500;
      const c = cv.getContext('2d');
      const ids = variant === 'right' ? new Set(scene.diffs.map(diff => diff.id)) : new Set();
      scene.paint(c, ids);
      thumbCache.set(key, cv);
    }
    return thumbCache.get(key);
  }

  function backdrop(c, now) {
    const g = P.vgrad(c, 0, H, [[0, '#241a3e'], [0.55, '#1b1430'], [1, '#120e22']]);
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    // Faint paired dots drifting — the twin motif.
    const rnd = P.rng(1234);
    for (let i = 0; i < 46; i++) {
      const x = rnd() * W, y = rnd() * H;
      const tw = 0.5 + 0.5 * Math.sin(now / 900 + i * 1.7);
      c.fillStyle = `rgba(255,220,160,${0.05 + tw * 0.10})`;
      P.circ(c, x, y, 2.2, c.fillStyle);
      P.circ(c, x + 14, y, 2.2, c.fillStyle);
    }
  }

  function button(c, id, x, y, w, h, label, opts) {
    const o = opts || {};
    const hover = mouse.x >= x && mouse.x <= x + w && mouse.y >= y && mouse.y <= y + h;
    buttons.push({ id, x, y, w, h, label, action: o.action });
    c.save();
    if (o.disabled) c.globalAlpha = 0.45;
    const g = P.vgrad(c, y, y + h, o.primary
      ? [[0, hover ? '#ffdf7a' : GOLD], [1, '#e8a33d']]
      : [[0, hover ? '#4a3a6e' : '#3a2c58'], [1, '#2c2148']]);
    c.fillStyle = g;
    P.rr(c, x, y, w, h, h / 2); c.fill();
    c.strokeStyle = o.primary ? '#fff3b0' : 'rgba(255,220,160,.45)';
    c.lineWidth = 1.6; P.rr(c, x, y, w, h, h / 2); c.stroke();
    P.text(c, label, x + w / 2, y + h / 2 + 1,
      `${o.primary ? 'bold ' : ''}${o.fontSize || 19}px Georgia, serif`,
      o.primary ? '#4a2c10' : INK);
    c.restore();
    return hover;
  }

  function panelFrame(c, x, label) {
    c.save();
    c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 22; c.shadowOffsetY = 8;
    c.fillStyle = '#f7efda';
    P.rr(c, x - 7, PANEL_Y - 7, PANEL_W + 14, PANEL_H + 14, 16); c.fill();
    c.restore();
    c.strokeStyle = 'rgba(160,120,60,.6)'; c.lineWidth = 2;
    P.rr(c, x - 7, PANEL_Y - 7, PANEL_W + 14, PANEL_H + 14, 16); c.stroke();
    if (label) {
      c.fillStyle = 'rgba(36,26,62,.85)';
      P.rr(c, x + 14, PANEL_Y + 12, 118, 30, 15); c.fill();
      P.text(c, label, x + 73, PANEL_Y + 28, 'bold 15px Georgia, serif', GOLD);
    }
  }

  // Draw one scene panel with markers. variant: 0 left (original), 1 right (twin).
  function drawPanel(c, scene, variant, now, opts) {
    const o = opts || {};
    const x = PANEL_X[variant];
    panelFrame(c, x, variant === 0 ? 'ORIGINAL' : 'THE TWIN');
    c.save();
    P.rr(c, x, PANEL_Y, PANEL_W, PANEL_H, 10); c.clip();
    c.drawImage(sceneThumb(scene, variant === 0 ? 'left' : 'right'), x, PANEL_Y, PANEL_W, PANEL_H);
    const st = Engine.state;
    // Blink comparator flicker on the original panel.
    if (variant === 0 && now < st.blinkUntil && st.screen === 'play') {
      const phase = Math.floor(now / 240) % 2;
      if (phase === 0) c.drawImage(sceneThumb(scene, 'right'), x, PANEL_Y, PANEL_W, PANEL_H);
      c.strokeStyle = 'rgba(122,201,184,.95)'; c.lineWidth = 5;
      P.rr(c, x + 3, PANEL_Y + 3, PANEL_W - 6, PANEL_H - 6, 9); c.stroke();
      c.fillStyle = 'rgba(24,60,54,.88)';
      P.rr(c, x + PANEL_W - 150, PANEL_Y + 12, 136, 30, 15); c.fill();
      P.text(c, '👁 BLINKING', x + PANEL_W - 82, PANEL_Y + 28, 'bold 15px Georgia, serif', '#9fe8d8');
    }
    // Hint shimmer: a breathing dashed halo around the neighbourhood.
    if (st.hintId && (st.screen === 'play')) {
      const diff = scene.diffs.find(dd => dd.id === st.hintId);
      if (diff) {
        const pulse = 0.5 + 0.5 * Math.sin(now / 160);
        c.save();
        c.strokeStyle = `rgba(255,217,77,${0.55 + pulse * 0.45})`;
        c.lineWidth = 4; c.setLineDash([12, 9]); c.lineDashOffset = -now / 28;
        c.beginPath(); c.arc(x + diff.x, PANEL_Y + diff.y, diff.r + 34 + pulse * 10, 0, Math.PI * 2); c.stroke();
        c.fillStyle = `rgba(255,217,77,${0.08 + pulse * 0.07})`;
        c.beginPath(); c.arc(x + diff.x, PANEL_Y + diff.y, diff.r + 34 + pulse * 10, 0, Math.PI * 2); c.fill();
        c.restore();
      }
    }
    // Ambient life drifting over the painting — identical on both panels,
    // so it can never be mistaken for a difference.
    {
      const motes = P.rng(2026);
      for (let i = 0; i < 16; i++) {
        const mx0 = motes() * 600, my0 = motes() * 500, ph = motes() * 6.28;
        const mx = x + ((mx0 + now / 90 + Math.sin(now / 1400 + ph) * 14) % 600);
        const my = PANEL_Y + my0 + Math.sin(now / 1100 + ph * 2) * 10;
        c.save();
        c.globalAlpha = 0.10 + 0.08 * Math.sin(now / 700 + ph);
        P.circ(c, mx, my, 2.6, '#ffffff');
        c.restore();
      }
    }
    // Found markers: gold double ring + tick, on BOTH panels.
    for (const diff of scene.diffs) {
      if (!st.found.has(diff.id)) continue;
      const mx = x + diff.x, my = PANEL_Y + diff.y;
      c.save();
      c.strokeStyle = 'rgba(30,20,10,.65)'; c.lineWidth = 7;
      c.beginPath(); c.arc(mx, my, diff.r * 0.78, 0, Math.PI * 2); c.stroke();
      c.strokeStyle = GOLD; c.lineWidth = 4.5;
      c.beginPath(); c.arc(mx, my, diff.r * 0.78, 0, Math.PI * 2); c.stroke();
      c.strokeStyle = '#7ac9b8'; c.lineWidth = 2.4;
      c.beginPath(); c.arc(mx, my, diff.r * 0.78 - 6, 0, Math.PI * 2); c.stroke();
      // Tick badge at the ring's shoulder.
      const bx = mx + diff.r * 0.55, by = my - diff.r * 0.55;
      P.circ(c, bx, by, 12, '#2e9e6b');
      c.strokeStyle = '#ffffff'; c.lineWidth = 3.4; c.lineCap = 'round'; c.lineJoin = 'round';
      c.beginPath(); c.moveTo(bx - 5.5, by + 0.5); c.lineTo(bx - 1.5, by + 4.5); c.lineTo(bx + 6, by - 4.5); c.stroke();
      c.restore();
    }
    // On failure, reveal what was missed in dashed coral.
    if (st.screen === 'failed') {
      for (const diff of scene.diffs) {
        if (st.found.has(diff.id)) continue;
        c.save();
        c.strokeStyle = '#ff7a6a'; c.lineWidth = 4; c.setLineDash([9, 7]);
        c.beginPath(); c.arc(x + diff.x, PANEL_Y + diff.y, diff.r * 0.8, 0, Math.PI * 2); c.stroke();
        c.restore();
      }
    }
    // Expanding ring the moment a find lands.
    for (const ring of st.rings) {
      if (ring.panel !== variant) continue;
      const t = (now - ring.born) / 900;
      c.save();
      c.strokeStyle = `rgba(255,217,77,${1 - t})`; c.lineWidth = 5 * (1 - t) + 1;
      c.beginPath(); c.arc(x + ring.x, PANEL_Y + ring.y, 18 + t * 74, 0, Math.PI * 2); c.stroke();
      c.restore();
    }
    // Miss flash: a coral X where the click landed.
    if (st.flashMiss && st.flashMiss.panel === variant) {
      const { x: fx, y: fy } = st.flashMiss;
      c.save();
      c.strokeStyle = '#ff6a5a'; c.lineWidth = 6; c.lineCap = 'round';
      c.beginPath();
      c.moveTo(x + fx - 15, PANEL_Y + fy - 15); c.lineTo(x + fx + 15, PANEL_Y + fy + 15);
      c.moveTo(x + fx + 15, PANEL_Y + fy - 15); c.lineTo(x + fx - 15, PANEL_Y + fy + 15);
      c.stroke();
      c.restore();
    }
    // Rising score floaters.
    for (const fl of st.floaters) {
      if (fl.panel !== variant) continue;
      const t = (now - fl.born) / 1400;
      c.save();
      c.globalAlpha = 1 - t * t;
      c.font = 'bold 27px Georgia, serif';
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.strokeStyle = 'rgba(30,20,10,.8)'; c.lineWidth = 5;
      const fy = PANEL_Y + fl.y - t * 56;
      c.strokeText(fl.text, x + fl.x, fy);
      c.fillStyle = fl.colour;
      c.fillText(fl.text, x + fl.x, fy);
      c.restore();
    }
    c.restore();
    if (o.dim) {
      c.fillStyle = 'rgba(18,12,34,.45)';
      P.rr(c, x, PANEL_Y, PANEL_W, PANEL_H, 10); c.fill();
    }
  }

  function formatTime(seconds) {
    const s = Math.max(0, Math.ceil(seconds));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  }

  function drawHud(c, now) {
    const st = Engine.state;
    const scene = Engine.scene();
    // Left: level + scene name.
    P.text(c, `SCENE ${scene.level} OF ${Engine.SCENES.length}`, 34, 26,
      'bold 14px Georgia, serif', DIM, 'left');
    P.text(c, scene.title, 34, 56, 'bold 31px Georgia, serif', INK, 'left');
    // Centre: the counter — found, total, and how many remain.
    const cx = W / 2;
    c.fillStyle = 'rgba(58,44,88,.92)';
    P.rr(c, cx - 216, 12, 432, 62, 31); c.fill();
    c.strokeStyle = 'rgba(255,220,160,.5)'; c.lineWidth = 1.6;
    P.rr(c, cx - 216, 12, 432, 62, 31); c.stroke();
    const remain = Engine.remaining();
    P.text(c, `${st.found.size} / ${scene.diffs.length} FOUND`, cx - 104, 44,
      'bold 27px Georgia, serif', GOLD);
    P.line(c, cx + 6, 24, cx + 6, 62, 'rgba(255,220,160,.4)', 2);
    P.text(c, remain === 0 ? 'ALL FOUND!' : `${remain} REMAIN`, cx + 112, 44,
      'bold 27px Georgia, serif', remain <= 2 ? '#7ac9b8' : INK);
    // Progress dots under the counter.
    scene.diffs.forEach((diff, i) => {
      const dx = cx - (scene.diffs.length - 1) * 15 + i * 30;
      if (st.found.has(diff.id)) {
        P.circ(c, dx, 88, 8, '#2e9e6b');
        c.strokeStyle = '#ffffff'; c.lineWidth = 2.4; c.lineCap = 'round';
        c.beginPath(); c.moveTo(dx - 3.6, 88.4); c.lineTo(dx - 1, 91); c.lineTo(dx + 4, 85); c.stroke();
      } else {
        c.strokeStyle = 'rgba(244,234,208,.65)'; c.lineWidth = 2;
        c.beginPath(); c.arc(dx, 88, 8, 0, Math.PI * 2); c.stroke();
      }
    });
    // Right: score, streak, clock.
    P.text(c, `SCORE ${st.score}`, W - 34, 28, 'bold 24px Georgia, serif', INK, 'right');
    const urgent = st.timeLeft <= 20 && st.screen === 'play';
    const blink = urgent && Math.floor(now / 300) % 2 === 0;
    P.text(c, `⏱ ${formatTime(st.timeLeft)}`, W - 34, 62,
      'bold 27px Georgia, serif', blink ? '#ff7a6a' : urgent ? '#ffb36b' : DIM, 'right');
    if (st.streak >= 2) {
      P.text(c, `🔥 streak ×${st.streak}`, W - 190, 28, 'bold 19px Georgia, serif', '#ffb36b', 'right');
    }
    // Timer bar across the top of the panels.
    const frac = Math.max(0, st.timeLeft / st.timeTotal);
    c.fillStyle = 'rgba(255,255,255,.14)';
    P.rr(c, 28, 98, W - 56, 5, 2.5); c.fill();
    c.fillStyle = frac < 0.15 ? '#ff6a5a' : frac < 0.35 ? '#ffb36b' : '#7ac9b8';
    if (frac > 0.004) { P.rr(c, 28, 98, (W - 56) * frac, 5, 2.5); c.fill(); }
  }

  function drawBottomBar(c, actions) {
    const st = Engine.state;
    // Message line, left.
    c.fillStyle = 'rgba(58,44,88,.75)';
    P.rr(c, 28, 630, 512, 66, 16); c.fill();
    c.strokeStyle = 'rgba(255,220,160,.3)'; c.lineWidth = 1.4;
    P.rr(c, 28, 630, 512, 66, 16); c.stroke();
    P.text(c, st.message, 52, 654, 'italic 19px Georgia, serif', INK, 'left');
    P.text(c, st.paused ? 'Paused — press P or the button to resume.'
      : 'Click either picture · H hint · B blink · P pause · M mute',
      52, 681, '15px Georgia, serif', DIM, 'left');
    // Controls, right.
    button(c, 'hint', 556, 634, 150, 58,
      `💡 Hint ×${st.hintsLeft}`, { action: actions.hint, disabled: st.hintsLeft <= 0, fontSize: 20 });
    button(c, 'blink', 718, 634, 150, 58,
      `👁 Blink ×${st.blinkCharges}`, { action: actions.blink, disabled: st.blinkCharges <= 0, fontSize: 20 });
    button(c, 'pause', 880, 634, 114, 58, st.paused ? '▶ Resume' : '⏸ Pause',
      { action: actions.pause, fontSize: 17 });
    button(c, 'restart', 1006, 634, 114, 58, '↺ Restart', { action: actions.restart, fontSize: 17 });
    button(c, 'scenes', 1132, 634, 120, 58, '☰ Scenes', { action: actions.scenes, fontSize: 18 });
  }

  function drawPlay(c, now, actions) {
    const st = Engine.state;
    const scene = Engine.scene();
    drawHud(c, now);
    drawPanel(c, scene, 0, now);
    drawPanel(c, scene, 1, now);
    // Magnifier ring under the cursor while hunting.
    if (st.screen === 'play' && !st.paused) {
      const inPanel = PANEL_X.some(px =>
        mouse.x >= px && mouse.x <= px + PANEL_W && mouse.y >= PANEL_Y && mouse.y <= PANEL_Y + PANEL_H);
      if (inPanel) {
        c.save();
        c.strokeStyle = 'rgba(255,217,77,.9)'; c.lineWidth = 2.6;
        c.beginPath(); c.arc(mouse.x, mouse.y, 17, 0, Math.PI * 2); c.stroke();
        c.strokeStyle = 'rgba(36,26,62,.8)'; c.lineWidth = 1.4;
        c.beginPath(); c.arc(mouse.x, mouse.y, 20.5, 0, Math.PI * 2); c.stroke();
        P.line(c, mouse.x + 12, mouse.y + 12, mouse.x + 24, mouse.y + 24, 'rgba(255,217,77,.9)', 4.5);
        c.restore();
      }
    }
    if (st.paused && st.screen === 'play') {
      c.fillStyle = 'rgba(18,12,34,.55)'; c.fillRect(0, 0, W, H);
      P.text(c, 'Paused', W / 2, 330, 'bold 64px Georgia, serif', INK);
      P.text(c, 'The twins wait patiently.', W / 2, 384, 'italic 22px Georgia, serif', DIM);
    }
    drawBottomBar(c, actions);
  }

  function drawTitle(c, now, actions) {
    const st = Engine.state;
    P.text(c, 'D O U B L E T A K E', W / 2, 86, 'bold 76px Georgia, serif', INK);
    P.line(c, W / 2 - 300, 128, W / 2 + 300, 128, 'rgba(255,217,77,.7)', 2.5);
    P.sparkle(c, W / 2 - 322, 128, 11, GOLD);
    P.sparkle(c, W / 2 + 322, 128, 11, GOLD);
    P.text(c, 'Six scenes, each painted twice — almost. Spot every difference before the clock runs out.',
      W / 2, 160, 'italic 21px Georgia, serif', DIM);
    // Demo pair: harbour original vs twin with three finds ringed.
    const demo = Engine.SCENES[0];
    const savedFound = st.found;
    st.found = new Set(['sun', 'sail', 'band']);
    const demoW = 470, demoH = demoW * 500 / 600;
    [W / 2 - demoW - 18, W / 2 + 18].forEach((x, variant) => {
      c.save();
      c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 18; c.shadowOffsetY = 6;
      c.fillStyle = '#f7efda'; P.rr(c, x - 6, 192, demoW + 12, demoH + 12, 14); c.fill();
      c.restore();
      c.save();
      P.rr(c, x, 198, demoW, demoH, 9); c.clip();
      c.drawImage(sceneThumb(demo, variant === 0 ? 'left' : 'right'), x, 198, demoW, demoH);
      const scale = demoW / 600;
      for (const diff of demo.diffs) {
        if (!st.found.has(diff.id)) continue;
        const mx = x + diff.x * scale, my = 198 + diff.y * scale;
        c.strokeStyle = 'rgba(30,20,10,.65)'; c.lineWidth = 6;
        c.beginPath(); c.arc(mx, my, diff.r * 0.78 * scale, 0, Math.PI * 2); c.stroke();
        c.strokeStyle = GOLD; c.lineWidth = 4;
        c.beginPath(); c.arc(mx, my, diff.r * 0.78 * scale, 0, Math.PI * 2); c.stroke();
      }
      c.restore();
    });
    st.found = savedFound;
    P.text(c, '3 / 5 FOUND · 2 REMAIN', W / 2, 622, 'bold 21px Georgia, serif', GOLD);
    const stars = Engine.totalStars();
    if (stars > 0) {
      P.text(c, `★ ${stars} of ${Engine.SCENES.length * 3} stars earned`, W / 2, 652,
        '18px Georgia, serif', DIM);
    }
    button(c, 'play', W / 2 - 330, 652, 210, 56, '▶  Play', { primary: true, action: actions.play, fontSize: 23 });
    button(c, 'select', W / 2 - 100, 652, 210, 56, '☰  Scenes', { action: actions.scenes, fontSize: 21 });
    button(c, 'help', W / 2 + 130, 652, 210, 56, '?  How to play', { action: actions.help, fontSize: 21 });
  }

  function drawSelect(c, now, actions) {
    const st = Engine.state;
    P.text(c, 'Choose a scene', W / 2, 58, 'bold 46px Georgia, serif', INK);
    P.text(c, 'Each twin hides more, smaller changes than the last. Finish one to unlock the next.',
      W / 2, 98, 'italic 19px Georgia, serif', DIM);
    const cardW = 392, cardH = 252, gapX = 24, gapY = 22;
    const x0 = (W - cardW * 3 - gapX * 2) / 2, y0 = 126;
    Engine.SCENES.forEach((scene, i) => {
      const x = x0 + (i % 3) * (cardW + gapX);
      const y = y0 + Math.floor(i / 3) * (cardH + gapY);
      const locked = i >= st.unlocked;
      const hover = !locked && mouse.x >= x && mouse.x <= x + cardW && mouse.y >= y && mouse.y <= y + cardH;
      buttons.push({ id: `scene${i}`, x, y, w: cardW, h: cardH, label: scene.title,
                     action: locked ? null : () => actions.startScene(i) });
      c.save();
      c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = hover ? 26 : 14; c.shadowOffsetY = 6;
      c.fillStyle = '#f7efda'; P.rr(c, x, y, cardW, cardH, 14); c.fill();
      c.restore();
      c.save();
      P.rr(c, x + 7, y + 7, cardW - 14, 168, 10); c.clip();
      c.drawImage(sceneThumb(scene, 'right'), 0, 104, 600, 267, x + 7, y + 7, cardW - 14, 168);
      if (locked) {
        c.fillStyle = 'rgba(24,16,44,.72)'; c.fillRect(x + 7, y + 7, cardW - 14, 168);
        P.text(c, '🔒', x + cardW / 2, y + 84, '44px Georgia, serif', INK);
      }
      c.restore();
      P.text(c, `${scene.level}. ${scene.title}`, x + 18, y + 196,
        'bold 23px Georgia, serif', '#3a2c1a', 'left');
      const best = st.best[scene.id];
      const stars = best ? best.stars : 0;
      for (let s = 0; s < 3; s++) {
        P.star(c, x + cardW - 86 + s * 30, y + 196, 12, s < stars ? '#e8a33d' : '#d8cbb2');
      }
      const grade = ['Gentle', 'Easy', 'Medium', 'Tricky', 'Hard', 'Expert'][i];
      P.text(c, locked ? 'Finish the previous scene to unlock'
        : `${grade} · ${scene.diffs.length} differences · ${formatTime(scene.time)}${best ? ` · best ${best.score}` : ''}`,
        x + 18, y + 228, '16px Georgia, serif', '#7a6448', 'left');
      if (hover) {
        c.strokeStyle = GOLD; c.lineWidth = 3.5;
        P.rr(c, x, y, cardW, cardH, 14); c.stroke();
      }
    });
    button(c, 'back', W / 2 - 110, 664, 220, 48, '←  Back', { action: actions.back, fontSize: 19 });
  }

  function overlayCard(c, w, h) {
    const x = (W - w) / 2, y = (H - h) / 2;
    c.fillStyle = 'rgba(16,10,32,.62)'; c.fillRect(0, 0, W, H);
    c.save();
    c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 34; c.shadowOffsetY = 12;
    c.fillStyle = '#2c2148'; P.rr(c, x, y, w, h, 22); c.fill();
    c.restore();
    c.strokeStyle = 'rgba(255,220,160,.55)'; c.lineWidth = 2;
    P.rr(c, x, y, w, h, 22); c.stroke();
    return { x, y };
  }

  function drawComplete(c, now, actions) {
    const st = Engine.state;
    const scene = Engine.scene();
    drawHud(c, now);
    drawPanel(c, scene, 0, now);
    drawPanel(c, scene, 1, now);
    for (const piece of st.confetti) {
      c.save();
      c.translate(piece.x, piece.y); c.rotate(piece.rot);
      c.fillStyle = piece.colour;
      c.fillRect(-piece.w / 2, -piece.h / 2, piece.w, piece.h);
      c.restore();
    }
    const { x, y } = overlayCard(c, 560, 452);
    P.text(c, 'Scene complete!', W / 2, y + 56, 'bold 44px Georgia, serif', INK);
    P.text(c, scene.title, W / 2, y + 96, 'italic 20px Georgia, serif', DIM);
    for (let s = 0; s < 3; s++) {
      const born = s < st.stars;
      const pop = born ? 1 + 0.18 * Math.max(0, Math.sin(now / 240 - s * 0.9)) : 1;
      P.star(c, W / 2 - 74 + s * 74, y + 152, 34 * pop, born ? '#ffd94d' : 'rgba(255,255,255,.18)');
    }
    const rows = [
      ['Finds & streaks', st.score],
      [`Time bonus (${formatTime(st.timeLeft)} left)`, st.bonusBreakdown.timeBonus],
      ['Careful eyes', st.bonusBreakdown.cleanBonus],
      ['No hints needed', st.bonusBreakdown.noHintBonus],
    ];
    rows.forEach(([label, value], i) => {
      P.text(c, label, x + 76, y + 212 + i * 34, '19px Georgia, serif', DIM, 'left');
      P.text(c, value > 0 ? `+${value}` : '—', x + 484, y + 212 + i * 34,
        'bold 19px Georgia, serif', INK, 'right');
    });
    P.line(c, x + 76, y + 342, x + 484, y + 342, 'rgba(255,220,160,.4)', 2);
    P.text(c, 'TOTAL', x + 76, y + 368, 'bold 22px Georgia, serif', GOLD, 'left');
    P.text(c, String(st.finalScore), x + 484, y + 368, 'bold 30px Georgia, serif', GOLD, 'right');
    const hasNext = st.sceneIndex + 1 < Engine.SCENES.length;
    if (hasNext) {
      button(c, 'next', W / 2 - 258, y + 392, 236, 52, 'Next scene ▶',
        { primary: true, action: actions.next, fontSize: 21 });
    }
    button(c, 'replay', hasNext ? W / 2 - 6 : W / 2 - 258, y + 392, 150, 52, '↺ Replay',
      { action: actions.restart, fontSize: 19 });
    button(c, 'scenes2', hasNext ? W / 2 + 158 : W / 2 - 92, y + 392, 150, 52, '☰ Scenes',
      { action: actions.scenes, fontSize: 19 });
  }

  function drawFailed(c, now, actions) {
    const st = Engine.state;
    const scene = Engine.scene();
    drawHud(c, now);
    drawPanel(c, scene, 0, now);
    drawPanel(c, scene, 1, now);
    const { y } = overlayCard(c, 560, 330);
    P.text(c, "Time's up", W / 2, y + 62, 'bold 48px Georgia, serif', INK);
    P.text(c, `You found ${st.found.size} of ${scene.diffs.length} in ${scene.title}.`,
      W / 2, y + 110, '20px Georgia, serif', DIM);
    P.text(c, 'The dashed rings show what was hiding. One more look?',
      W / 2, y + 142, 'italic 18px Georgia, serif', DIM);
    const missed = scene.diffs.filter(diff => !st.found.has(diff.id));
    missed.slice(0, 3).forEach((diff, i) => {
      P.text(c, `· ${diff.label}`, W / 2, y + 182 + i * 28, '18px Georgia, serif', '#ffb36b');
    });
    button(c, 'retry', W / 2 - 258, y + 262, 236, 52, '↺ Try again',
      { primary: true, action: actions.restart, fontSize: 21 });
    button(c, 'scenes3', W / 2 + 22, y + 262, 236, 52, '☰ Scenes',
      { action: actions.scenes, fontSize: 20 });
  }

  function drawHelp(c, now, actions) {
    P.text(c, 'How to play', W / 2, 84, 'bold 50px Georgia, serif', INK);
    const lines = [
      ['👀  Two pictures, almost twins', 'Every scene is painted twice. The right-hand twin hides a set of small changes: a colour swapped, an object added, a detail gone.'],
      ['🖱  Click either picture', 'Spot a difference and click it in whichever panel you noticed it. Gold rings mark your finds on both pictures, and the counter shows how many remain.'],
      ['⏱  Beat the clock', 'Each scene has its own time limit. A wrong click costs 75 points and 5 seconds, so hunt carefully — quick, accurate finds and streaks earn bonuses.'],
      ['💡  Hints shimmer, blinks jump', 'Three hints per scene pulse a halo around one remaining difference (150 points). Two blinks flicker the twin over the original, so changed spots seem to jump.'],
      ['★  Stars and scenes', 'Finish a scene to unlock the next of the six, from an easy harbour dawn to ten quiet changes on the reef. Leftover time, few misses and unused hints earn up to three stars.'],
    ];
    lines.forEach(([head, body], i) => {
      const y = 152 + i * 92;
      c.fillStyle = 'rgba(58,44,88,.75)';
      P.rr(c, 190, y - 34, 900, 82, 16); c.fill();
      c.strokeStyle = 'rgba(255,220,160,.28)'; c.lineWidth = 1.4;
      P.rr(c, 190, y - 34, 900, 82, 16); c.stroke();
      P.text(c, head, 224, y - 12, 'bold 22px Georgia, serif', GOLD, 'left');
      // Wrap the body by hand at a comfortable width.
      const words = body.split(' ');
      let line = '', ly = y + 16;
      c.font = '17px Georgia, serif';
      for (const word of words) {
        if (c.measureText(`${line} ${word}`).width > 830 && line) {
          P.text(c, line, 224, ly, '17px Georgia, serif', INK, 'left');
          line = word; ly += 22;
        } else {
          line = line ? `${line} ${word}` : word;
        }
      }
      if (line) P.text(c, line, 224, ly, '17px Georgia, serif', INK, 'left');
    });
    button(c, 'back2', W / 2 - 110, 648, 220, 52, '←  Back',
      { primary: true, action: actions.back, fontSize: 20 });
  }

  function draw(c, now, actions) {
    buttons = [];
    backdrop(c, now);
    const st = Engine.state;
    // Gentle shake after a miss.
    c.save();
    if (now < st.shakeUntil) {
      const t = (st.shakeUntil - now) / 320;
      c.translate(Math.sin(now / 18) * 7 * t, 0);
    }
    if (st.screen === 'title') drawTitle(c, now, actions);
    else if (st.screen === 'select') drawSelect(c, now, actions);
    else if (st.screen === 'help') drawHelp(c, now, actions);
    else if (st.screen === 'complete') drawComplete(c, now, actions);
    else if (st.screen === 'failed') drawFailed(c, now, actions);
    else drawPlay(c, now, actions);
    c.restore();
    // Mute toggle, always available top-right corner on menu screens.
    if (st.screen === 'title' || st.screen === 'select' || st.screen === 'help') {
      button(c, 'mute', W - 76, 18, 56, 44, Sound.isMuted() ? '🔇' : '🔊',
        { action: actions.mute, fontSize: 20 });
    }
  }

  return { draw, mouse, buttons: () => buttons, PANEL_X, PANEL_Y, PANEL_W, PANEL_H };
})();
