// Motor do documentário. Usado pelo HTML e pelo Remotion.
// Tudo é desenhado por código: cenários, personagens, câmera, tom frio, grão.
export const W = 1080, H = 1920, FPS = 30, TOTAL = 1770;
const cl = (v, a, b) => Math.min(1, Math.max(0, (v - a) / (b - a)));
const ease = t => (t < .5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t));
const rnd = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const TAU = 6.2832;

// ---------- roteiro ----------
export const SC = [
  [0, 5, 'fade', 2, 'Gancho'], [5, 15, 'fade', 3, 'Problema 1'], [15, 26, 'fade', 3, 'Problema 2'],
  [26, 38, 'fade', 3, 'Problema 3'], [38, 51, 'dip', 3, 'Virada'], [51, 59, 'fade', 2, 'Pergunta final'],
];
const sec = n => Math.round(n * FPS), IN = { fade: 14, dip: 12, cut: 5 };
const B = [];
SC.forEach(([a, b, tr, n], si) => { const L = (b - a) / n; for (let i = 0; i < n; i++) B.push({ key: 'cena' + (si + 1) + 'abc'[i], kind: i ? 'cut' : tr, start: sec(a + L * i), end: sec(a + L * (i + 1)) }); });
export const TL = B.map((s, j) => { const n = B[j + 1]; return { ...s, inF: j ? IN[s.kind] : 15, ext: n && n.kind !== 'dip' ? IN[n.kind] : 0, out: n ? (n.kind === 'dip' ? 12 : 0) : 20 }; });

// ---------- personagens (ilustração 2D, desenhada por formas) ----------
// sup = líder supremo (fictício). a, b, c = dirigentes fictícios de grupos diferentes.
const CH = {
  sup: { skin: '#d6a47a', hair: '#e6eaee', beard: 'long', hat: 'turban', hc: '#14171c', hc2: '#2a2f38', cloth: '#454c55', vest: '#1c2026', trou: '#2d3238', shoe: '#0c0e11', age: 1 },
  a: { skin: '#c8935f', hair: '#1a1511', beard: 'short', hat: 'turban', hc: '#e9e5da', hc2: '#c9c3b3', cloth: '#d8d2c0', vest: '#5d6c47', trou: '#c3bca7', shoe: '#3a2a1f', age: 0 },
  b: { skin: '#d8a578', hair: '#2b2018', beard: 'trim', hat: 'pakol', hc: '#6d6459', hc2: '#8a8073', cloth: '#7b8c9c', vest: '#22364a', trou: '#5a697b', shoe: '#1a1d22', age: 0 },
  c: { skin: '#bb855d', hair: '#4a443d', beard: 'short', hat: 'turban', hc: '#5b3a2b', hc2: '#7a4e3a', cloth: '#93846a', vest: '#6c2d35', trou: '#7c6e58', shoe: '#2a1d16', age: 1 },
};
const BEARD = {
  long: 'M -43 -462 Q -48 -418 -30 -366 Q 0 -346 30 -366 Q 48 -418 43 -462 Q 34 -436 22 -433 Q 0 -427 -22 -433 Q -34 -436 -43 -462 Z',
  short: 'M -43 -462 Q -46 -424 -22 -413 Q 0 -407 22 -413 Q 46 -424 43 -462 Q 34 -436 22 -433 Q 0 -427 -22 -433 Q -34 -436 -43 -462 Z',
  trim: 'M -41 -460 Q -42 -428 -22 -419 Q 0 -413 22 -419 Q 42 -428 41 -460 Q 32 -440 22 -434 Q 0 -428 -22 -434 Q -32 -440 -41 -460 Z',
};
const BROW = {
  neutral: ['M -28 -487 Q -18 -491 -8 -487', 'M 8 -487 Q 18 -491 28 -487'],
  calm: ['M -28 -488 Q -18 -494 -8 -488', 'M 8 -488 Q 18 -494 28 -488'],
  worried: ['M -28 -485 Q -18 -489 -8 -497', 'M 8 -497 Q 18 -489 28 -485'],
  angry: ['M -28 -495 Q -18 -490 -8 -482', 'M 8 -482 Q 18 -490 28 -495'],
};
const MOUTH = {
  neutral: 'M -9 -437 Q 0 -435 9 -437', calm: 'M -10 -438 Q 0 -432 10 -438',
  worried: 'M -9 -433 Q 0 -440 9 -433', angry: 'M -10 -433 Q 0 -440 10 -433',
};

