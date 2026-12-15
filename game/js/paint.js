// DOUBLETAKE painting kit: small canvas helpers every scene painter shares.
// Scene space is always 600x500 logical units; panels scale it to fit.
'use strict';
const Paint = (() => {
  const W = 600, H = 500;

  function rr(c, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + rad, y);
    c.arcTo(x + w, y, x + w, y + h, rad);
    c.arcTo(x + w, y + h, x, y + h, rad);
    c.arcTo(x, y + h, x, y, rad);
    c.arcTo(x, y, x + w, y, rad);
    c.closePath();
  }
  function circ(c, x, y, r, fill) {
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
    if (fill) { c.fillStyle = fill; c.fill(); }
  }
  function ell(c, x, y, rx, ry, fill, rot) {
    c.beginPath(); c.ellipse(x, y, rx, ry, rot || 0, 0, Math.PI * 2);
    if (fill) { c.fillStyle = fill; c.fill(); }
  }
  function poly(c, pts, fill) {
    c.beginPath();
    c.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
    c.closePath();
    if (fill) { c.fillStyle = fill; c.fill(); }
  }
  function line(c, x1, y1, x2, y2, stroke, width, cap) {
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
    c.strokeStyle = stroke; c.lineWidth = width || 2;
    c.lineCap = cap || 'round'; c.stroke();
  }
  function curve(c, pts, stroke, width) {
    c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i + 1 < pts.length; i += 2) {
      c.quadraticCurveTo(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]);
    }
    c.strokeStyle = stroke; c.lineWidth = width || 2; c.lineCap = 'round'; c.stroke();
  }
  // Vertical gradient band from y0..y1 through colour stops [[pos, colour], ...].
  function vgrad(c, y0, y1, stops) {
    const g = c.createLinearGradient(0, y0, 0, y1);
    for (const [p, col] of stops) g.addColorStop(p, col);
    return g;
  }
  function glow(c, x, y, r, colour, alpha) {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, colour);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    c.save(); c.globalAlpha = alpha == null ? 0.55 : alpha;
    c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
    c.restore();
  }
  // Deterministic pseudo-random from a seed, so both panels agree exactly.
  function rng(seed) {
    let s = seed >>> 0;
    return () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }
  function cloud(c, x, y, s, fill, shade) {
    ell(c, x, y, 46 * s, 17 * s, fill);
    ell(c, x - 30 * s, y + 5 * s, 30 * s, 13 * s, fill);
    ell(c, x + 32 * s, y + 5 * s, 32 * s, 14 * s, fill);
    ell(c, x + 2 * s, y - 12 * s, 30 * s, 16 * s, fill);
    if (shade) ell(c, x + 4 * s, y + 10 * s, 40 * s, 9 * s, shade);
  }
  function star(c, x, y, r, fill) {
    c.beginPath();
    for (let i = 0; i < 10; i++) {
      const ang = -Math.PI / 2 + i * Math.PI / 5;
      const rad = i % 2 === 0 ? r : r * 0.45;
      const px = x + Math.cos(ang) * rad, py = y + Math.sin(ang) * rad;
      if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
    }
    c.closePath(); c.fillStyle = fill; c.fill();
  }
  function sparkle(c, x, y, r, fill) {
    poly(c, [[x, y - r], [x + r * 0.22, y - r * 0.22], [x + r, y],
             [x + r * 0.22, y + r * 0.22], [x, y + r],
             [x - r * 0.22, y + r * 0.22], [x - r, y],
             [x - r * 0.22, y - r * 0.22]], fill);
  }
  function bird(c, x, y, s, stroke) {
    curve(c, [[x - 13 * s, y], [x - 5 * s, y - 7 * s], [x, y]], stroke, 2.4 * s);
    curve(c, [[x, y], [x + 5 * s, y - 7 * s], [x + 13 * s, y]], stroke, 2.4 * s);
  }
  function pine(c, x, y, s, dark, light) {
    c.fillStyle = '#5a3d26'; c.fillRect(x - 3 * s, y - 14 * s, 6 * s, 14 * s);
    for (let i = 0; i < 3; i++) {
      const wdt = (30 - i * 7) * s, top = y - (58 - i * 16) * s, bot = y - (12 + i * 13) * s;
      poly(c, [[x - wdt / 2, bot], [x + wdt / 2, bot], [x, top]], i % 2 ? light : dark);
    }
  }
  function leafTree(c, x, y, s, trunk, greens) {
    c.fillStyle = trunk;
    poly(c, [[x - 5 * s, y], [x + 5 * s, y], [x + 2.5 * s, y - 46 * s], [x - 2.5 * s, y - 46 * s]], trunk);
    line(c, x, y - 34 * s, x - 20 * s, y - 56 * s, trunk, 5 * s);
    line(c, x, y - 38 * s, x + 22 * s, y - 60 * s, trunk, 5 * s);
    const blobs = [[0, -78, 34], [-28, -60, 24], [28, -62, 25], [-12, -92, 22], [16, -94, 20], [0, -58, 26]];
    blobs.forEach(([dx, dy, r], i) => circ(c, x + dx * s, y + dy * s, r * s, greens[i % greens.length]));
  }
  function flower(c, x, y, s, petal, centre) {
    for (let i = 0; i < 5; i++) {
      const a = i * Math.PI * 2 / 5 - Math.PI / 2;
      ell(c, x + Math.cos(a) * 6 * s, y + Math.sin(a) * 6 * s, 5.5 * s, 4 * s, petal, a);
    }
    circ(c, x, y, 3.4 * s, centre);
  }
  function grassTuft(c, x, y, s, colour) {
    for (let i = -2; i <= 2; i++) {
      curve(c, [[x + i * 3 * s, y], [x + i * 5 * s, y - 9 * s], [x + i * 7 * s, y - 15 * s]], colour, 2 * s);
    }
  }
  function windowPane(c, x, y, w, h, frame, glass, lit) {
    c.fillStyle = frame; rr(c, x - 3, y - 3, w + 6, h + 6, 3); c.fill();
    c.fillStyle = lit || glass; c.fillRect(x, y, w, h);
    line(c, x + w / 2, y, x + w / 2, y + h, frame, 3);
    line(c, x, y + h / 2, x + w, y + h / 2, frame, 3);
    c.save(); c.globalAlpha = 0.35; c.fillStyle = '#ffffff';
    poly(c, [[x + 3, y + h - 4], [x + w * 0.45, y + 3], [x + w * 0.68, y + 3], [x + w * 0.3, y + h - 4]], '#ffffff');
    c.restore();
  }
  function bookSpine(c, x, y, w, h, colour, band) {
    c.fillStyle = colour; rr(c, x, y, w, h, 2); c.fill();
    c.fillStyle = band || 'rgba(255,240,200,.75)';
    c.fillRect(x + 2, y + 7, w - 4, 2.5);
    c.fillRect(x + 2, y + h - 11, w - 4, 2.5);
  }
  function text(c, str, x, y, font, fill, align) {
    c.font = font; c.fillStyle = fill; c.textAlign = align || 'center';
    c.textBaseline = 'middle'; c.fillText(str, x, y);
  }
  return { W, H, rr, circ, ell, poly, line, curve, vgrad, glow, rng,
           cloud, star, sparkle, bird, pine, leafTree, flower, grassTuft,
           windowPane, bookSpine, text };
})();
