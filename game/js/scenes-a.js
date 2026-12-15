// DOUBLETAKE scenes, first shelf: harbour dawn, the bookshop, mountain camp.
// Each painter draws the same picture for both panels; the `d` set holds the
// difference ids that are switched on in the right-hand panel, and every
// switch changes exactly the spot its diff entry points at.
'use strict';
const ScenesA = (() => {
  const P = Paint;

  // ---------------------------------------------------------------- harbour
  function paintHarbour(c, d) {
    const sky = P.vgrad(c, 0, 300, [[0, '#7ec8e8'], [0.55, '#cdeef2'], [1, '#ffe9c4']]);
    c.fillStyle = sky; c.fillRect(0, 0, 600, 302);
    // Sun: in the twin it has sunk lower and turned apricot.
    const sunY = d.has('sun') ? 118 : 82;
    P.glow(c, 472, sunY, 92, d.has('sun') ? '#ffb36b' : '#fff3b0', 0.75);
    P.circ(c, 472, sunY, 34, d.has('sun') ? '#ff9e57' : '#ffd94d');
    P.circ(c, 472, sunY, 27, d.has('sun') ? '#ffb36b' : '#ffe98a');
    P.cloud(c, 120, 62, 1.0, '#ffffff', 'rgba(160,190,215,.5)');
    P.cloud(c, 300, 44, 0.72, '#ffffff', 'rgba(160,190,215,.45)');
    P.cloud(c, 545, 150, 0.62, '#fff6e8', 'rgba(200,180,160,.4)');
    P.cloud(c, 205, 128, 0.55, '#ffffff', null);
    // Gulls: the twin gains one more, mid-flock.
    P.bird(c, 150, 108, 1, '#3d5a73'); P.bird(c, 196, 88, 0.8, '#3d5a73');
    P.bird(c, 356, 116, 0.9, '#3d5a73'); P.bird(c, 398, 92, 0.7, '#3d5a73');
    if (d.has('gull')) P.bird(c, 258, 132, 1.05, '#2e4a63');
    // Far headland and hills.
    P.poly(c, [[0, 302], [0, 238], [90, 214], [190, 246], [270, 302]], '#7fae9b');
    P.poly(c, [[600, 302], [600, 252], [520, 226], [448, 262], [408, 302]], '#93bda6');
    P.poly(c, [[0, 302], [0, 262], [70, 244], [150, 272], [205, 302]], '#5f947e');
    // Sea.
    const sea = P.vgrad(c, 300, 500, [[0, '#4fb3c9'], [0.5, '#2e8fb0'], [1, '#1d6f96']]);
    c.fillStyle = sea; c.fillRect(0, 300, 600, 200);
    const rnd = P.rng(42);
    c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 2; c.lineCap = 'round';
    for (let i = 0; i < 46; i++) {
      const x = 16 + rnd() * 568, y = 312 + rnd() * 168, w = 12 + rnd() * 26;
      c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + w / 2, y - 4, x + w, y); c.stroke();
    }
    // Sun path glitter.
    const rnd2 = P.rng(7);
    c.fillStyle = 'rgba(255,225,150,.75)';
    for (let i = 0; i < 26; i++) {
      const y = 308 + rnd2() * 150, spread = 14 + (y - 300) * 0.28;
      P.ell(c, 472 + (rnd2() - 0.5) * spread * 2, y, 7 + rnd2() * 9, 2, 'rgba(255,225,150,.7)');
    }
    // Lighthouse on its rocks; the twin repaints one band teal.
    P.poly(c, [[28, 330], [58, 292], [118, 292], [142, 330], [120, 344], [48, 344]], '#6b7c8c');
    P.poly(c, [[48, 344], [120, 344], [108, 330], [60, 330]], '#55677a');
    const bands = ['#f4f1e6', '#e4572e', '#f4f1e6', d.has('band') ? '#1f9e8f' : '#e4572e', '#f4f1e6'];
    bands.forEach((col, i) => {
      const y = 292 - (i + 1) * 26, wTop = 34 - i * 2.4, wBot = 36.4 - i * 2.4;
      P.poly(c, [[84 - wBot / 2, y + 26], [84 + wBot / 2, y + 26], [84 + wTop / 2, y], [84 - wTop / 2, y]], col);
    });
    c.fillStyle = '#37424e'; c.fillRect(66, 148, 36, 16);
    P.circ(c, 84, 138, 11, '#ffe9a3'); P.glow(c, 84, 138, 30, '#ffe9a3', 0.6);
    P.poly(c, [[62, 148], [106, 148], [84, 122]], '#c73e1d');
    c.fillStyle = '#5a4632'; P.rr(c, 77, 262, 14, 30, 6); c.fill();
    P.windowPane(c, 78, 196, 12, 16, '#37424e', '#bfe6f2');
    // Sailboat: the twin's sail loses its painted star.
    P.line(c, 302, 252, 302, 368, '#6b4a2f', 5);
    P.poly(c, [[306, 258], [306, 356], [366, 356]], '#fff8ec');
    P.poly(c, [[298, 266], [298, 356], [252, 356]], '#ffe3c2');
    P.line(c, 306, 258, 366, 356, 'rgba(180,150,110,.8)', 2);
    P.line(c, 298, 266, 252, 356, 'rgba(180,150,110,.8)', 2);
    if (!d.has('sail')) P.star(c, 326, 316, 15, '#e4572e');
    P.poly(c, [[302, 252], [330, 259], [302, 267]], '#1f9e8f');
    P.poly(c, [[238, 368], [378, 368], [356, 398], [262, 398]], '#8a5a33');
    P.poly(c, [[238, 368], [378, 368], [372, 380], [246, 380]], '#a06a3b');
    P.circ(c, 286, 384, 6, '#f4f1e6'); P.circ(c, 308, 384, 6, '#f4f1e6'); P.circ(c, 330, 384, 6, '#f4f1e6');
    P.ell(c, 308, 404, 74, 7, 'rgba(255,255,255,.35)');
    // Little fishing boat, right.
    P.poly(c, [[452, 386], [540, 386], [524, 408], [468, 408]], '#c73e1d');
    P.poly(c, [[452, 386], [540, 386], [536, 394], [458, 394]], '#e4572e');
    P.line(c, 496, 386, 496, 344, '#6b4a2f', 4);
    P.poly(c, [[496, 344], [522, 352], [496, 360]], '#ffd94d');
    P.circ(c, 482, 396, 5, '#f4f1e6'); P.circ(c, 510, 396, 5, '#f4f1e6');
    P.ell(c, 496, 414, 50, 6, 'rgba(255,255,255,.3)');
    // Buoy.
    P.poly(c, [[172, 420], [196, 420], [188, 398], [180, 398]], '#e4572e');
    c.fillStyle = '#f4f1e6'; c.fillRect(177, 408, 14, 5);
    P.circ(c, 184, 394, 4.5, '#ffd94d');
    P.ell(c, 184, 426, 26, 5, 'rgba(255,255,255,.35)');
    // Pier across the foreground.
    c.fillStyle = '#7a5230'; c.fillRect(0, 448, 600, 52);
    c.fillStyle = '#8f6238'; c.fillRect(0, 448, 600, 12);
    for (let x = 8; x < 600; x += 46) P.line(c, x, 452, x, 498, 'rgba(60,38,18,.55)', 3);
    [40, 180, 330, 470, 566].forEach(x => { c.fillStyle = '#5f3f22'; c.fillRect(x, 430, 12, 30); });
    // Crates and barrels; the twin stacks a third barrel.
    c.fillStyle = '#a9743f'; c.fillRect(36, 404, 44, 44);
    c.strokeStyle = '#7a5230'; c.lineWidth = 3; c.strokeRect(36, 404, 44, 44);
    P.line(c, 36, 404, 80, 448, '#7a5230', 3); P.line(c, 80, 404, 36, 448, '#7a5230', 3);
    const barrel = (x, y) => {
      c.fillStyle = '#96683a'; P.rr(c, x, y, 34, 44, 9); c.fill();
      c.fillStyle = '#6e4a26'; c.fillRect(x + 1, y + 9, 32, 5); c.fillRect(x + 1, y + 30, 32, 5);
    };
    barrel(500, 404); barrel(538, 404);
    if (d.has('barrel')) barrel(519, 364);
    // Coiled rope and a resting cat on the pier.
    c.strokeStyle = '#d9b878'; c.lineWidth = 5;
    c.beginPath(); c.arc(150, 436, 16, 0, Math.PI * 2); c.stroke();
    c.beginPath(); c.arc(150, 436, 9, 0, Math.PI * 2); c.stroke();
    P.ell(c, 408, 436, 26, 13, '#3d3d4d');
    P.circ(c, 430, 428, 11, '#3d3d4d');
    P.poly(c, [[422, 420], [426, 408], [431, 419]], '#3d3d4d');
    P.poly(c, [[432, 419], [438, 408], [441, 421]], '#3d3d4d');
    P.curve(c, [[384, 440], [366, 434], [368, 420]], '#3d3d4d', 6);
    P.circ(c, 433, 427, 2, '#ffd94d');
  }

  // --------------------------------------------------------------- bookshop
  function shelfRow(c, x, y, w, seed, swapAt, swapColour) {
    const rnd = P.rng(seed);
    const palette = ['#b5523c', '#2e6f73', '#d9a441', '#5b4a8a', '#7a9e43', '#a03d63', '#3c5a8a', '#c97b3d'];
    let bx = x;
    let i = 0;
    while (bx < x + w - 14) {
      const bw = 13 + rnd() * 9, bh = 52 + rnd() * 20;
      let col = palette[Math.floor(rnd() * palette.length)];
      if (i === swapAt && swapColour) col = swapColour;
      if (rnd() < 0.08) { // a leaning book
        c.save(); c.translate(bx + bw / 2, y); c.rotate(0.16);
        P.bookSpine(c, -bw / 2, -bh, bw, bh, col); c.restore();
      } else {
        P.bookSpine(c, bx, y - bh, bw, bh, col);
      }
      bx += bw + 2.5; i++;
    }
    c.fillStyle = '#6e4a26'; c.fillRect(x - 6, y, w + 12, 8);
    c.fillStyle = '#85603a'; c.fillRect(x - 6, y, w + 12, 3);
  }

  function paintBookshop(c, d) {
    const wall = P.vgrad(c, 0, 500, [[0, '#4a3550'], [0.7, '#5d4054'], [1, '#6e4a52']]);
    c.fillStyle = wall; c.fillRect(0, 0, 600, 500);
    // Wallpaper dots.
    c.fillStyle = 'rgba(255,220,180,.10)';
    for (let y = 24; y < 400; y += 44) for (let x = 22 + (y % 88 === 24 ? 0 : 22); x < 600; x += 44) P.circ(c, x, y, 3, 'rgba(255,220,180,.10)');
    // Floor boards.
    c.fillStyle = '#7a5230'; c.fillRect(0, 412, 600, 88);
    for (let x = 0; x < 600; x += 60) P.line(c, x, 412, x - 26, 500, 'rgba(50,30,12,.5)', 3);
    P.line(c, 0, 412, 600, 412, '#5f3f22', 4);
    // Arched window with evening rain-light.
    c.fillStyle = '#3a2a3a'; P.rr(c, 238, 52, 124, 208, 58); c.fill();
    const glass = P.vgrad(c, 58, 254, [[0, '#2c4a72'], [0.6, '#4a7aa8'], [1, '#8fb8d8']]);
    c.fillStyle = glass; P.rr(c, 246, 60, 108, 192, 50); c.fill();
    P.circ(c, 322, 102, 17, '#f4ead0'); P.circ(c, 314, 96, 15, '#3a5f8a');
    const rnd = P.rng(11);
    c.strokeStyle = 'rgba(220,238,255,.55)'; c.lineWidth = 1.6;
    for (let i = 0; i < 34; i++) {
      const x = 252 + rnd() * 96, y = 66 + rnd() * 170;
      c.beginPath(); c.moveTo(x, y); c.lineTo(x - 3, y + 11); c.stroke();
    }
    P.line(c, 300, 60, 300, 252, '#3a2a3a', 6);
    P.line(c, 246, 156, 354, 156, '#3a2a3a', 6);
    c.fillStyle = '#6e4a26'; c.fillRect(230, 256, 140, 10);
    // Poster: sun in one panel, crescent moon in the twin.
    c.fillStyle = '#e8dcc0'; P.rr(c, 392, 66, 76, 98, 4); c.fill();
    c.strokeStyle = '#8a6a3a'; c.lineWidth = 3; P.rr(c, 392, 66, 76, 98, 4); c.stroke();
    c.fillStyle = '#274b63'; c.fillRect(400, 74, 60, 58);
    if (d.has('poster')) {
      P.circ(c, 436, 100, 15, '#f4ead0'); P.circ(c, 427, 94, 13, '#274b63');
      P.sparkle(c, 412, 88, 6, '#ffe9a3'); P.sparkle(c, 450, 122, 5, '#ffe9a3');
    } else {
      P.circ(c, 430, 103, 16, '#ffb347');
      for (let i = 0; i < 8; i++) {
        const a = i * Math.PI / 4;
        P.line(c, 430 + Math.cos(a) * 20, 103 + Math.sin(a) * 20,
                  430 + Math.cos(a) * 27, 103 + Math.sin(a) * 27, '#ffb347', 3);
      }
    }
    P.poly(c, [[400, 132], [424, 112], [444, 126], [460, 114], [460, 132]], '#3f7a5e');
    P.text(c, 'READ', 430, 148, 'bold 15px Georgia, serif', '#6e4a26');
    // Wall clock: the twin runs an hour later.
    P.circ(c, 516, 96, 34, '#3a2a3a'); P.circ(c, 516, 96, 29, '#f4ead0');
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      P.line(c, 516 + Math.sin(a) * 23, 96 - Math.cos(a) * 23,
                516 + Math.sin(a) * 27, 96 - Math.cos(a) * 27, '#6e4a26', 2.5);
    }
    const hour = d.has('clock') ? 5 : 4;
    const ha = hour * Math.PI / 6, ma = 10 * Math.PI / 30;
    P.line(c, 516, 96, 516 + Math.sin(ha) * 15, 96 - Math.cos(ha) * 15, '#3a2a3a', 4.5);
    P.line(c, 516, 96, 516 + Math.sin(ma) * 22, 96 - Math.cos(ma) * 22, '#3a2a3a', 3);
    P.circ(c, 516, 96, 3.5, '#b5523c');
    // Shelves left and right. One spine changes colour in the twin.
    shelfRow(c, 24, 150, 186, 5, -1, null);
    shelfRow(c, 24, 244, 186, 9, d.has('spine') ? 3 : -1, '#e8e3d5');
    shelfRow(c, 24, 338, 186, 13, -1, null);
    shelfRow(c, 392, 244, 184, 21, -1, null);
    shelfRow(c, 392, 338, 184, 27, -1, null);
    // Rolling ladder against the left shelves.
    P.line(c, 196, 150, 232, 412, '#8a5a33', 7);
    P.line(c, 226, 150, 262, 412, '#8a5a33', 7);
    for (let i = 0; i < 6; i++) {
      const t = i / 5;
      P.line(c, 200 + t * 34, 196 + t * 196, 230 + t * 34, 196 + t * 196, '#a9743f', 5);
    }
    // String of warm bulbs across the top.
    P.curve(c, [[-6, 18], [150, 58], [300, 26]], 'rgba(30,20,20,.8)', 2.5);
    P.curve(c, [[300, 26], [450, 60], [606, 16]], 'rgba(30,20,20,.8)', 2.5);
    const bulbAt = t => {
      const x = -6 + t * 612;
      const y = 18 + Math.sin(t * Math.PI * 2) * -14 + Math.sin(t * Math.PI) * 26;
      return [x, y + 12];
    };
    for (let i = 0; i <= 10; i++) {
      const [x, y] = bulbAt(i / 10);
      P.glow(c, x, y, 20, '#ffca7a', 0.5);
      P.circ(c, x, y, 5, '#ffd98f');
    }
    // Rug.
    P.ell(c, 300, 452, 196, 40, '#8a3b4a');
    P.ell(c, 300, 452, 168, 32, '#a04a58');
    P.ell(c, 300, 452, 128, 23, '#c97b6a');
    P.ell(c, 300, 452, 82, 15, '#e0a184');
    // Armchair, centre-left.
    c.fillStyle = '#2e6f73'; P.rr(c, 236, 316, 96, 96, 20); c.fill();
    c.fillStyle = '#35828a'; P.rr(c, 248, 292, 72, 76, 18); c.fill();
    c.fillStyle = '#2e6f73'; P.rr(c, 224, 352, 34, 62, 14); c.fill();
    P.rr(c, 310, 352, 34, 62, 14); c.fill();
    c.fillStyle = '#d9a441'; P.rr(c, 262, 344, 44, 40, 9); c.fill();
    P.star(c, 284, 364, 11, '#b5523c');
    c.fillStyle = '#5f3f22'; c.fillRect(240, 410, 10, 16); c.fillRect(318, 410, 10, 16);
    // Open book left on the chair arm.
    P.poly(c, [[310, 350], [330, 344], [330, 358], [310, 362]], '#f4ead0');
    P.poly(c, [[330, 344], [348, 350], [348, 362], [330, 358]], '#e8dcc0');
    // Side table with lamp; the twin's shade is plum instead of amber.
    c.fillStyle = '#6e4a26'; P.rr(c, 96, 392, 76, 10, 3); c.fill();
    c.fillRect(106, 402, 8, 34); c.fillRect(154, 402, 8, 34);
    P.line(c, 134, 392, 134, 330, '#3a2a3a', 6);
    P.ell(c, 134, 394, 20, 5, '#3a2a3a');
    P.glow(c, 134, 312, 64, '#ffca7a', 0.55);
    P.poly(c, [[104, 330], [164, 330], [150, 288], [118, 288]], d.has('lamp') ? '#7a4a8a' : '#e8a33d');
    P.poly(c, [[118, 288], [150, 288], [146, 300], [122, 300]], 'rgba(255,255,255,.25)');
    // Teacup on the table, steam curling.
    c.fillStyle = '#f4ead0'; P.rr(c, 150, 378, 20, 13, 4); c.fill();
    c.strokeStyle = '#f4ead0'; c.lineWidth = 3;
    c.beginPath(); c.arc(173, 384, 6, -1.2, 1.2); c.stroke();
    P.curve(c, [[156, 374], [152, 364], [158, 356]], 'rgba(255,255,255,.65)', 2.5);
    P.curve(c, [[164, 374], [168, 364], [162, 356]], 'rgba(255,255,255,.65)', 2.5);
    // Plant on the right; the twin's plant has bloomed.
    c.fillStyle = '#b5523c'; P.poly(c, [[528, 412], [572, 412], [564, 452], [536, 452]], '#b5523c');
    c.fillStyle = '#c96a4a'; c.fillRect(524, 404, 52, 12);
    const leaves = [[550, 372, -0.4], [528, 382, -0.9], [572, 382, 0.9], [540, 356, -0.15], [562, 358, 0.3]];
    for (const [x, y, rot] of leaves) {
      P.ell(c, x, y, 12, 26, '#3f7a4e', rot);
      P.ell(c, x - 3, y - 4, 6, 18, '#55a068', rot);
    }
    if (d.has('bloom')) {
      P.flower(c, 550, 338, 1.5, '#e87aa0', '#ffd94d');
      P.flower(c, 524, 364, 1.1, '#f2a0bc', '#ffd94d');
      P.flower(c, 578, 366, 1.1, '#e87aa0', '#ffd94d');
    }
    // Sleeping cat on the rug; the twin wears a red bow.
    P.ell(c, 428, 452, 44, 20, '#e8e3d5');
    P.ell(c, 428, 446, 36, 16, '#f4f0e4');
    P.circ(c, 468, 440, 17, '#f4f0e4');
    P.poly(c, [[456, 428], [459, 414], [466, 426]], '#f4f0e4');
    P.poly(c, [[470, 425], [478, 413], [482, 428]], '#f4f0e4');
    P.poly(c, [[459, 424], [460, 418], [464, 424]], '#e8a0b0');
    P.curve(c, [[388, 456], [366, 448], [372, 432]], '#e8e3d5', 9);
    c.strokeStyle = '#8a7a68'; c.lineWidth = 2.5;
    c.beginPath(); c.arc(472, 440, 5, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke();
    P.circ(c, 482, 446, 2.4, '#e87aa0');
    if (d.has('bow')) {
      P.poly(c, [[452, 424], [438, 414], [440, 432]], '#c73e4a');
      P.poly(c, [[452, 424], [464, 412], [468, 430]], '#c73e4a');
      P.circ(c, 452, 424, 4.5, '#a02c38');
    }
    P.text(c, 'z', 496, 416, 'italic bold 17px Georgia, serif', 'rgba(240,230,210,.85)');
    P.text(c, 'z', 508, 400, 'italic bold 13px Georgia, serif', 'rgba(240,230,210,.6)');
    // Stack of books by the chair.
    P.bookSpine(c, 368, 424, 52, 14, '#5b4a8a');
    P.bookSpine(c, 372, 410, 46, 14, '#b5523c');
    P.bookSpine(c, 376, 396, 40, 14, '#2e6f73');
  }

  // ------------------------------------------------------------------- camp
  function paintCamp(c, d) {
    const sky = P.vgrad(c, 0, 330, [[0, '#101736'], [0.55, '#1d2c56'], [1, '#33507e']]);
    c.fillStyle = sky; c.fillRect(0, 0, 600, 500);
    const rnd = P.rng(99);
    for (let i = 0; i < 130; i++) {
      const x = rnd() * 600, y = rnd() * 290, r = rnd() * 1.7 + 0.5;
      P.circ(c, x, y, r, `rgba(255,246,220,${0.35 + rnd() * 0.6})`);
    }
    // Milky way band.
    c.save(); c.globalAlpha = 0.16; c.fillStyle = '#cdd9ff';
    c.translate(300, 120); c.rotate(-0.42);
    P.ell(c, 0, 0, 380, 34, '#cdd9ff'); P.ell(c, -40, 6, 300, 20, '#e6ecff');
    c.restore();
    // Moon: crescent here, full and larger in the twin.
    if (d.has('moon')) {
      P.glow(c, 498, 78, 74, '#f4ead0', 0.6);
      P.circ(c, 498, 78, 32, '#f7efda');
      P.circ(c, 486, 68, 6, '#e2d4b8'); P.circ(c, 508, 90, 4.5, '#e2d4b8'); P.circ(c, 500, 82, 3.4, '#e2d4b8');
    } else {
      P.glow(c, 498, 78, 58, '#f4ead0', 0.45);
      P.circ(c, 498, 78, 27, '#f7efda');
      P.circ(c, 486, 70, 24, '#16224a');
    }
    // Shooting star only in the twin.
    if (d.has('shooting')) {
      P.glow(c, 318, 84, 26, '#ffffff', 0.8);
      P.sparkle(c, 318, 84, 11, '#ffffff');
      const g = c.createLinearGradient(318, 84, 226, 44);
      g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      c.strokeStyle = g; c.lineWidth = 4; c.lineCap = 'round';
      c.beginPath(); c.moveTo(318, 84); c.lineTo(226, 44); c.stroke();
    }
    // Mountain ranges with snow.
    P.poly(c, [[0, 330], [0, 240], [110, 168], [210, 246], [300, 196], [420, 268], [520, 210], [600, 262], [600, 330]], '#2a3d63');
    P.poly(c, [[110, 168], [88, 196], [104, 192], [116, 204], [132, 194]], '#e8eefc');
    P.poly(c, [[300, 196], [282, 218], [296, 214], [306, 224], [318, 214]], '#dbe6fa');
    P.poly(c, [[520, 210], [502, 232], [516, 228], [528, 238], [538, 228]], '#e8eefc');
    P.poly(c, [[0, 360], [0, 292], [90, 252], [190, 308], [300, 272], [430, 322], [530, 282], [600, 318], [600, 360]], '#1f3350');
    // Ground.
    const ground = P.vgrad(c, 340, 500, [[0, '#274a3a'], [1, '#16301f']]);
    c.fillStyle = ground; c.fillRect(0, 340, 600, 160);
    P.ell(c, 300, 356, 340, 30, '#2e5741');
    // Pine forest edges.
    const pines = [[26, 386, 1.5], [66, 372, 1.15], [104, 392, 1.3], [540, 380, 1.4],
                   [578, 396, 1.6], [502, 366, 1.0], [452, 356, 0.8], [150, 360, 0.85]];
    for (const [x, y, s] of pines) P.pine(c, x, y, s, '#173d2a', '#1f5138');
    // Owl on the left branch; in the twin it has flown.
    P.line(c, 8, 196, 118, 176, '#4a3421', 9);
    P.line(c, 70, 186, 96, 158, '#4a3421', 6);
    P.ell(c, 40, 168, 30, 16, '#1f5138'); P.ell(c, 96, 152, 26, 14, '#173d2a');
    if (!d.has('owl')) {
      P.ell(c, 84, 148, 17, 22, '#8a6a4a');
      P.ell(c, 84, 156, 11, 15, '#d9c4a3');
      P.circ(c, 84, 128, 14, '#8a6a4a');
      P.poly(c, [[72, 118], [74, 106], [80, 116]], '#8a6a4a');
      P.poly(c, [[88, 116], [94, 106], [96, 118]], '#8a6a4a');
      P.circ(c, 78, 128, 6.5, '#f4ead0'); P.circ(c, 90, 128, 6.5, '#f4ead0');
      P.circ(c, 78, 128, 3.2, '#241a10'); P.circ(c, 90, 128, 3.2, '#241a10');
      P.poly(c, [[81, 134], [87, 134], [84, 139]], '#e8a33d');
      P.line(c, 76, 170, 76, 178, '#e8a33d', 3); P.line(c, 92, 170, 92, 178, '#e8a33d', 3);
    }
    // String lights between two pines over the camp.
    P.curve(c, [[118, 300], [300, 348], [486, 296]], 'rgba(10,14,10,.85)', 2.5);
    for (let i = 0; i <= 8; i++) {
      const t = i / 8;
      const x = 118 + t * 368;
      const y = 300 + Math.sin(t * Math.PI) * 26 - t * 4;
      const cols = ['#ffd98f', '#ff9e8a', '#9fe8c9', '#a8c8ff'];
      P.glow(c, x, y + 9, 17, cols[i % 4], 0.55);
      P.circ(c, x, y + 9, 4.6, cols[i % 4]);
    }
    // Tent: door zipped shut here, open and glowing in the twin.
    P.poly(c, [[96, 440], [196, 322], [296, 440]], '#d97b3d');
    P.poly(c, [[196, 322], [296, 440], [196, 440]], '#c4662e');
    P.poly(c, [[96, 440], [196, 322], [150, 440]], '#e8914f');
    P.line(c, 196, 322, 196, 440, 'rgba(90,45,15,.6)', 3);
    if (d.has('tent')) {
      P.poly(c, [[168, 440], [196, 362], [224, 440]], '#ffdf9e');
      P.glow(c, 196, 416, 52, '#ffca7a', 0.65);
      P.poly(c, [[168, 440], [196, 362], [184, 440]], '#b5523c');
      P.poly(c, [[224, 440], [196, 362], [208, 440]], '#b5523c');
      P.ell(c, 196, 446, 40, 7, 'rgba(255,205,130,.5)');
    } else {
      P.poly(c, [[170, 440], [196, 366], [222, 440]], '#a8542a');
      P.line(c, 196, 366, 196, 440, '#7a3c1a', 3.5);
    }
    P.line(c, 196, 322, 196, 306, '#6e4a26', 4);
    P.poly(c, [[196, 306], [220, 312], [196, 319]], '#2e9e8f');
    P.line(c, 110, 428, 76, 452, 'rgba(230,220,200,.7)', 2);
    P.line(c, 282, 428, 316, 452, 'rgba(230,220,200,.7)', 2);
    // Campfire with logs, stones, kettle tripod.
    P.glow(c, 392, 428, 86, '#ff9e57', 0.55);
    for (let i = 0; i < 9; i++) {
      const a = i / 9 * Math.PI * 2;
      P.ell(c, 392 + Math.cos(a) * 44, 452 + Math.sin(a) * 11, 11, 8, '#6b7c8c');
    }
    P.line(c, 362, 452, 420, 438, '#5a3d26', 9);
    P.line(c, 422, 452, 364, 438, '#6e4a26', 9);
    const flame = (x, y, s, col) => {
      c.beginPath();
      c.moveTo(x - 13 * s, y);
      c.quadraticCurveTo(x - 14 * s, y - 26 * s, x, y - 48 * s);
      c.quadraticCurveTo(x + 14 * s, y - 26 * s, x + 13 * s, y);
      c.quadraticCurveTo(x, y + 7 * s, x - 13 * s, y);
      c.fillStyle = col; c.fill();
    };
    flame(392, 448, 1.15, '#e4572e');
    flame(392, 448, 0.82, '#f28c3d');
    flame(392, 448, 0.5, '#ffd94d');
    const rnd3 = P.rng(3);
    for (let i = 0; i < 14; i++) P.circ(c, 368 + rnd3() * 50, 378 + rnd3() * 52, 1.8, 'rgba(255,190,110,.9)');
    // Marshmallow sticks: one here, two in the twin.
    P.line(c, 330, 462, 378, 424, '#8a6a4a', 3.5);
    P.rr(c, 374, 412, 15, 13, 5); c.fillStyle = '#fff6e8'; c.fill();
    if (d.has('mallow')) {
      P.line(c, 452, 464, 408, 426, '#8a6a4a', 3.5);
      P.rr(c, 398, 414, 15, 13, 5); c.fillStyle = '#f2d8b8'; c.fill();
    }
    // Log seats and a mug.
    c.fillStyle = '#6e4a26'; P.rr(c, 300, 458, 74, 20, 9); c.fill();
    P.ell(c, 300, 468, 9, 10, '#a9743f'); P.ell(c, 374, 468, 9, 10, '#8a5a33');
    c.fillStyle = '#2e9e8f'; P.rr(c, 322, 442, 16, 16, 3); c.fill();
    c.strokeStyle = '#2e9e8f'; c.lineWidth = 3;
    c.beginPath(); c.arc(341, 450, 6, -1.2, 1.2); c.stroke();
    P.curve(c, [[328, 438], [324, 430], [330, 424]], 'rgba(255,255,255,.6)', 2.5);
    // Backpack: rust here, teal in the twin.
    const pack = d.has('pack') ? '#1f8a80' : '#b5523c';
    c.fillStyle = pack; P.rr(c, 470, 404, 48, 58, 14); c.fill();
    c.fillStyle = 'rgba(0,0,0,.18)'; P.rr(c, 470, 404, 48, 20, 10); c.fill();
    c.fillStyle = 'rgba(255,240,210,.85)'; P.rr(c, 482, 434, 24, 20, 5); c.fill();
    P.line(c, 478, 410, 478, 456, 'rgba(0,0,0,.25)', 4);
    P.line(c, 510, 410, 510, 456, 'rgba(0,0,0,.25)', 4);
    P.rr(c, 486, 394, 16, 14, 6); c.fillStyle = '#d9a441'; c.fill();
    // Fireflies: a small drift here, a whole extra swarm in the twin.
    const flies = [[150, 470], [250, 486], [540, 470], [90, 420], [330, 392]];
    for (const [x, y] of flies) { P.glow(c, x, y, 11, '#e8ffb0', 0.7); P.circ(c, x, y, 2.6, '#f4ffb8'); }
    if (d.has('flies')) {
      const extra = [[520, 330], [552, 362], [498, 372], [566, 318], [532, 398]];
      for (const [x, y] of extra) { P.glow(c, x, y, 12, '#e8ffb0', 0.8); P.circ(c, x, y, 2.8, '#f4ffb8'); }
    }
    // Grass and stones in the foreground.
    const rnd4 = P.rng(17);
    for (let i = 0; i < 22; i++) P.grassTuft(c, 14 + rnd4() * 572, 462 + rnd4() * 34, 0.9, '#2e6b45');
    P.ell(c, 120, 484, 22, 9, '#55677a'); P.ell(c, 566, 488, 26, 10, '#4a5a6a');
  }

  return [
    {
      id: 'harbour', title: 'Harbour Dawn', subtitle: 'First light over the water',
      level: 1, time: 150,
      diffs: [
        { id: 'sun', x: 472, y: 100, r: 44, label: 'the sun has sunk' },
        { id: 'gull', x: 258, y: 132, r: 30, label: 'an extra gull' },
        { id: 'band', x: 84, y: 201, r: 34, label: 'a repainted lighthouse band' },
        { id: 'sail', x: 326, y: 316, r: 36, label: 'the sail lost its star' },
        { id: 'barrel', x: 536, y: 386, r: 42, label: 'a third barrel' },
      ],
      paint: paintHarbour,
    },
    {
      id: 'bookshop', title: 'The Bookshop Cat', subtitle: 'Rain on the window, tea going cold',
      level: 2, time: 165,
      diffs: [
        { id: 'poster', x: 430, y: 103, r: 36, label: 'the poster changed its sky' },
        { id: 'clock', x: 516, y: 96, r: 38, label: 'the clock runs an hour late' },
        { id: 'spine', x: 78, y: 208, r: 40, label: 'one pale book spine' },
        { id: 'lamp', x: 134, y: 309, r: 40, label: 'a plum lampshade' },
        { id: 'bloom', x: 550, y: 352, r: 44, label: 'the plant has bloomed' },
        { id: 'bow', x: 452, y: 424, r: 34, label: 'the cat wears a bow' },
      ],
      paint: paintBookshop,
    },
    {
      id: 'camp', title: 'Mountain Camp', subtitle: 'String lights and a low fire',
      level: 3, time: 180,
      diffs: [
        { id: 'moon', x: 498, y: 78, r: 42, label: 'a full moon tonight' },
        { id: 'shooting', x: 272, y: 64, r: 44, label: 'a shooting star' },
        { id: 'owl', x: 84, y: 140, r: 38, label: 'the owl has flown' },
        { id: 'tent', x: 196, y: 402, r: 46, label: 'the tent glows open' },
        { id: 'mallow', x: 430, y: 440, r: 40, label: 'a second marshmallow' },
        { id: 'pack', x: 494, y: 433, r: 42, label: 'a teal backpack' },
        { id: 'flies', x: 532, y: 358, r: 48, label: 'a swarm of fireflies' },
      ],
      paint: paintCamp,
    },
  ];
})();