function tree(o) {
  const arm = (x, k) => ({ t: 'g', px: x, py: -390, a: k > 0 ? 'armL' : 'armR', k, ch: [
    { t: 'r', x: -13, y: -4, w: 26, h: 92, r: 12, f: o.cloth },
    { t: 'g', px: 0, py: 84, a: k > 0 ? 'foreL' : 'foreR', k, ch: [
      { t: 'r', x: -12, y: 0, w: 24, h: 76, r: 11, f: o.cloth },
      { t: 'r', x: -13, y: 62, w: 26, h: 10, r: 4, f: o.vest },
      { t: 'e', x: 0, y: 86, rx: 12, ry: 15, f: o.skin }] }] });
  const leg = (x, a) => ({ t: 'g', px: x, py: -250, a, k: 1, ch: [
    { t: 'r', x: -17, y: 0, w: 34, h: 232, r: 10, f: o.trou },
    { t: 'e', x: x > 0 ? 4 : -4, y: 238, rx: 22, ry: 11, f: o.shoe }] });
  const eye = x => ({ t: 'g', px: x, py: -473, a: 'blink', ch: [
    { t: 'e', x, y: -473, rx: 9, ry: 6, f: '#f2f1ec' },
    { t: 'g', a: 'look', ch: [{ t: 'e', x, y: -473, rx: 4.2, ry: 4.4, f: '#17110d' }] }] });
  const hat = o.hat === 'turban' ? [
    { t: 'e', x: 0, y: -522, rx: 57, ry: 28, f: o.hc },
    { t: 'p', d: 'M -55 -518 Q 0 -548 55 -518', s: o.hc2, w: 5 },
    { t: 'p', d: 'M -50 -502 Q 0 -528 50 -502', s: o.hc2, w: 4 },
    { t: 'p', d: 'M -44 -534 Q 0 -554 44 -534', s: o.hc2, w: 4 },
    { t: 'p', d: 'M 36 -526 Q 78 -490 68 -418 L 52 -424 Q 60 -480 30 -506 Z', f: o.hc },
    { t: 'p', d: 'M 44 -480 Q 62 -470 60 -440', s: o.hc2, w: 3 }] : [
    { t: 'p', d: 'M -50 -496 Q -54 -544 -22 -556 Q 0 -562 22 -556 Q 54 -544 50 -496 Q 0 -508 -50 -496 Z', f: o.hc },
    { t: 'e', x: 0, y: -497, rx: 52, ry: 10, f: o.hc2 }];
  const age = o.age ? [
    { t: 'p', d: 'M -26 -463 Q -18 -460 -10 -463', s: 'rgba(60,30,10,.35)', w: 2 }, { t: 'p', d: 'M 10 -463 Q 18 -460 26 -463', s: 'rgba(60,30,10,.35)', w: 2 },
    { t: 'p', d: 'M -34 -474 L -29 -477', s: 'rgba(60,30,10,.35)', w: 2 }, { t: 'p', d: 'M 34 -474 L 29 -477', s: 'rgba(60,30,10,.35)', w: 2 }] : [];
  const brows = Object.keys(BROW).flatMap(m => BROW[m].map(d => ({ t: 'p', d, s: o.hair, w: o.age ? 6 : 5, m: [m] })));
  const mouths = Object.keys(MOUTH).map(m => ({ t: 'p', d: MOUTH[m], s: '#3a1d17', w: 3, m: [m], tk: 0 }));
  return { t: 'g', a: 'bob', ch: [
    leg(-20, 'legL'), leg(20, 'legR'),
    { t: 'p', d: 'M -58 -402 Q -62 -330 -52 -250 L -68 -138 Q 0 -122 68 -138 L 52 -250 Q 62 -330 58 -402 Q 0 -388 -58 -402 Z', f: o.cloth },
    { t: 'p', d: 'M 8 -396 Q 60 -392 58 -402 Q 62 -330 52 -250 L 68 -138 Q 30 -130 8 -132 Z', f: 'rgba(0,0,0,.14)' },
    { t: 'p', d: 'M -56 -400 L -60 -246 Q 0 -222 60 -246 L 56 -400 Q 0 -382 -56 -400 Z', f: o.vest },
    { t: 'p', d: 'M -15 -394 L 0 -296 L 15 -394 Z', f: o.cloth },
    { t: 'p', d: 'M 0 -296 L 0 -236', s: 'rgba(0,0,0,.3)', w: 2 },
    { t: 'p', d: 'M 26 -300 L 46 -300 L 44 -270 L 28 -270 Z', s: 'rgba(0,0,0,.28)', w: 2 },
    arm(-57, 1), arm(57, -1),
    { t: 'r', x: -15, y: -424, w: 30, h: 40, r: 8, f: o.skin },
    { t: 'p', d: 'M -15 -420 Q 0 -404 15 -420 L 15 -410 Q 0 -394 -15 -410 Z', f: 'rgba(60,30,10,.25)' },
    { t: 'g', px: 0, py: -410, a: 'head', ch: [
      { t: 'e', x: -45, y: -470, rx: 7, ry: 12, f: o.skin }, { t: 'e', x: 45, y: -470, rx: 7, ry: 12, f: o.skin },
      { t: 'e', x: 0, y: -470, rx: 44, ry: 54, f: o.skin },
      { t: 'p', d: 'M 8 -520 Q 50 -496 42 -450 Q 34 -424 8 -417 Q 30 -468 8 -520 Z', f: 'rgba(60,30,10,.16)' },
      { t: 'p', d: BEARD[o.beard], f: o.hair },
      { t: 'p', d: 'M -22 -448 Q -10 -456 0 -451 Q 10 -456 22 -448 Q 12 -439 0 -443 Q -12 -439 -22 -448 Z', f: o.hair },
      { t: 'p', d: 'M 0 -474 Q 8 -457 -2 -454', s: 'rgba(60,30,10,.45)', w: 2.6 },
      ...age, eye(-17), eye(17), ...brows, ...mouths,
      { t: 'e', x: 0, y: -437, rx: 8, ry: 7, f: '#3a1515', tk: 1 },
      ...hat] },
  ] };
}
const TR = {}; Object.keys(CH).forEach(k => { TR[k] = tree(CH[k]); });

