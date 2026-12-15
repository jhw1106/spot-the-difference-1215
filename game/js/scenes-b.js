// DOUBLETAKE scenes, second shelf: garden tea, city rooftops, the aquarium.
// These three hide their differences smaller: a recoloured stripe, one lit
// window among many, a pearl that was not there before.
'use strict';
const ScenesB = (() => {
  const P = Paint;

  // ----------------------------------------------------------------- garden
  function paintGarden(c, d) {
    const sky = P.vgrad(c, 0, 300, [[0, '#8fd4f0'], [0.7, '#d8f2e2'], [1, '#fff3d0']]);
    c.fillStyle = sky; c.fillRect(0, 0, 600, 500);
    P.glow(c, 84, 70, 70, '#fff3b0', 0.7);
    P.circ(c, 84, 70, 30, '#ffd94d'); P.circ(c, 84, 70, 24, '#ffe98a');
    P.cloud(c, 268, 58, 0.9, '#ffffff', 'rgba(160,200,215,.45)');
    P.cloud(c, 486, 92, 0.75, '#ffffff', 'rgba(160,200,215,.4)');
    P.cloud(c, 150, 140, 0.55, '#ffffff', null);
    P.bird(c, 392, 66, 0.8, '#4a6a7a'); P.bird(c, 430, 84, 0.65, '#4a6a7a');
    // Picket fence and hedge.
    c.fillStyle = '#f4ead0';
    for (let x = 6; x < 600; x += 34) {
      P.poly(c, [[x, 252], [x + 9, 238], [x + 18, 252], [x + 18, 316], [x, 316]], '#f4ead0');
    }
    c.fillRect(0, 266, 600, 8); c.fillRect(0, 296, 600, 8);
    const hedge = (x, y, r, col) => { P.circ(c, x, y, r, col); };
    for (let x = 20; x < 600; x += 44) {
      hedge(x, 330, 30, '#3f7a4e'); hedge(x + 20, 318, 24, '#4c8a5a');
    }
    const rnd = P.rng(31);
    for (let i = 0; i < 40; i++) {
      P.circ(c, 10 + rnd() * 580, 306 + rnd() * 44, 3.5,
        ['#e87aa0', '#ffd94d', '#ffffff', '#f2a0bc'][i % 4]);
    }
    // Lawn.
    const lawn = P.vgrad(c, 348, 500, [[0, '#6db56a'], [1, '#47854e']]);
    c.fillStyle = lawn; c.fillRect(0, 348, 600, 152);
    P.ell(c, 300, 366, 330, 26, '#7cc47a');
    for (let i = 0; i < 26; i++) P.grassTuft(c, 12 + rnd() * 576, 392 + rnd() * 100, 0.95, '#3f7a4a');
    // Stepping stones to the table.
    [[300, 486, 34], [292, 458, 28], [304, 434, 23]].forEach(([x, y, r]) =>
      P.ell(c, x, y, r, r * 0.34, '#cfc4ae'));
    // Big tree left with a swing.
    P.leafTree(c, 92, 392, 1.55, '#6e4a26', ['#3f7a4e', '#55a068', '#2e6b45', '#6db56a']);
    P.line(c, 128, 300, 140, 372, '#8a6a4a', 3);
    P.line(c, 168, 306, 176, 372, '#8a6a4a', 3);
    c.fillStyle = '#a9743f'; P.rr(c, 132, 372, 52, 9, 3); c.fill();
    // Birdhouse on the trunk; in the twin a bird has moved in.
    c.fillStyle = '#c97b3d'; P.rr(c, 58, 300, 34, 40, 4); c.fill();
    P.poly(c, [[52, 302], [98, 302], [75, 282]], '#8a4a2a');
    P.circ(c, 75, 320, 9, '#4a3421');
    P.line(c, 66, 334, 84, 334, '#6e4a26', 4);
    if (d.has('bird')) {
      P.ell(c, 75, 322, 8, 9, '#3d8ac9');
      P.circ(c, 75, 312, 6.5, '#5aa8e0');
      P.poly(c, [[80, 312], [89, 314], [80, 317]], '#e8a33d');
      P.circ(c, 77, 311, 1.8, '#1d2c3a');
    }
    // Parasol over the tea table; one stripe turns violet in the twin.
    P.line(c, 368, 208, 368, 402, '#7a5a3a', 6);
    const stripes = ['#e87aa0', '#fff6ec', '#e87aa0', '#fff6ec', '#e87aa0', '#fff6ec', '#e87aa0'];
    for (let i = 0; i < 7; i++) {
      const a0 = Math.PI + i * Math.PI / 7, a1 = Math.PI + (i + 1) * Math.PI / 7;
      c.beginPath(); c.moveTo(368, 214);
      c.arc(368, 214, 132, a0, a1); c.closePath();
      c.fillStyle = (d.has('stripe') && i === 5) ? '#8a6ac9' : stripes[i];
      c.fill();
    }
    c.strokeStyle = 'rgba(160,90,110,.5)'; c.lineWidth = 2;
    c.beginPath(); c.arc(368, 214, 132, Math.PI, Math.PI * 2); c.stroke();
    for (let i = 0; i <= 7; i++) {
      const a = Math.PI + i * Math.PI / 7;
      P.circ(c, 368 + Math.cos(a) * 132, 214 + Math.sin(a) * 132, 5, '#e87aa0');
    }
    P.circ(c, 368, 204, 7, '#c95a84');
    // Tea table with cloth.
    P.poly(c, [[252, 392], [484, 392], [462, 452], [274, 452]], '#fff8ec');
    P.poly(c, [[252, 392], [484, 392], [478, 408], [258, 408]], '#f2e2cc');
    for (let x = 286; x < 470; x += 30) P.circ(c, x, 430, 4, 'rgba(232,122,160,.5)');
    c.save();
    c.beginPath(); c.moveTo(252, 392); c.lineTo(484, 392); c.lineTo(462, 452); c.lineTo(274, 452); c.closePath(); c.clip();
    c.globalAlpha = 0.16; c.fillStyle = '#e87aa0';
    for (let x = 262; x < 484; x += 26) c.fillRect(x, 392, 13, 60);
    for (let y = 392; y < 452; y += 22) c.fillRect(252, y, 232, 11);
    c.restore();
    c.fillStyle = '#f2e2cc';
    for (let x = 282; x <= 462; x += 24) P.circ(c, x, 452, 9, '#f2e2cc');
    c.fillStyle = '#8a6a4a'; c.fillRect(300, 452, 9, 30); c.fillRect(428, 452, 9, 30);
    // Teapot.
    P.ell(c, 322, 374, 30, 22, '#2e8a9e');
    P.ell(c, 322, 366, 24, 15, '#3aa3b8');
    P.poly(c, [[296, 372], [274, 358], [292, 386]], '#2e8a9e');
    c.strokeStyle = '#2e8a9e'; c.lineWidth = 7;
    c.beginPath(); c.arc(352, 372, 14, -1.1, 1.1); c.stroke();
    P.circ(c, 322, 348, 6, '#ffd94d');
    P.curve(c, [[282, 352], [276, 340], [284, 332]], 'rgba(255,255,255,.7)', 3);
    // Cake stand: three cupcakes here, four in the twin.
    P.line(c, 418, 392, 418, 364, '#b8a888', 5);
    P.ell(c, 418, 364, 44, 8, '#e8dcc0');
    const cupcake = (x, y, icing) => {
      P.poly(c, [[x - 11, y], [x + 11, y], [x + 8, y + 14], [x - 8, y + 14]], '#d9a441');
      P.circ(c, x, y - 3, 11, icing); P.circ(c, x - 6, y + 2, 7, icing); P.circ(c, x + 6, y + 2, 7, icing);
      P.circ(c, x, y - 13, 4, '#c73e4a');
    };
    cupcake(392, 348, '#f2a0bc'); cupcake(418, 344, '#fff6ec'); cupcake(444, 348, '#a8d8b8');
    if (d.has('cupcake')) cupcake(418, 322, '#c9b8f2');
    // Two teacups.
    const cup = (x, y) => {
      c.fillStyle = '#ffffff'; P.rr(c, x, y, 24, 15, 5); c.fill();
      c.strokeStyle = '#ffffff'; c.lineWidth = 3.5;
      c.beginPath(); c.arc(x + 27, y + 7, 6, -1.2, 1.2); c.stroke();
      P.ell(c, x + 12, y + 18, 17, 4, '#e8dcc0');
      P.circ(c, x + 12, y + 7, 4, '#e87aa0');
    };
    cup(268, 384); cup(452, 384);
    // Chairs: the right cushion swaps spots for stripes in the twin.
    const chair = (x, flip, striped) => {
      c.save(); c.translate(x, 0); c.scale(flip, 1);
      c.fillStyle = '#f4ead0';
      P.rr(c, -8, 348, 12, 78, 5); c.fill();
      P.rr(c, -8, 348, 52, 12, 5); c.fill();
      P.rr(c, -8, 408, 56, 11, 4); c.fill();
      c.fillRect(36, 419, 9, 44); c.fillRect(-4, 419, 9, 44);
      if (striped) {
        c.fillStyle = '#7ac9b8'; P.rr(c, 0, 384, 42, 26, 7); c.fill();
        c.fillStyle = '#ffffff';
        for (let i = 0; i < 4; i++) c.fillRect(5 + i * 10, 386, 4.5, 22);
      } else {
        c.fillStyle = '#e87aa0'; P.rr(c, 0, 384, 42, 26, 7); c.fill();
        P.circ(c, 12, 394, 4, '#ffffff'); P.circ(c, 28, 402, 4, '#ffffff'); P.circ(c, 32, 391, 3, '#ffffff');
      }
      c.restore();
    };
    chair(196, 1, false);
    chair(540, -1, d.has('cushion'));
    // Sun hat left on the left chair in the twin.
    if (d.has('hat')) {
      P.ell(c, 216, 374, 34, 9, '#e8c96a');
      P.ell(c, 216, 364, 19, 13, '#f7e3a8');
      c.strokeStyle = '#c9a84a'; c.lineWidth = 2.5;
      c.beginPath(); c.ellipse(216, 374, 34, 9, 0, 0, Math.PI * 2); c.stroke();
      c.fillStyle = '#e87aa0'; c.fillRect(198, 368, 36, 7);
      P.flower(c, 232, 366, 0.8, '#e87aa0', '#ffd94d');
    }
    // Watering can by the flower bed: sage here, coral in the twin.
    const can = d.has('can') ? '#e87a5a' : '#7a9e8a';
    c.fillStyle = can; P.rr(c, 104, 440, 42, 34, 7); c.fill();
    P.poly(c, [[104, 452], [76, 436], [82, 428], [106, 442]], can);
    P.circ(c, 78, 430, 7, can);
    c.strokeStyle = can; c.lineWidth = 6;
    c.beginPath(); c.arc(146, 456, 13, -1.2, 1.2); c.stroke();
    P.line(c, 112, 440, 138, 440, 'rgba(0,0,0,.2)', 4);
    // Flower beds front corners; the right bed blooms violet in the twin.
    const bed = (x0, violet) => {
      P.ell(c, x0 + 70, 488, 84, 20, '#5a4632');
      const r2 = P.rng(x0);
      for (let i = 0; i < 13; i++) {
        const x = x0 + 8 + r2() * 124, y = 462 + r2() * 26;
        P.line(c, x, y + 14, x, y + 3, '#3f7a4a', 2.5);
        P.flower(c, x, y, 0.95,
          violet ? ['#9a7ad9', '#b89ae8', '#7a5ac9'][i % 3]
                 : ['#e87aa0', '#ffd94d', '#ffffff', '#f28c5a'][i % 4], '#fff3b0');
      }
    };
    bed(2, false);
    bed(458, d.has('bed'));
    // Butterflies: one amber here; the twin adds a blue one over the table.
    const butterfly = (x, y, col) => {
      P.ell(c, x - 9, y - 5, 10, 7, col, -0.6);
      P.ell(c, x + 9, y - 5, 10, 7, col, 0.6);
      P.ell(c, x - 7, y + 6, 7, 5, col, 0.5);
      P.ell(c, x + 7, y + 6, 7, 5, col, -0.5);
      P.ell(c, x, y, 3, 10, '#4a3421');
    };
    butterfly(176, 210, '#f2a33d');
    if (d.has('butterfly')) butterfly(486, 168, '#5aa8e0');
  }

  // --------------------------------------------------------------- rooftops
  function building(c, x, w, top, col, seed, litFn) {
    c.fillStyle = col; c.fillRect(x, top, w, 500 - top);
    c.fillStyle = 'rgba(0,0,0,.22)'; c.fillRect(x, top, w, 10);
    const rnd = P.rng(seed);
    for (let wy = top + 26; wy < 478; wy += 38) {
      for (let wx = x + 14; wx < x + w - 18; wx += 34) {
        const lit = litFn ? litFn(wx, wy) : rnd() < 0.52;
        c.fillStyle = lit ? '#ffd98f' : '#2c3550';
        P.rr(c, wx, wy, 19, 25, 2); c.fill();
        if (lit) {
          c.fillStyle = 'rgba(255,190,110,.35)';
          P.rr(c, wx - 3, wy - 3, 25, 31, 3); c.fill();
          c.fillStyle = '#ffe9b8'; P.rr(c, wx, wy, 19, 25, 2); c.fill();
        }
        P.line(c, wx + 9.5, wy, wx + 9.5, wy + 25, 'rgba(40,30,40,.55)', 2);
      }
    }
  }

  function paintRooftops(c, d) {
    const sky = P.vgrad(c, 0, 420, [[0, '#2c2a55'], [0.45, '#6a4470'], [0.78, '#c96a5e'], [1, '#f2a65a']]);
    c.fillStyle = sky; c.fillRect(0, 0, 600, 500);
    const rnd = P.rng(55);
    for (let i = 0; i < 70; i++) {
      const y = rnd() * 190;
      P.circ(c, rnd() * 600, y, rnd() * 1.4 + 0.5, `rgba(255,246,220,${0.25 + (190 - y) / 260})`);
    }
    // Low sun disc behind the skyline.
    P.glow(c, 300, 356, 150, '#ffb36b', 0.65);
    P.circ(c, 300, 356, 52, '#ffb36b');
    // Moon: a sliver here, rounder in the twin.
    P.circ(c, 74, 66, 22, '#f4ead0');
    P.circ(c, d.has('moon') ? 64 : 84, 58, 19, '#38335e');
    P.cloud(c, 452, 84, 0.8, 'rgba(90,60,95,.85)', null);
    P.cloud(c, 196, 118, 0.62, 'rgba(120,75,105,.8)', null);
    P.cloud(c, 548, 168, 0.55, 'rgba(150,90,105,.75)', null);
    // Far skyline silhouette.
    c.fillStyle = '#453a63';
    [[0, 268, 70], [62, 232, 54], [122, 286, 66], [196, 248, 48], [356, 258, 58],
     [420, 226, 52], [478, 276, 64], [546, 244, 54]].forEach(([x, top, w]) =>
      c.fillRect(x, top, w, 500 - top));
    // Clock tower centre-left; the twin shows twenty past instead of ten to.
    c.fillStyle = '#5a4468'; c.fillRect(252, 196, 56, 304);
    P.poly(c, [[246, 196], [314, 196], [280, 148]], '#3d2f52');
    P.line(c, 280, 148, 280, 128, '#3d2f52', 4);
    P.circ(c, 280, 124, 4, '#ffd98f');
    P.circ(c, 280, 232, 23, '#f4ead0');
    P.circ(c, 280, 232, 23, null);
    c.strokeStyle = '#8a6a3a'; c.lineWidth = 3.5;
    c.beginPath(); c.arc(280, 232, 23, 0, Math.PI * 2); c.stroke();
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      P.line(c, 280 + Math.sin(a) * 17, 232 - Math.cos(a) * 17,
                280 + Math.sin(a) * 20, 232 - Math.cos(a) * 20, '#6e4a26', 2);
    }
    const minute = d.has('clock') ? 4 : 10; // 20 past vs 10 to
    const ma = minute * Math.PI / 30, ha = 6.8 * Math.PI / 6;
    P.line(c, 280, 232, 280 + Math.sin(ha) * 11, 232 - Math.cos(ha) * 11, '#3a2a3a', 4);
    P.line(c, 280, 232, 280 + Math.sin(ma) * 17, 232 - Math.cos(ma) * 17, '#3a2a3a', 3);
    P.circ(c, 280, 232, 3, '#b5523c');
    // Near buildings. One window on the left block lights up in the twin.
    building(c, -6, 168, 300, '#4a3a5e', 71,
      (wx, wy) => {
        if (wx > 90 && wx < 120 && wy > 350 && wy < 380) return d.has('window');
        return ((wx * 7 + wy * 13) % 10) < 5;
      });
    building(c, 330, 150, 322, '#54406a', 83, null);
    building(c, 486, 122, 286, '#46365c', 97, null);
    // Foreground roof slab we stand on.
    P.poly(c, [[0, 500], [0, 452], [600, 452], [600, 500]], '#33284a');
    P.line(c, 0, 452, 600, 452, '#241b38', 4);
    // Water tower on the right roof.
    P.line(c, 516, 286, 506, 224, '#2c2138', 6);
    P.line(c, 556, 286, 566, 224, '#2c2138', 6);
    P.line(c, 512, 256, 560, 256, '#2c2138', 4);
    c.fillStyle = '#7a4a3a'; P.rr(c, 500, 176, 72, 52, 8); c.fill();
    c.fillStyle = '#8f5a44'; c.fillRect(500, 190, 72, 6); c.fillRect(500, 208, 72, 6);
    P.poly(c, [[494, 178], [578, 178], [536, 146]], '#5a3428');
    // Antenna with a beacon; the twin's beacon is lit red.
    P.line(c, 404, 322, 404, 228, '#241b38', 5);
    P.line(c, 382, 248, 426, 248, '#241b38', 3.5);
    P.line(c, 388, 268, 420, 268, '#241b38', 3.5);
    if (d.has('beacon')) P.glow(c, 404, 222, 26, '#ff5a5a', 0.85);
    P.circ(c, 404, 222, 6, d.has('beacon') ? '#ff5a5a' : '#6a5a72');
    // Chimney with smoke; the twin's smoke curls into a heart-ish puff.
    c.fillStyle = '#5e4453'; c.fillRect(96, 398, 34, 56);
    c.fillStyle = '#4a3542'; c.fillRect(92, 390, 42, 12);
    const puff = (x, y, r, a) => P.circ(c, x, y, r, `rgba(232,220,235,${a})`);
    puff(113, 372, 13, 0.75); puff(104, 348, 17, 0.6); puff(116, 320, 21, 0.45); puff(102, 290, 25, 0.3);
    if (d.has('smoke')) {
      puff(150, 306, 15, 0.5); puff(168, 322, 13, 0.45); puff(158, 338, 14, 0.4);
    }
    // Laundry line across the foreground roof; one shirt changes colour.
    P.curve(c, [[150, 404], [300, 436], [452, 400]], 'rgba(20,14,30,.9)', 2.5);
    const garment = (x, y, col, kind) => {
      c.fillStyle = col;
      if (kind === 'shirt') {
        P.poly(c, [[x - 16, y], [x + 16, y], [x + 24, y + 14], [x + 13, y + 20],
                   [x + 13, y + 42], [x - 13, y + 42], [x - 13, y + 20], [x - 24, y + 14]], col);
      } else if (kind === 'sheet') {
        P.rr(c, x - 22, y, 44, 48, 3); c.fill();
        P.circ(c, x, y + 24, 9, 'rgba(255,255,255,.5)');
      } else {
        P.poly(c, [[x - 12, y], [x + 12, y], [x + 10, y + 44], [x + 2, y + 44],
                   [x, y + 22], [x - 2, y + 44], [x - 10, y + 44]], col);
      }
      P.circ(c, x - 10, y - 2, 3, '#d9b878'); P.circ(c, x + 10, y - 2, 3, '#d9b878');
    };
    garment(196, 416, '#e8e3d5', 'sheet');
    garment(262, 428, d.has('shirt') ? '#3d8ac9' : '#e87a5a', 'shirt');
    garment(326, 430, '#7ac9b8', 'pants');
    garment(392, 420, '#f2d88f', 'shirt');
    // Billboard on the middle building; its star turns into a heart-ish disc.
    c.fillStyle = '#2c2138'; P.rr(c, 348, 268, 116, 52, 5); c.fill();
    c.strokeStyle = '#ffd98f'; c.lineWidth = 3; P.rr(c, 348, 268, 116, 52, 5); c.stroke();
    if (d.has('billboard')) {
      P.circ(c, 382, 290, 11, '#ff7a9e'); P.circ(c, 398, 290, 11, '#ff7a9e');
      P.poly(c, [[372, 296], [408, 296], [390, 318]], '#ff7a9e');
    } else {
      P.star(c, 390, 294, 17, '#ffd94d');
    }
    P.text(c, 'HOTEL', 434, 294, 'bold 17px Georgia, serif', '#ffd98f');
    // Pigeons on the ledge; the twin gains a third.
    const pigeon = (x, y, flip) => {
      c.save(); c.translate(x, y); c.scale(flip, 1);
      P.ell(c, 0, 0, 15, 10, '#8a93a8');
      P.circ(c, 13, -9, 7, '#6a7a94');
      P.poly(c, [[19, -9], [27, -7], [19, -4]], '#e8a33d');
      P.poly(c, [[-13, -2], [-26, -9], [-24, 3]], '#6a7a94');
      P.circ(c, 15, -10, 1.8, '#1d2c3a');
      P.line(c, -3, 9, -3, 15, '#c96a5e', 2.5); P.line(c, 5, 9, 5, 15, '#c96a5e', 2.5);
      c.restore();
    };
    pigeon(64, 438, 1); pigeon(112, 440, -1);
    if (d.has('pigeon')) pigeon(160, 437, 1);
    // Cat silhouette on the right ledge; gone in the twin.
    if (!d.has('cat')) {
      P.ell(c, 528, 440, 22, 13, '#1d1626');
      P.circ(c, 546, 428, 11, '#1d1626');
      P.poly(c, [[538, 420], [540, 408], [546, 419]], '#1d1626');
      P.poly(c, [[548, 419], [554, 408], [556, 421]], '#1d1626');
      P.curve(c, [[508, 444], [490, 436], [494, 420]], '#1d1626', 6);
      P.circ(c, 549, 427, 2, '#ffd94d');
    }
    // Rooftop garden pots.
    const pot = (x, col) => {
      c.fillStyle = '#b5523c'; P.poly(c, [[x, 452], [x + 30, 452], [x + 25, 428], [x + 5, 428]], '#b5523c');
      P.ell(c, x + 15, 420, 17, 13, col); P.ell(c, x + 4, 428, 11, 9, col); P.ell(c, x + 26, 428, 11, 9, col);
    };
    pot(216, '#3f7a4e'); pot(452, '#4c8a5a');
    P.flower(c, 467, 412, 0.9, '#e87aa0', '#ffd94d');
  }

  // --------------------------------------------------------------- aquarium
  function paintAquarium(c, d) {
    const water = P.vgrad(c, 0, 500, [[0, '#1d6f96'], [0.45, '#155e86'], [1, '#0d3f63']]);
    c.fillStyle = water; c.fillRect(0, 0, 600, 500);
    // Light rays from the surface.
    c.save(); c.globalAlpha = 0.13; c.fillStyle = '#bfeaff';
    [[60, 90], [210, 130], [380, 100], [510, 140]].forEach(([x, w]) => {
      P.poly(c, [[x, 0], [x + w, 0], [x + w - 70, 500], [x - 110, 500]], '#bfeaff');
    });
    c.restore();
    // Surface shimmer.
    c.strokeStyle = 'rgba(200,240,255,.7)'; c.lineWidth = 3; c.lineCap = 'round';
    const rnd = P.rng(8);
    for (let i = 0; i < 16; i++) {
      const x = 10 + rnd() * 540, w = 22 + rnd() * 40;
      c.beginPath(); c.moveTo(x, 12 + rnd() * 10);
      c.quadraticCurveTo(x + w / 2, 6 + rnd() * 10, x + w, 12 + rnd() * 10); c.stroke();
    }
    // Sandy floor with ripples and pebbles.
    P.poly(c, [[0, 500], [0, 448], [140, 434], [320, 446], [470, 432], [600, 446], [600, 500]], '#d9c493');
    P.poly(c, [[0, 500], [0, 468], [200, 456], [420, 466], [600, 458], [600, 500]], '#c9b07e');
    c.strokeStyle = 'rgba(160,130,80,.55)'; c.lineWidth = 2.5;
    for (let i = 0; i < 12; i++) {
      const x = 20 + rnd() * 520, y = 452 + rnd() * 40;
      c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 18, y - 5, x + 38, y); c.stroke();
    }
    for (let i = 0; i < 18; i++) P.ell(c, 14 + rnd() * 572, 450 + rnd() * 44, 5 + rnd() * 6, 3.5, '#b8a888');
    // Rocks.
    P.poly(c, [[18, 452], [52, 402], [108, 396], [132, 452]], '#5a6a7a');
    P.poly(c, [[52, 402], [108, 396], [92, 452], [44, 452]], '#6a7c8e');
    P.poly(c, [[468, 452], [502, 408], [556, 402], [584, 452]], '#55677a');
    P.poly(c, [[502, 408], [556, 402], [540, 452], [494, 452]], '#66788c');
    // Seaweed forests; one frond flowers in the twin.
    const weed = (x, h, col, sway) => {
      c.beginPath();
      c.moveTo(x - 6, 452);
      c.quadraticCurveTo(x - 6 + sway, 452 - h * 0.55, x + sway * 1.6, 452 - h);
      c.quadraticCurveTo(x + 6 + sway, 452 - h * 0.55, x + 6, 452);
      c.closePath(); c.fillStyle = col; c.fill();
    };
    weed(34, 150, '#2e8a5e', 12); weed(56, 196, '#35a068', -10); weed(80, 128, '#277a50', 8);
    weed(520, 168, '#2e8a5e', -12); weed(546, 214, '#35a068', 10); weed(570, 140, '#277a50', -8);
    weed(150, 92, '#35a068', 7); weed(452, 104, '#2e8a5e', -7);
    if (d.has('weedflower')) {
      P.flower(c, 562, 232, 1.15, '#e87aa0', '#ffd94d');
      P.flower(c, 540, 262, 0.9, '#f2a0bc', '#ffd94d');
    }
    // Corals: branching staghorn left, brain coral right; twin adds a branch.
    const branch = (x, y, len, ang, wdt, col, depth) => {
      if (depth === 0 || len < 7) { P.circ(c, x, y, wdt * 0.7, col); return; }
      const x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len;
      P.line(c, x, y, x2, y2, col, wdt);
      branch(x2, y2, len * 0.74, ang - 0.42, wdt * 0.72, col, depth - 1);
      branch(x2, y2, len * 0.74, ang + 0.38, wdt * 0.72, col, depth - 1);
    };
    branch(120, 452, 42, -Math.PI / 2, 11, '#e87a8a', 4);
    if (d.has('coral')) branch(168, 452, 34, -Math.PI / 2 - 0.2, 9, '#f2a0b8', 3);
    P.ell(c, 486, 438, 40, 24, '#c96a8a');
    c.strokeStyle = 'rgba(120,50,80,.6)'; c.lineWidth = 2.5;
    for (let i = 0; i < 5; i++) {
      c.beginPath(); c.arc(486, 442, 8 + i * 7, Math.PI * 1.05, Math.PI * 1.95); c.stroke();
    }
    // Anemone with a clownfish.
    for (let i = 0; i < 11; i++) {
      const a = Math.PI + i * Math.PI / 10;
      P.curve(c, [[212, 452], [212 + Math.cos(a) * 22, 452 + Math.sin(a) * 26],
                  [212 + Math.cos(a) * 34, 452 + Math.sin(a) * 40]], '#9a6ad9', 6);
    }
    const fish = (x, y, s, body, stripe, flip) => {
      c.save(); c.translate(x, y); c.scale((flip || 1) * s, s);
      P.ell(c, 0, 0, 26, 14, body);
      P.poly(c, [[-24, 0], [-42, -14], [-42, 14]], body);
      if (stripe) {
        c.save();
        c.beginPath(); c.ellipse(0, 0, 26, 14, 0, 0, Math.PI * 2); c.clip();
        c.fillStyle = stripe;
        c.fillRect(2, -15, 9, 30); c.fillRect(-16, -15, 7, 30);
        c.restore();
      }
      P.ell(c, -2, 4, 10, 6, 'rgba(255,255,255,.35)', 0.5);
      P.circ(c, 15, -4, 3.6, '#ffffff'); P.circ(c, 16, -4, 2, '#14202e');
      c.restore();
    };
    fish(226, 410, 0.72, '#f28c3d', '#ffffff', 1);
    // School of blue tangs; one loses its stripe in the twin, one is missing.
    fish(150, 150, 1.0, '#3d8ac9', d.has('stripe') ? null : '#ffd94d', 1);
    fish(226, 116, 0.85, '#4a9ad9', '#ffd94d', 1);
    fish(300, 158, 0.92, '#357ab8', '#ffd94d', 1);
    if (!d.has('missing')) fish(196, 196, 0.7, '#5aa8e0', '#ffd94d', 1);
    fish(368, 104, 0.66, '#4a9ad9', '#ffd94d', 1);
    // Angelfish pair right.
    const angel = (x, y, s, col) => {
      P.ell(c, x, y, 17 * s, 24 * s, col);
      P.poly(c, [[x - 14 * s, y - 6 * s], [x - 34 * s, y - 26 * s], [x - 30 * s, y + 4 * s]], col);
      P.poly(c, [[x - 6 * s, y + 20 * s], [x - 22 * s, y + 40 * s], [x + 2 * s, y + 24 * s]], col);
      P.circ(c, x + 8 * s, y - 8 * s, 3 * s, '#14202e');
      P.line(c, x + 2 * s, y - 22 * s, x + 2 * s, y + 22 * s, 'rgba(20,32,46,.5)', 3.5 * s);
    };
    angel(478, 196, 1.0, '#f2d88f');
    angel(526, 248, 0.78, '#e8b8d8');
    // Turtle gliding centre; the twin's shell gains a bright spot pattern.
    P.ell(c, 330, 268, 52, 34, '#4a8a5e');
    P.ell(c, 330, 262, 44, 27, '#5aa870');
    const spots = [[312, 252], [338, 246], [352, 264], [322, 274], [346, 280]];
    spots.forEach(([x, y], i) => {
      P.ell(c, x, y, 11, 8, d.has('turtle') && i === 1 ? '#ffd94d' : '#3f7a50');
    });
    P.circ(c, 388, 256, 14, '#6db56a');
    P.circ(c, 393, 252, 2.6, '#14202e');
    P.ell(c, 396, 262, 5, 3, '#8ac98a');
    P.ell(c, 292, 296, 20, 9, '#5aa870', 0.7);
    P.ell(c, 362, 298, 20, 9, '#5aa870', -0.6);
    P.ell(c, 282, 246, 16, 8, '#6db56a', -0.7);
    // Jellyfish; the twin's glows pink and trails longer.
    const jelly = (x, y, s, col, glowCol) => {
      P.glow(c, x, y + 6, 44 * s, glowCol, 0.5);
      c.beginPath(); c.arc(x, y, 26 * s, Math.PI, 0); c.closePath();
      c.fillStyle = col; c.fill();
      P.ell(c, x - 8 * s, y - 12 * s, 9 * s, 6 * s, 'rgba(255,255,255,.55)', -0.4);
      c.strokeStyle = col; c.lineWidth = 3.5 * s; c.lineCap = 'round';
      for (let i = -2; i <= 2; i++) {
        c.beginPath();
        c.moveTo(x + i * 10 * s, y + 2);
        c.quadraticCurveTo(x + i * 13 * s, y + 30 * s, x + i * 9 * s, y + 58 * s);
        c.stroke();
      }
    };
    jelly(96, 120, 1.0, 'rgba(168,200,255,.85)', '#a8c8ff');
    jelly(512, 108, 0.8, d.has('jelly') ? 'rgba(255,150,200,.9)' : 'rgba(168,200,255,.85)',
          d.has('jelly') ? '#ff96c8' : '#a8c8ff');
    // Treasure chest; the gem in the lid changes colour in the twin.
    c.fillStyle = '#7a5230'; P.rr(c, 262, 404, 84, 48, 6); c.fill();
    c.fillStyle = '#8f6238'; P.rr(c, 262, 404, 84, 16, 6); c.fill();
    c.fillStyle = '#5a3d26'; c.fillRect(262, 424, 84, 7);
    c.fillStyle = '#d9a441'; c.fillRect(296, 404, 16, 48);
    P.rr(c, 296, 420, 16, 18, 3); c.fillStyle = '#f2c95a'; c.fill();
    P.circ(c, 304, 429, 4, '#5a3d26');
    P.circ(c, 282, 412, 7, d.has('gem') ? '#3dd9c9' : '#e84a6a');
    P.circ(c, 326, 412, 7, '#e84a6a');
    P.circ(c, 250, 448, 8, '#f2c95a'); P.circ(c, 362, 450, 7, '#f2c95a'); P.circ(c, 344, 456, 6, '#d9a441');
    // Clam: shut here, open with a pearl in the twin.
    if (d.has('clam')) {
      P.ell(c, 416, 448, 30, 13, '#c9a8d9');
      c.save(); c.translate(416, 444); c.rotate(-0.62);
      P.ell(c, 0, -12, 30, 14, '#b893cc'); c.restore();
      P.glow(c, 416, 438, 26, '#ffffff', 0.65);
      P.circ(c, 416, 440, 10, '#fdf6ec');
      P.circ(c, 412, 436, 3.5, '#ffffff');
    } else {
      P.ell(c, 416, 446, 30, 15, '#b893cc');
      c.strokeStyle = 'rgba(90,60,120,.6)'; c.lineWidth = 2.5;
      for (let i = -2; i <= 2; i++) {
        c.beginPath(); c.moveTo(416 + i * 11, 434); c.lineTo(416 + i * 13, 458); c.stroke();
      }
    }
    // Starfish on the sand: orange here, violet in the twin.
    const starfish = (x, y, r, col) => {
      c.save(); c.translate(x, y); c.rotate(0.4);
      for (let i = 0; i < 5; i++) {
        const a = i * Math.PI * 2 / 5 - Math.PI / 2;
        P.ell(c, Math.cos(a) * r * 0.62, Math.sin(a) * r * 0.62, r * 0.52, r * 0.3, col, a);
      }
      P.circ(c, 0, 0, r * 0.42, col);
      P.circ(c, 0, 0, r * 0.16, 'rgba(255,255,255,.55)');
      c.restore();
    };
    starfish(176, 466, 24, d.has('starfish') ? '#9a6ad9' : '#f28c3d');
    starfish(540, 470, 17, '#e87a8a');
    // Seahorse by the right weed.
    c.strokeStyle = '#f2c95a'; c.lineWidth = 9; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(462, 330);
    c.quadraticCurveTo(440, 352, 452, 378);
    c.quadraticCurveTo(462, 398, 446, 406);
    c.stroke();
    P.circ(c, 466, 324, 11, '#f2c95a');
    P.poly(c, [[474, 320], [492, 326], [474, 332]], '#f2c95a');
    P.circ(c, 468, 321, 2.4, '#14202e');
    P.ell(c, 444, 352, 12, 7, 'rgba(242,201,90,.7)', -0.7);
    // Bubble columns; the twin adds a third column by the chest.
    const bubbles = (x, seed) => {
      const r2 = P.rng(seed);
      for (let i = 0; i < 9; i++) {
        const y = 440 - i * 44 - r2() * 16;
        const bx = x + Math.sin(i * 1.4) * 7;
        const r = 3.5 + r2() * 5;
        c.strokeStyle = 'rgba(220,245,255,.85)'; c.lineWidth = 1.8;
        c.beginPath(); c.arc(bx, y, r, 0, Math.PI * 2); c.stroke();
        P.circ(c, bx - r * 0.35, y - r * 0.35, r * 0.28, 'rgba(255,255,255,.9)');
      }
    };
    bubbles(66, 4);
    bubbles(556, 6);
    if (d.has('bubbles')) bubbles(304, 9);
    // Tiny background fish silhouettes.
    const r3 = P.rng(23);
    for (let i = 0; i < 14; i++) {
      const x = 30 + r3() * 540, y = 60 + r3() * 240;
      P.ell(c, x, y, 9, 4, 'rgba(160,215,245,.5)');
      P.poly(c, [[x - 8, y], [x - 15, y - 5], [x - 15, y + 5]], 'rgba(160,215,245,.5)');
    }
  }

  return [
    {
      id: 'garden', title: 'Garden Tea', subtitle: 'Cupcakes under the parasol',
      level: 4, time: 195,
      diffs: [
        { id: 'bird', x: 75, y: 316, r: 32, label: 'a bird moved in' },
        { id: 'stripe', x: 466, y: 152, r: 44, label: 'a violet parasol stripe' },
        { id: 'butterfly', x: 486, y: 168, r: 34, label: 'a second butterfly' },
        { id: 'cupcake', x: 418, y: 326, r: 34, label: 'a fourth cupcake' },
        { id: 'hat', x: 216, y: 368, r: 38, label: 'a sun hat on the chair' },
        { id: 'cushion', x: 519, y: 397, r: 38, label: 'a striped cushion' },
        { id: 'can', x: 116, y: 448, r: 42, label: 'a coral watering can' },
        { id: 'bed', x: 528, y: 474, r: 48, label: 'violet flowers' },
      ],
      paint: paintGarden,
    },
    {
      id: 'rooftops', title: 'Rooftops at Dusk', subtitle: 'Laundry, pigeons, last light',
      level: 5, time: 210,
      diffs: [
        { id: 'moon', x: 74, y: 66, r: 36, label: 'a rounder moon' },
        { id: 'clock', x: 280, y: 232, r: 36, label: 'twenty past, not ten to' },
        { id: 'beacon', x: 404, y: 222, r: 32, label: 'the beacon is lit' },
        { id: 'billboard', x: 390, y: 294, r: 42, label: 'a heart over the hotel' },
        { id: 'window', x: 104, y: 364, r: 34, label: 'one more lit window' },
        { id: 'smoke', x: 140, y: 320, r: 44, label: 'extra chimney smoke' },
        { id: 'shirt', x: 262, y: 448, r: 38, label: 'a blue shirt on the line' },
        { id: 'pigeon', x: 160, y: 437, r: 34, label: 'a third pigeon' },
        { id: 'cat', x: 528, y: 432, r: 40, label: 'the roof cat has gone' },
      ],
      paint: paintRooftops,
    },
    {
      id: 'aquarium', title: 'The Quiet Reef', subtitle: 'Ten small changes, deep down',
      level: 6, time: 240,
      diffs: [
        { id: 'jelly', x: 512, y: 108, r: 42, label: 'a pink jellyfish' },
        { id: 'stripe', x: 150, y: 150, r: 40, label: 'a tang lost its stripe' },
        { id: 'missing', x: 196, y: 196, r: 36, label: 'one fish is missing' },
        { id: 'turtle', x: 338, y: 252, r: 42, label: 'a golden shell spot' },
        { id: 'weedflower', x: 552, y: 248, r: 40, label: 'flowers on the seaweed' },
        { id: 'coral', x: 168, y: 420, r: 40, label: 'a new coral branch' },
        { id: 'bubbles', x: 304, y: 300, r: 46, label: 'a third bubble column' },
        { id: 'gem', x: 282, y: 412, r: 32, label: 'a teal gem in the chest' },
        { id: 'clam', x: 416, y: 440, r: 40, label: 'the clam holds a pearl' },
        { id: 'starfish', x: 176, y: 466, r: 36, label: 'a violet starfish' },
      ],
      paint: paintAquarium,
    },
  ];
})();