function pose(act, t, ph) {
  const s = t + ph, bt = s % 3.4;
  const o = { bob: Math.sin(s * 2) * 1.5, head: Math.sin(s * 1.1) * 1.6, armL: 6 + Math.sin(s * 1.3) * 2, armR: 6 + Math.sin(s * 1.3 + 1) * 2, foreL: -6, foreR: -6, legL: 0, legR: 0, blink: bt < .15 ? 1 - Math.sin(bt / .15 * Math.PI) * .92 : 1, mouth: 0, look: Math.sin(s * .7) * 2 };
  const talk = k => Math.abs(Math.sin(s * k)) * (.45 + .55 * Math.abs(Math.sin(s * 2.3)));
  if (act === 'talk') { o.mouth = talk(9); o.head += Math.sin(s * 3) * 2.5; o.armR = 24 + Math.sin(s * 3.2) * 12; o.foreR = -62 + Math.sin(s * 3.2 + 1) * 22; }
  if (act === 'argue') { o.mouth = talk(11); o.head += Math.sin(s * 5) * 4; o.bob += Math.sin(s * 8) * 1.5; o.armL = 34 + Math.sin(s * 4.3) * 16; o.armR = 34 + Math.sin(s * 4.3 + 2) * 16; o.foreL = -60 + Math.sin(s * 4.3 + .6) * 28; o.foreR = -60 + Math.sin(s * 4.3 + 2.6) * 28; }
  if (act === 'open') { o.mouth = talk(7) * .7; o.armL = o.armR = 40 + Math.sin(s * 2) * 3; o.foreL = o.foreR = -38; }
  if (act === 'walk') { const w = Math.sin(s * 5); o.legL = w * 24; o.legR = -w * 24; o.armL = 8 - w * 14; o.armR = 8 + w * 14; o.bob = -Math.abs(w) * 6; }
  if (act === 'think') { o.armR = 14; o.foreR = -150; o.head += 4; }
  o.tk = o.mouth > .05; return o;
}

const P2 = {}; const pth = d => P2[d] || (P2[d] = new Path2D(d));
function node(g, n, ps, mood) {
  if (n.m && !n.m.includes(mood)) return;
  if (n.tk === 1 && !ps.tk) return; if (n.tk === 0 && ps.tk) return;
  g.save();
  if (n.t === 'g') {
    const px = n.px || 0, py = n.py || 0, a = n.a ? ps[n.a] : 0;
    g.translate(px, py);
    if (n.a === 'bob') g.translate(0, a); else if (n.a === 'blink') g.scale(1, a); else if (n.a === 'look') g.translate(a, 0); else if (n.a) g.rotate(a * (n.k || 1) * Math.PI / 180);
    g.translate(-px, -py);
    n.ch.forEach(c => node(g, c, ps, mood));
  } else {
    g.beginPath();
    if (n.t === 'e') g.ellipse(n.x, n.y, n.rx, n.ry, 0, 0, TAU); else if (n.t === 'r') g.roundRect(n.x, n.y, n.w, n.h, n.r);
    if (n.f) { g.fillStyle = n.f; n.t === 'p' ? g.fill(pth(n.d)) : g.fill(); }
    if (n.s) { g.strokeStyle = n.s; g.lineWidth = n.w; g.lineCap = 'round'; g.stroke(pth(n.d)); }
  }
  g.restore();
}
function person(g, id, x, y, s, flip, act, mood, t) {
  const ps = pose(act, t, id.charCodeAt(0) * .7); ps.look += 3;
  g.save(); g.translate(x, y); g.scale(flip ? -s : s, s);
  g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(0, 2, 72, 12, 0, 0, TAU); g.fill();
  node(g, TR[id], ps, mood); g.restore();
}

// ---------- cenários ilustrados ----------
const SK = { dawn: ['#0b1d30', '#2d5370', '#a9c0cf'], dusk: ['#0a1020', '#2b3552', '#8f8088'], night: ['#030609', '#0a1624', '#1a2d42'], morn: ['#10263d', '#4a7596', '#dde7ea'] };
const MT = { dawn: ['#4a6a85', '#2d4961', '#17293a'], dusk: ['#4b4a63', '#2c3048', '#141a2a'], night: ['#142235', '#0c1827', '#060d16'], morn: ['#7f9db2', '#51748f', '#2b4a62'] };
function sky(g, k, hy) {
  const c = SK[k], gr = g.createLinearGradient(0, 0, 0, hy); gr.addColorStop(0, c[0]); gr.addColorStop(.6, c[1]); gr.addColorStop(1, c[2]);
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  if (k === 'night') { g.fillStyle = 'rgba(220,235,255,.8)'; for (let i = 0; i < 70; i++) g.fillRect(rnd(i) * W, rnd(i + 99) * hy * .8, 2, 2); }
}
function mts(g, k, hy) {
  MT[k].forEach((col, i) => { g.fillStyle = col; g.beginPath(); g.moveTo(0, H);
    for (let x = 0; x <= W; x += 12) g.lineTo(x, hy - 120 + i * 70 - (Math.abs(Math.sin(x * .006 + i * 2)) * 170 + Math.abs(Math.sin(x * .017 + i)) * 60) * (1 - i * .25));
    g.lineTo(W, H); g.fill(); });
  const f = g.createLinearGradient(0, hy - 160, 0, hy + 60); f.addColorStop(0, 'rgba(190,210,225,0)'); f.addColorStop(1, 'rgba(190,210,225,.28)'); g.fillStyle = f; g.fillRect(0, hy - 160, W, 220);
}
function city(g, k) {
  const hy = 1150; sky(g, k, hy); mts(g, k, hy);
  const lit = k === 'night' ? .5 : k === 'dusk' ? .28 : .06;
  for (let r = 0; r < 7; r++) {
    const y = 1180 + r * 80, sc = .5 + r * .24;
    g.fillStyle = `hsl(215,${14 + r * 2}%,${7 + r * 2}%)`; g.fillRect(0, y, W, H - y);
    for (let x = -30 + (r * 37) % 90; x < W + 40; x += Math.round(50 * sc)) {
      const hh = (34 + rnd(x + r * 99) * 44) * sc, ww = (44 + rnd(x * 3 + r) * 26) * sc;
      g.fillStyle = `hsl(215,${16 + r * 2}%,${9 + r * 2.4 + rnd(x + r) * 3}%)`; g.fillRect(x, y - hh, ww, hh + 4);
      if (rnd(x + r * 7) < lit) { g.fillStyle = '#e8c27a'; g.fillRect(x + ww * .3, y - hh * .6, ww * .2, hh * .18); }
    }
  }
}
function build(g, k) {
  sky(g, k, 1250); mts(g, k, 1250);
  const wall = k === 'morn' ? '#5f7a91' : '#26384a', dk = k === 'morn' ? '#3f566b' : '#16232f';
  g.fillStyle = dk; g.fillRect(0, 1250, W, H - 1250);
  g.fillStyle = wall; g.fillRect(90, 1050, 900, 450); g.fillRect(300, 850, 480, 650);
  g.beginPath(); g.moveTo(280, 850); g.lineTo(540, 700); g.lineTo(800, 850); g.closePath(); g.fillStyle = dk; g.fill();
  for (let i = 0; i < 6; i++) { g.fillStyle = k === 'morn' ? '#8fa7b9' : '#33495e'; g.fillRect(325 + i * 76, 880, 26, 620); }
  for (let r = 0; r < 3; r++) for (let c = 0; c < 8; c++) { const x = c < 4 ? 120 + c * 44 : 770 + (c - 4) * 54; g.fillStyle = rnd(r * 9 + c) < .6 && k === 'dusk' ? '#e8c27a' : '#1b2a38'; g.fillRect(x, 1090 + r * 120, 28, 70); }
  for (let i = 0; i < 9; i++) { g.fillStyle = i % 2 ? dk : wall; g.fillRect(250 + i * 0, 1500 + i * 22, 580, 22); }
  g.fillStyle = k === 'morn' ? '#7d95a8' : '#1e2f40'; g.fillRect(0, 1700, W, H - 1700);
}
function room(g, v) {
  const gr = g.createLinearGradient(0, 0, 0, 1500); gr.addColorStop(0, v === 2 ? '#2a4258' : '#16293c'); gr.addColorStop(1, v === 2 ? '#14222f' : '#0c1824'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  const wg = g.createLinearGradient(0, 260, 0, 760); wg.addColorStop(0, '#6f97b4'); wg.addColorStop(1, v === 2 ? '#f0f3ee' : '#cfe0e8'); g.fillStyle = wg; g.fillRect(380, 260, 320, 500);
  g.fillStyle = '#0b141d'; g.fillRect(380, 255, 320, 12); g.fillRect(380, 753, 320, 14); g.fillRect(534, 260, 12, 500); g.fillRect(380, 500, 320, 10);
  g.fillStyle = v === 2 ? 'rgba(235,240,225,.12)' : 'rgba(190,220,240,.08)'; g.beginPath(); g.moveTo(380, 760); g.lineTo(700, 760); g.lineTo(1000, 1500); g.lineTo(100, 1500); g.fill();
  g.fillStyle = '#4a2a30'; g.fillRect(70, 380, 210, 520); g.strokeStyle = '#a58a6b'; g.lineWidth = 6; g.strokeRect(84, 394, 182, 492);
  for (let i = 0; i < 5; i++) { g.save(); g.translate(175, 470 + i * 100); g.rotate(Math.PI / 4); g.strokeRect(-26, -26, 52, 52); g.restore(); }
  g.fillStyle = '#2b1a1f'; g.fillRect(0, 1460, W, H - 1460);
  g.strokeStyle = 'rgba(165,138,107,.35)'; g.lineWidth = 3; for (let i = 0; i < 14; i++) { g.strokeRect(i * 80 + 10, 1500, 60, 400); }
  if (v === 1) {
    g.fillStyle = '#2b1d16'; g.fillRect(470, 1010, 180, 330);
    g.fillStyle = '#3a281f'; for (let i = 0; i < 5; i++) g.fillRect(486, 1030 + i * 58, 148, 34);
    g.fillStyle = '#14171c'; g.beginPath(); g.ellipse(560, 985, 62, 28, 0, 0, TAU); g.fill();
    g.strokeStyle = '#2a2f38'; g.lineWidth = 4; for (let i = 0; i < 3; i++) { g.beginPath(); g.ellipse(560, 988 - i * 8, 54 - i * 6, 20, 0, Math.PI, TAU); g.stroke(); }
  }
}
function table(g, y, papers) {
  g.fillStyle = '#6a4a35'; g.fillRect(0, y, W, 44); g.fillStyle = '#3d291d'; g.fillRect(0, y + 44, W, H - y);
  g.fillStyle = 'rgba(255,255,255,.07)'; g.fillRect(0, y, W, 6);
  const P = papers ? [[200, 30], [520, 55], [820, 38]] : [[140, 22], [900, 28]];
  P.forEach(([x, w], i) => { g.save(); g.translate(x, y + 26); g.rotate((i - 1) * .08); g.fillStyle = '#cfd9de'; g.fillRect(-w * 3, -14, w * 6, 28); g.fillStyle = 'rgba(40,60,80,.4)'; for (let l = 0; l < 3; l++) g.fillRect(-w * 2.6, -9 + l * 8, w * 5.2, 2); g.restore(); });
  [[360, 0], [720, 0]].forEach(([x]) => { g.fillStyle = 'rgba(220,235,245,.55)'; g.beginPath(); g.ellipse(x, y + 18, 24, 10, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(200,120,50,.6)'; g.fillRect(x - 17, y + 2, 34, 16); });
}
function corr(g) {
  g.fillStyle = '#070d14'; g.fillRect(0, 0, W, H);
  const poly = (pts, f) => { g.fillStyle = f; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.fill(); };
  poly([[0, 0], [430, 700], [430, 900], [0, H]], '#142231'); poly([[W, 0], [650, 700], [650, 900], [W, H]], '#101c29');
  poly([[0, 0], [W, 0], [650, 700], [430, 700]], '#0b1520'); poly([[0, H], [W, H], [650, 900], [430, 900]], '#1a2a36');
  const lg = g.createLinearGradient(0, 700, 0, 900); lg.addColorStop(0, '#9fbfd2'); lg.addColorStop(1, '#e4eef2'); g.fillStyle = lg; g.fillRect(430, 700, 220, 200);
  [[.12, .3], [.36, .5], [.6, .72]].forEach(([u1, u2]) => {
    const q = (u, f, side) => { const x = 430 * u, top = 700 * u, bot = H + (900 - H) * u, y = top + (bot - top) * f; return [side ? W - x : x, y]; };
    [0, 1].forEach(sd => { poly([q(u1, .22, sd), q(u2, .22, sd), q(u2, .92, sd), q(u1, .92, sd)], '#1b1511');
      g.fillStyle = '#c9a368'; const h = q((u1 + u2) / 2, .58, sd); g.fillRect(h[0] - 3, h[1] - 3, 6, 6); });
  });
  for (let i = 0; i < 3; i++) { const u = .15 + i * .25, y = 700 * u + 60 * (1 - u); g.fillStyle = 'rgba(200,225,240,.22)'; g.beginPath(); g.ellipse(540, y, 120 * (1 - u) + 20, 22 * (1 - u) + 4, 0, 0, TAU); g.fill(); }
}
const AF = [[60.5, 29.9], [60.9, 31.5], [60.7, 32.9], [60.9, 33.6], [60.6, 34.5], [61.3, 35.6], [62.3, 35.3], [63.1, 35.9], [64.1, 36.5], [65.6, 37.4], [66.6, 37.4], [67.8, 37.1], [68.9, 37.2], [70, 37.6], [71, 38.2], [71.5, 37.9], [72.6, 37.5], [73.6, 37.2], [74.5, 37.4], [74.9, 37.2], [74.4, 36.9], [73.2, 36.9], [72.4, 36.5], [71.6, 36.4], [71.4, 35.7], [71.2, 35.2], [71.1, 34.4], [70.2, 33.9], [69.9, 33.3], [70, 32.8], [69.3, 31.9], [68, 31.7], [67.2, 31.2], [66.4, 30.4], [65, 29.6], [64.1, 29.4], [62.5, 29.4], [61.3, 29.7]];
const pj = (lo, la) => [540 + (lo - 67.5) * 60, 880 - (la - 33.5) * 66];
function mapOutline(g) { g.beginPath(); AF.forEach(([lo, la], i) => { const [x, y] = pj(lo, la); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.closePath(); }
function map(g, v, f) {
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#0a1522'); gr.addColorStop(1, '#050b13'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.strokeStyle = 'rgba(79,134,179,.12)'; g.lineWidth = 2; g.beginPath(); for (let i = 0; i <= 14; i++) { g.moveTo(i * 80, 0); g.lineTo(i * 80, H); } for (let i = 0; i <= 24; i++) { g.moveTo(0, i * 80); g.lineTo(W, i * 80); } g.stroke();
  const jag = []; for (let i = 0; i <= 12; i++) { const la = 37.4 - i * .65; jag.push(pj(67.3 - Math.sin(i * 1.7) * .9 + (i % 2 ? .35 : -.35), la)); }
  const draw = dx => { g.save(); g.translate(dx, 0); mapOutline(g); g.fillStyle = '#132a40'; g.fill(); g.shadowColor = '#4f86b3'; g.shadowBlur = 24; g.strokeStyle = '#5b94c0'; g.lineWidth = 4; g.stroke(); g.restore(); };
  if (v === 2) {
    [[-14, 0], [14, W]].forEach(([dx, edge]) => { g.save(); g.beginPath(); g.moveTo(edge, 0); jag.forEach(([x, y]) => g.lineTo(x, y)); g.lineTo(edge, H); g.closePath(); g.clip(); draw(dx); g.restore(); });
    g.save(); g.strokeStyle = '#c4352f'; g.lineWidth = 10; g.lineJoin = 'round'; g.shadowColor = '#ff5a4f'; g.shadowBlur = 22; g.beginPath(); jag.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); g.restore();
  } else draw(0);
  const [kx, ky] = pj(69.2, 34.5), p = (f * 1.3) % 70;
  if (v === 1) [[61.8, 34.3, '#8fb0d4'], [65.2, 31.2, '#c4352f'], [67.6, 37, '#8fb0d4'], [71.2, 35.3, '#c4352f']].forEach(([lo, la, c]) => {
    const [x, y] = pj(lo, la), a = Math.atan2(y - ky, x - kx), len = Math.hypot(x - kx, y - ky) * cl(f, 0, 40);
    const ex = kx + Math.cos(a) * len, ey = ky + Math.sin(a) * len; g.strokeStyle = c; g.fillStyle = c; g.lineWidth = 9; g.lineCap = 'round';
    g.beginPath(); g.moveTo(kx, ky); g.lineTo(ex, ey); g.stroke(); g.beginPath(); g.moveTo(ex + Math.cos(a) * 24, ey + Math.sin(a) * 24); g.lineTo(ex + Math.cos(a + 2.5) * 30, ey + Math.sin(a + 2.5) * 30); g.lineTo(ex + Math.cos(a - 2.5) * 30, ey + Math.sin(a - 2.5) * 30); g.fill(); });
  g.strokeStyle = `rgba(214,230,250,${1 - p / 70})`; g.lineWidth = 4; g.beginPath(); g.arc(kx, ky, 14 + p, 0, TAU); g.stroke();
  g.fillStyle = '#d6e6fa'; g.beginPath(); g.arc(kx, ky, 11, 0, TAU); g.fill();
}
function roof(g) {
  g.fillStyle = '#0a1119'; g.fillRect(0, 1690, W, H - 1690); g.fillStyle = '#1d2b3a'; g.fillRect(0, 1690, W, 10);
  g.fillStyle = '#121c27'; for (let i = 0; i < 10; i++) g.fillRect(i * 120 + 20, 1700, 26, 220);
}

// ---------- elenco: quem aparece em cada plano ----------
const K = (id, x, y, s, fl, act, mood, mv) => ({ id, x, y, s, fl, act, mood, mv });
const CAST = {
  cena1a: { bg: ['city', 'dawn'], fg: 'roof', c: [K('sup', 540, 1800, 1.5, 0, 'idle', 'calm')] },
  cena1b: { bg: ['map', 0], c: [] },
  cena2a: { bg: ['room', 1], fg: 'table', c: [K('a', 150, 1690, 1.35, 0, 'idle', 'worried'), K('b', 340, 1690, 1.35, 0, 'think', 'worried'), K('c', 880, 1690, 1.35, 1, 'idle', 'neutral')] },
  cena2b: { bg: ['room', 0], fg: 'desk', c: [K('a', 540, 2260, 2.5, 0, 'think', 'worried')] },
  cena2c: { bg: ['build', 'dusk'], c: [K('b', 450, 1580, .62, 0, 'idle', 'worried'), K('c', 640, 1580, .62, 1, 'idle', 'neutral')] },
  cena3a: { bg: ['room', 0], fg: 'table', c: [K('a', 170, 1690, 1.35, 0, 'argue', 'angry'), K('b', 540, 1690, 1.35, 0, 'talk', 'worried'), K('c', 900, 1690, 1.35, 1, 'argue', 'angry')] },
  cena3b: { bg: ['map', 1], c: [K('a', 230, 2000, 1.45, 0, 'talk', 'angry'), K('c', 850, 2000, 1.45, 1, 'talk', 'angry')] },
  cena3c: { bg: ['corr'], c: [K('c', 540, 1450, .7, 0, 'walk', 'worried', [0, .18, 110])] },
  cena4a: { bg: ['map', 2], c: [K('a', 200, 2000, 1.5, 0, 'argue', 'angry'), K('c', 880, 2000, 1.5, 1, 'argue', 'angry')] },
  cena4b: { bg: ['city', 'dusk'], fg: 'roof', c: [K('a', 250, 1290, .4, 0, 'walk', 'neutral', [18, 0, 0]), K('c', 800, 1300, .4, 1, 'walk', 'neutral', [-18, 0, 0]), K('b', 540, 1820, 1.5, 0, 'idle', 'worried')] },
  cena4c: { bg: ['room', 0], fg: 'table', c: [K('a', 190, 1690, 1.35, 0, 'argue', 'angry'), K('b', 540, 1690, 1.35, 0, 'open', 'worried'), K('c', 890, 1690, 1.35, 1, 'argue', 'angry')] },
  cena5a: { bg: ['build', 'morn'], c: [K('a', 380, 1690, .7, 0, 'idle', 'calm'), K('b', 540, 1690, .7, 0, 'idle', 'calm'), K('c', 700, 1690, .7, 1, 'idle', 'calm')] },
  cena5b: { bg: ['room', 2], fg: 'table', c: [K('a', 170, 1690, 1.35, 0, 'idle', 'calm'), K('b', 540, 1690, 1.45, 0, 'talk', 'calm'), K('c', 900, 1690, 1.35, 1, 'idle', 'calm')] },
  cena5c: { bg: ['city', 'morn'], fg: 'roof', c: [K('a', 280, 1790, .95, 0, 'idle', 'calm'), K('b', 540, 1790, .95, 0, 'idle', 'calm'), K('c', 800, 1790, .95, 1, 'idle', 'calm')] },
  cena6a: { bg: ['city', 'night'], fg: 'roof', c: [K('a', 190, 1830, 1.3, 0, 'idle', 'neutral'), K('b', 540, 1830, 1.45, 0, 'think', 'neutral'), K('c', 890, 1830, 1.3, 1, 'idle', 'neutral')] },
  cena6b: { bg: ['map', 3], c: [] },
};
function scene(g, key, fr, f) {
  const C = CAST[key], t = f / FPS, [bg, a] = C.bg;
  ({ city, build, room, corr, map: (g, a) => map(g, a, fr) })[bg](g, a);
  C.c.forEach(c => { const lt = fr / FPS, m = c.mv || [0, 0, 0]; person(g, c.id, c.x + m[0] * lt, c.y + m[2] * lt, c.s + m[1] * lt, c.fl, c.act, c.mood, t); });
  if (C.fg === 'roof') roof(g); if (C.fg === 'table') table(g, 1330, 0); if (C.fg === 'desk') table(g, 1500, 1);
}

// ---------- câmera, transições e acabamento ----------
let OFF, VIG, GR;
function init(g) {
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  OFF = mk(W, H); VIG = mk(W, H);
  const v = VIG.getContext('2d'); v.translate(W / 2, H / 2); v.scale(W / H, 1);
  const gr = v.createRadialGradient(0, 0, 0, 0, 0, H / 2 * Math.SQRT2); gr.addColorStop(.45, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,.75)'); v.fillStyle = gr; v.fillRect(-H, -H, 2 * H, 2 * H);
  const NZ = mk(256, 256), n = NZ.getContext('2d'), d = n.createImageData(256, 256);
  for (let i = 0; i < d.data.length; i += 4) { const x = 128 + (Math.random() + Math.random() + Math.random() - 1.5) * 70; d.data[i] = d.data[i + 1] = d.data[i + 2] = x; d.data[i + 3] = 255; }
  n.putImageData(d, 0, 0); GR = g.createPattern(NZ, 'repeat');
}
function sp(g, t, x, y, s) { let w = 0; for (const c of t) w += g.measureText(c).width + s; x -= w / 2; for (const c of t) { g.fillText(c, x, y); x += g.measureText(c).width + s; } }

export function draw(g, f) {
  if (!OFF) init(g);
  g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  const o = OFF.getContext('2d');
  TL.forEach((s, j) => {
    const d = s.end - s.start + s.ext; if (f < s.start || f >= s.start + d) return;
    const fr = f - s.start, sd = s.end - s.start, t = ease(Math.min(1, fr / d)), m = j % 4;
    const sc = m === 1 ? 1.3 - t * .16 : 1.14 + t * .16;
    const dx = (m === 2 ? -45 + t * 90 : m === 3 ? 45 - t * 90 : 0) + Math.sin(fr / 17) * 4, dy = (m === 0 ? 25 - t * 50 : 0) + Math.cos(fr / 23) * 4;
    o.setTransform(1, 0, 0, 1, 0, 0); o.globalAlpha = 1; o.globalCompositeOperation = 'source-over'; o.clearRect(0, 0, W, H);
    o.translate(W / 2 + dx, H / 2 + dy); o.scale(sc, sc); o.translate(-W / 2, -H / 2); scene(o, s.key, fr, f);
    g.globalAlpha = Math.min(cl(fr, 0, s.inF), s.out ? 1 - cl(fr, sd - s.out, sd) : 1); g.drawImage(OFF, 0, 0);
  });
  g.globalAlpha = 1; g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgba(8,22,40,.45)'; g.fillRect(0, 0, W, H);
  g.globalCompositeOperation = 'source-over'; g.drawImage(VIG, 0, 0);
  const fi = Math.floor(f) % 12; g.globalCompositeOperation = 'overlay'; g.globalAlpha = .14;
  g.save(); g.translate(-(fi * 97) % 256, -(fi * 61) % 256); g.fillStyle = GR; g.fillRect(0, 0, W + 256, H + 256); g.restore();
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = cl(f, 10, 30);
  g.font = '700 28px Arial,sans-serif'; g.textBaseline = 'middle';
  const txt = 'CENÁRIO HIPOTÉTICO'; let tw = 0; for (const c of txt) tw += g.measureText(c).width + 8;
  const bw = tw + 44, bx = (W - bw) / 2; g.fillStyle = 'rgba(5,10,18,.55)'; g.fillRect(bx, 150, bw, 52);
  g.strokeStyle = 'rgba(214,230,250,.6)'; g.lineWidth = 2; g.strokeRect(bx + 1, 151, bw - 2, 50);
  g.fillStyle = '#d6e6fa'; sp(g, txt, W / 2 + 4, 177, 8); g.globalAlpha = 1;
}
