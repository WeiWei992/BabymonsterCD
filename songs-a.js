// Themes for the songs of 2023 and 2024, one drawing each. Uses the helpers in art.js.

/* DREAM: paper stars and a moon hanging on threads, the way a wish list hangs over a bed */
const hung = spread(15, k => ({ x: (k - 7) / 7, l: .35 + noise(k, 2) * .5, s: rand(.09, .17), p: rand(0, TAU), c: ['#ffffff', '#ffe59a', '#ffd0e0', '#8fb4ee'][k % 4] }));
const dreamClouds = swarm(7);
theme('dream', (X, Y) => {
  sheet(X, Y, [[0, '#8fb2e8'], [.4, '#c9dcf5'], [.65, '#ffe9ee'], [1, '#c9dcf500']]);
  glow(0, 0, 2.3, '#ffffff', .6 + soft * .4);
  for (const c of dreamClouds) { const [x, y] = flow(c, .04 + c.s * .04, 0, X * 1.3, Y); put(CLOUD, x, y * .5 + .9, .6 * c.s, 0, '#ffffff', .8); }
  for (const h of hung) {
    const x = h.x * X * .97, y = -Y + h.l * (Y - (Math.abs(x) < 1.1 ? 1.15 : .1)) * 1.25 + soft * .12 * Math.sin(h.p), w = wave(.8, h.p) * .07;
    lines('#ffffff', .012, .9, () => { pen.moveTo(x, -Y); pen.lineTo(x + w, y); });
    put(STAR, x + w, y, h.s * (1 + soft * .5), w * 3, h.c, 1, '#ffffff', .3);
  }
  strip(18, 1.14 + soft * .09, stageTime * .04, k => put(k % 3 ? GLINT : STAR, 0, 0, k % 3 ? .05 : .085, 0, k % 3 ? '#ffffff' : '#ffd86b', 1));
  each('wish', (b, p) => { const x = b.x + b.d * p * 1.5, y = b.y + p * .8; for (let k = 6; k >= 0; k--) put(STAR, x - b.d * k * .09, y - k * .05, .1 * (1 - k * .12), p * 3, k ? '#ffffff' : '#ffd86b', Math.sin(p * Math.PI) * (1 - k * .14)); });
}, () => { if (!bits.some(b => b.age < 1)) { const d = pick([-1, 1]); add({ kind: 'wish', life: 1.5, d, x: -d * rand(1, 2), y: rand(-1.6, -.9) }); } }, true);

/* BATTER UP: the disc is a baseball on the diamond; every hit is a home run */
const lacing = spread(2, s => spread(17, k => { const a = -.95 + k * 1.9 / 16; return [(s ? 1 : -1) * (2.02 - Math.cos(a) * 1.02), Math.sin(a) * 1.3, (s ? 1 : -1) * a]; }));
theme('baseball', (X, Y, red) => {
  for (let k = -9; k < 10; k++) shape(k & 1 ? '#17653a' : '#1d7a46', 1, () => poly([k * .62, -Y], [(k + 1) * .62, -Y], [(k + 1) * .62 - .5, Y], [k * .62 - .5, Y]));
  const s = 2.25;
  shape('#c07a45', 1, () => { poly([0, -s], [s, 0], [0, s], [-s, 0]); }); shape('#23854e', 1, () => poly([0, -s + .55], [s - .55, 0], [0, s - .55], [-s + .55, 0]));
  lines('#ffffff', .035, .95, () => poly([0, -s + .27], [s - .27, 0], [0, s - .27], [-s + .27, 0]));
  [[0, -s + .27], [s - .27, 0], [-s + .27, 0], [0, s - .27]].forEach(([x, y], k) => place(x, y, Math.PI / 4, .17 * (beatCount % 4 === k ? 1 + pulse * .9 : 1), () => { pen.globalAlpha = 1; pen.fillStyle = beatCount % 4 === k ? '#ffe45c' : '#ffffff'; pen.fillRect(-.7, -.7, 1.4, 1.4); }));
  dot(.06, .09, 1.44 + pulse * .17, '#0b2a18', .45); dot(0, 0, 1.42 + pulse * .17, '#fbf7ec');
  pen.save(); circle(0, 0, 1.42 + pulse * .17); pen.clip();
  for (const row of lacing) { lines(red, .03, .9, () => row.forEach(([x, y], k) => k ? pen.lineTo(x * 1.12, y) : pen.moveTo(x * 1.12, y))); for (const [x, y, a] of row) place(x * 1.12, y, a, .115, () => { pen.globalAlpha = 1; pen.strokeStyle = red; pen.lineWidth = .3; pen.lineCap = 'round'; pen.beginPath(); pen.moveTo(-1, -.7); pen.lineTo(0, 0); pen.lineTo(1, -.7); pen.stroke(); }); }
  pen.restore();
  each('homer', (b, p) => { const [x, y] = flung(b, p, 1.9, 1.3), z = .12 + Math.sin(p * Math.PI) * .13; for (let k = 1; k < 7; k++) { const q = Math.max(0, p - k * .03); dot(...flung(b, q, 1.9, 1.3), z * (1 - k * .13), '#ffffff', .22); } dot(x, y, z, '#fbf7ec', fadeOut(b, 4)); lines(red, .018, fadeOut(b, 4), () => { pen.arc(x - z, y, z * .75, -.9, .9); pen.moveTo(x + z - z * .75, y); pen.arc(x + z, y, z * .75, 2.24, 4.04); }); });
  each('call', b => word(b.text, b.x, b.y, .42 * popIn(b), '#ffffff', b.turn, fadeOut(b, 4), '#10143f', 34));
}, f => { throwOut('homer', f > .7 ? 2 : 1, () => ({ life: .8, v: rand(.9, 1.4) })); if (beatCount % 8 === 1) add({ kind: 'call', life: 1, x: rand(-.5, .5), y: -1.6, turn: rand(-.12, .12), text: pick(['BATTER UP!', 'HOME RUN!']) }); });

/* Stuck In The Middle: a line of cyan neon handwriting that never finds its way out, in falling snow */
const snow = swarm(56);
theme('neonscript', (X, Y, cyan) => {
  sheet(X, Y, [[0, '#03202d'], [.6, '#0b5a70'], [1, '#04293a00']]);
  glow(0, 0, 2.6, cyan, .18 + soft * .4);
  const at = (t, o) => { const a = t * TAU; return [Math.cos(a) * (1.62 + o) + Math.cos(a * 9 + 1) * .27, Math.sin(a) * (1.3 + o * .7) + Math.sin(a * 9 + 1) * .27]; };
  const head = (stageTime * .05) % 1;
  for (const [w, c, a] of [[.16, cyan, .13], [.07, cyan, .4], [.022, '#ffffff', 1]]) for (let k = 0; k < 6; k++) lines(c, w * (.8 + soft * .5), a * (.25 + .75 * (1 - k / 6)), () => { for (let d = 0; d <= 30; d++) pen.lineTo(...at(head - (k + d / 30) / 6, soft * .1)); });
  put(GLINT, ...at(head, soft * .1), .2 + soft * .3, 0, '#ffffff');
  for (const f of snow) { const [x, y, a] = flow(f, Math.sin(f.t) * .08, .16 * f.s, X, Y); dot(x, y, .017 * f.s, '#ffffff', a * .85); }
  each('flake', (b, p) => place(b.x, b.y + p * .3, b.turn + p, .2 * b.s, () => { pen.globalAlpha = Math.sin(p * Math.PI); pen.strokeStyle = '#ffffff'; pen.lineWidth = .09; pen.beginPath(); for (let k = 0; k < 6; k++) { const a = k * TAU / 6; pen.moveTo(0, 0); pen.lineTo(...polar(a, 1)); pen.moveTo(...polar(a + .35, .85)); pen.lineTo(...polar(a, .55)); pen.lineTo(...polar(a - .35, .85)); } pen.stroke(); }));
}, () => { if (bits.length < 5) add({ kind: 'flake', life: 2.4, s: rand(.7, 1.3), turn: rand(0, 1), ...nearDisc(1.4, 2) }); }, true);

/* MONSTERS (Intro): claws tearing through white paper, red spray from the cover, eyes behind the tear */
const spray = spread(150, () => { const a = rand(0, TAU), far = Math.random() ** 2; return { x: Math.cos(a) * (1 + far * 2.4), y: Math.sin(a) * (1 + far * 1.4), r: rand(.008, .05) * (1.4 - far) }; });
theme('claws', (X, Y, red) => {
  dot(0, 0, 1.13 + pulse * .2, red); for (const s of spray) dot(s.x * (1 + pulse * .2), s.y * (1 + pulse * .2), s.r * (1 + pulse), red, .85);
  each('tear', (b, p) => {
    const open = Math.min(1, b.age * 9), a = fadeOut(b, 3);
    place(b.x, b.y, b.turn, 1, () => { for (let k = 0; k < 4; k++) { const x = (k - 1.5) * .26, h = [.62, .85, .8, .55][k] * open, w = .085 * (1 + b.f * .6); shape('#2a0206', a, () => { pen.moveTo(x, -h); pen.quadraticCurveTo(x + w, 0, x - .05, h); pen.quadraticCurveTo(x - w, 0, x, -h); }); shape(red, a, () => { pen.moveTo(x + .02, -h * .85); pen.quadraticCurveTo(x + w * .55, 0, x - .03, h * .85); pen.quadraticCurveTo(x - w * .2, 0, x + .02, -h * .85); }); } });
  });
  each('eyes', (b, p) => { const o = Math.sin(p * Math.PI); for (const s of [-1, 1]) place(b.x + s * .2, b.y, s * .3, .17, () => { shape('#2a0206', o, () => { pen.moveTo(-1, 0); pen.quadraticCurveTo(0, -.95 * o, 1, 0); pen.quadraticCurveTo(0, .95 * o, -1, 0); }); shape('#ffd23f', o, () => pen.ellipse(0, 0, .36, .5 * o, 0, 0, 7)); shape('#2a0206', o, () => pen.ellipse(0, 0, .09, .42 * o, 0, 0, 7)); }); });
}, f => { const s = side(); add({ kind: 'tear', life: 1.1, f, x: s * rand(1.25, 1.6), y: rand(-1.1, .9), turn: s * rand(.25, .6) }); if (beatCount % 3 === 0) add({ kind: 'eyes', life: 1.6, x: -s * rand(1.3, 1.6), y: rand(-1.4, 1.1) }); });

/* SHEESH: a rose window in a dark cathedral, lit by candles */
const candles = [[-2.35, 1.1], [-2, 1.35], [-1.62, 1.2], [1.62, 1.2], [2, 1.35], [2.35, 1.1]];
theme('gothic', (X, Y, red) => {
  glow(0, 0, 3.1, '#c0161c', .35 + pulse * .5);
  for (const s of [-1, 1]) for (let k = 0; k < 3; k++) lines('#0b0204', .2 - k * .04, 1, () => { const w = 1.95 + k * .42; pen.moveTo(s * w, Y); pen.lineTo(s * w, -.35); pen.quadraticCurveTo(s * w * .95, -1.7 - k * .2, 0, -2.2 - k * .3); });
  dot(0, 0, 1.86 + pulse * .14, '#0b0204');
  for (const [n, r, w, l] of [[12, 1.56, .2, .24], [24, 1.24, .1, .1]]) strip(n, r + pulse * .14, 0, k => { const on = (k + beatCount) % 3; pen.globalAlpha = .55 + (on ? 0 : .45 * pulse) + power * .2; pen.fillStyle = ['#ffb03a', '#d3132a', '#7a1fb8'][on]; pen.beginPath(); pen.moveTo(-l, 0); pen.quadraticCurveTo(-l * .2, -w, l, -w * .7); pen.arc(l, 0, w * .7, -Math.PI / 2, Math.PI / 2); pen.quadraticCurveTo(-l * .2, w, -l, 0); pen.fill(); });
  ring(1.86 + pulse * .14, .04, '#e0a24a', .9); ring(1.09 + pulse * .13, .035, '#e0a24a', .9);
  for (const [i, [x, y]] of candles.entries()) {
    const f = .16 + level[i] * .22; shape('#f3e2c4', 1, () => pen.rect(x - .075, y, .15, 1.6)); glow(x, y - .16, .55, '#ff9a2e', .45 + pulse * .4);
    put(DROP, x + wave(7, i) * .015, y - f * .62, f * .7, 0, '#ff8a1f'); put(DROP, x, y - f * .4, f * .36, 0, '#fff0b0');
  }
  each('petal', (b, p) => { const [x, y] = flung(b, p, 1.3, 1.5); place(x, y + p * p * .6, b.turn * 6 * p, .1 * b.s, () => { pen.scale(.5 + .5 * Math.abs(Math.cos(p * 9)), 1); put(PETAL, 0, 0, 1, 0, '#e01b30', fadeOut(b)); }); });
}, f => throwOut('petal', 2 + f * 7));

/* LIKE THAT: black and white pop-art dots with one hot pink accent */
theme('halftone', (X, Y, pink) => {
  const g = .235, nx = Math.ceil(X / g), ny = Math.ceil(Y / g);
  pen.fillStyle = '#111111'; pen.globalAlpha = 1; pen.beginPath();
  for (let i = -nx; i <= nx; i++) for (let j = -ny; j <= ny; j++) {
    const x = (i + (j & 1) * .5) * g, y = j * g * .87, d = Math.hypot(x, y); if (d < .95) continue;
    const r = Math.min(.115, .012 + .1 * Math.max(0, Math.sin(d * 3.1 - stride * 1.6)) * (.35 + power * .6 + pulse * .5) * clamp((3.6 - d) * .7));
    pen.moveTo(x + r, y); pen.arc(x, y, r, 0, 7);
  }
  pen.fill();
  dot(0, 0, 1.3 + pulse * .22, '#ffffff'); ring(1.24 + pulse * .22, .07, '#111111'); ring(1.09 + pulse * .15, .045, pink);
  each('pop', b => { const s = .34 * b.s * popIn(b); put(STAR, b.x, b.y, s, b.turn, b.k ? pink : '#111111', fadeOut(b, 5), '#ffffff', .3); });
  each('say', b => word('LIKE THAT!', b.x, b.y, .32 * popIn(b), pink, b.turn, fadeOut(b, 5), '#ffffff', 34));
}, f => { add({ kind: 'pop', life: .7, k: beatCount % 2, s: .6 + f * .6, turn: rand(-.4, .4), ...nearDisc(1.45, 1.85) }); if (beatCount % 8 === 1) add({ kind: 'say', life: 1, x: 0, y: -1.58, turn: side() * .06 }); });

/* FOREVER: liquid chrome and silver satin */
const silverStops = [[0, '#ffffff'], [.22, '#8ea3c4'], [.4, '#f7fbff'], [.52, '#53678c'], [.68, '#dbe6f7'], [.84, '#7288ad'], [1, '#ffffff']];
const chrome = (turn = 0) => { const [x, y] = polar(turn, 1.9), g = pen.createLinearGradient(-x, -y, x, y); silverStops.forEach(([s, c]) => g.addColorStop(s, c)); return g; };
const blob = (r, amp, n, t) => { pen.beginPath(); for (let d = 0; d <= 120; d++) { const a = d * TAU / 120; pen.lineTo(...polar(a, r + amp * (Math.sin(a * n + t) + .6 * Math.sin(a * (n + 2) - t * 1.3)))); } pen.closePath(); };
const beads = spread(9, k => ({ a: k * TAU / 9, r: rand(1.75, 2.4), s: rand(.07, .17), p: rand(0, TAU) }));
theme('chrome', (X, Y, blue) => {
  for (let k = 0; k < 9; k++) { const y = -Y + k * Y / 4; pen.globalAlpha = .5; const g = pen.createLinearGradient(0, y - .5, 0, y + .5); g.addColorStop(0, '#8fa9d600'); g.addColorStop(.5, k % 2 ? '#8fa9d6' : '#3d5b91'); g.addColorStop(1, '#8fa9d600'); pen.fillStyle = g; pen.beginPath(); pen.moveTo(-X, y); pen.bezierCurveTo(-X / 3, y - .5 + wave(.4, k) * .2, X / 3, y + .6, X, y - .1); pen.lineTo(X, y + .4); pen.bezierCurveTo(X / 3, y + 1, -X / 3, y, -X, y + .5); pen.fill(); }
  glow(0, 0, 2.6, '#dbe8ff', .3 + pulse * .45);
  pen.globalAlpha = 1; pen.fillStyle = chrome(stageTime * .35); blob(1.42 + pulse * .22, .05 + power * .05 + pulse * .11, 5, stageTime * 1.1); pen.fill(); pen.strokeStyle = '#ffffff'; pen.lineWidth = .02; pen.stroke();
  pen.fillStyle = chrome(-stageTime * .35 + 1.6); blob(1.2 + pulse * .15, .02 + pulse * .04, 4, -stageTime); pen.fill();
  for (const b of beads) { const [x, y] = polar(b.a + stageTime * .12, b.r + wave(.8, b.p) * .12 + pulse * .25), s = b.s * (1 + pulse * .5); place(x, y, 0, s, () => { pen.globalAlpha = 1; const g = pen.createRadialGradient(-.35, -.4, 0, 0, 0, 1); [[0, '#ffffff'], [.35, '#c5d5ee'], [.75, '#4f6793'], [1, '#e8f0ff']].forEach(([q, c]) => g.addColorStop(q, c)); pen.fillStyle = g; circle(0, 0, 1); pen.fill(); }); }
  each('shine', (b, p) => put(GLINT, b.x, b.y, .5 * b.s * Math.sin(p * Math.PI), 0, '#ffffff'));
}, f => throwOut('shine', 1 + f * 3, () => ({ life: rand(.4, .8), ...nearDisc(1.15, 2) })));

/* CLIK CLAK: a camera shutter snapping shut on every beat, on a roll of black and white film */
let blades = 0;
theme('shutter', (X, Y, red) => {
  blades += (pulse - blades) * Math.min(1, tick * 18);
  const move = (stride * .5) % 1.1;
  for (const s of [-1, 1]) {
    shape('#1c1c1e', 1, () => pen.rect(-X, s * 1.62 - .42, X * 2, .84));
    for (let k = -4; k <= 4; k++) { const x = k * 1.1 + s * move; for (const e of [-.34, .27]) for (let h = 0; h < 4; h++) shape('#f6f6f6', .9, () => pen.rect(x + h * .275, s * 1.62 + e, .12, .075)); shape('#f6f6f6', .1 + ((k + beatCount) & 1 ? pulse * .75 : .05), () => pen.rect(x + .05, s * 1.62 - .2, 1, .4)); }
  }
  dot(0, 0, 1.78 + pulse * .08, '#050505'); ring(1.78 + pulse * .08, .05, '#f6f6f6');
  strip(40, 1.67 + pulse * .08, 0, k => { pen.globalAlpha = k % 5 ? .5 : 1; pen.fillStyle = '#f6f6f6'; pen.fillRect(-.04, -.008, k % 5 ? .06 : .1, k % 5 ? .012 : .022); });
  const inner = 1.36 - blades * .26, n = 8; // blades: each one leans further in as the shutter closes
  for (let k = 0; k < n; k++) { const a = k * TAU / n + blades * .9 + stride * .1; shape(k % 2 ? '#d9d9d9' : '#8b8b8d', 1, () => { pen.arc(0, 0, 1.55, a, a + TAU / n * 1.02); pen.lineTo(...polar(a + TAU / n * 1.9, inner)); pen.lineTo(...polar(a + TAU / n * .9, inner)); }); lines('#050505', .02, 1, () => { pen.moveTo(...polar(a + TAU / n * .9, inner)); pen.lineTo(...polar(a, 1.55)); }); }
  dot(1.28, -1.28, .07, red, .35 + (beatCount & 1) * .65);
  each('flash', (b, p) => { pen.globalAlpha = (1 - p) * .55 * b.f; pen.fillStyle = '#ffffff'; pen.fillRect(-X, -Y, X * 2, Y * 2); });
}, f => { if (f > .3) add({ kind: 'flash', life: .16, f }); });

/* DRIP: hot pink paint running down a purple wall */
const runs = spread(17, k => ({ x: (k - 8) / 8, l: .25 + noise(k, 7) * .75, w: .1 + noise(k, 4) * .12, p: noise(k, 9) * TAU }));
const falling = swarm(12);
theme('drip', (X, Y, pink) => {
  glow(0, 0, 2.9, '#6a2bff', .55 + pulse * .4);
  for (const f of falling) { const [x, y, a] = flow(f, 0, .7 + pulse * 1.4, X, Y); put(DROP, x, y, .07 * f.s, 0, '#ff2fae', a); }
  shape('#ff2fae', 1, () => {
    pen.moveTo(-X, -Y); pen.lineTo(-X, -1.55);
    for (const r of runs) { const x = r.x * X, w = r.w, y = -1.75 + r.l * (Math.abs(x) < 1.1 ? .5 : 1.7) * (.45 + power * .6) + pulse * .24 * r.l + wave(.7, r.p) * .04; pen.lineTo(x - w * 1.6, -1.6); pen.quadraticCurveTo(x - w * .7, -1.56, x - w * .7, -1.4); pen.lineTo(x - w * .7, y); pen.arc(x, y, w * .95, Math.PI * .8, Math.PI * .2, true); pen.lineTo(x + w * .7, -1.4); pen.quadraticCurveTo(x + w * .7, -1.56, x + w * 1.6, -1.6); }
    pen.lineTo(X, -1.55); pen.lineTo(X, -Y);
  });
  for (const r of runs) { const x = r.x * X, y = -1.75 + r.l * (Math.abs(x) < 1.1 ? .5 : 1.7) * (.45 + power * .6) + pulse * .24 * r.l; lines('#ffc2ea', .03, .9, () => { pen.moveTo(x - r.w * .3, y - .22); pen.lineTo(x - r.w * .3, y); }); }
  shape(pink, 1, () => { for (let d = 0; d <= 90; d++) { const a = d * TAU / 90, down = Math.max(0, Math.sin(a)); pen.lineTo(...polar(a, 1.16 + pulse * .18 + down * (.12 + level[d % 6 >> 1] * .2) * (.5 + .5 * Math.cos(d * TAU / 9)) + .03 * Math.sin(a * 6))); } });
  each('splat', (b, p) => { dot(b.x, b.y, .17 * b.s * popIn(b), b.c, fadeOut(b, 3)); for (let k = 0; k < 7; k++) { const [x, y] = polar(k * .9 + b.turn, .3 * b.s * popIn(b)); dot(b.x + x, b.y + y, .045 * b.s, b.c, fadeOut(b, 3)); } });
}, f => throwOut('splat', 1 + f * 2, () => ({ c: pick(['#ff2fae', '#ff8ad6', '#20e0d0']), life: 1.2, ...nearDisc(1.45, 2.1) })));

/* Love, Maybe: a daisy losing its petals, one maybe at a time */
const windPetals = swarm(16);
const DAISY = new Path2D('M0 0C-.28-.3-.3-.85 0-1 .3-.85 .28-.3 0 0Z');
const daisy = (x, y, s, turn, a = 1) => place(x, y, turn, s, () => { for (let k = 0; k < 11; k++) put(DAISY, 0, 0, 1, k * TAU / 11, '#ffffff', a, '#a8cdbd', .035); dot(0, 0, .27, '#ffc93d', a); });
theme('daisy', (X, Y, green) => {
  sheet(X, Y, [[0, '#8ecdb4'], [.5, '#cdebdd'], [.75, '#fdf3d8'], [1, '#bfe3d400']]);
  glow(0, 0, 2.4, '#fffbe6', .55 + soft * .45);
  const n = 16, gone = Math.floor(stageTime / 2.2) % n, part = (stageTime / 2.2) % 1;
  for (const layer of [1, 0]) for (let k = 0; k < n; k++) {
    if (!layer && k < gone) continue;
    const a = (k + layer * .5) * TAU / n - Math.PI / 2, off = !layer && k === gone ? part : 0, [x, y] = polar(a, .62 + off * .9);
    place(x, y + off * off * .9, a + Math.PI / 2 + off * 2, 1.02 + soft * .13, () => { pen.scale(.82, 1); put(DAISY, 0, 0, 1, 0, layer ? '#e8f3ec' : '#ffffff', 1 - off, '#9cc4b3', .02); });
  }
  dot(0, 0, 1.08 + soft * .07, '#ffc93d');
  for (const f of windPetals) { const [x, y, a] = flow(f, .2 + Math.sin(f.t) * .15, .13 * f.s, X, Y); place(x, y, f.t * .6, .19 * f.s, () => { pen.scale(.35 + .65 * Math.abs(Math.cos(f.t)), 1); put(DAISY, 0, .5, 1, 0, '#ffffff', a, '#9cc4b3', .05); }); }
  daisy(-X * .82, 1.35, .3 + soft * .04, wave(.6) * .15); daisy(X * .84, 1.1, .24 + soft * .04, wave(.7, 2) * .15); daisy(X * .78, -1.35, .2, .4);
  word(gone % 2 ? '…maybe' : 'love', gone % 2 ? 1.05 : -1.05, -1.48, .3, green, gone % 2 ? .1 : -.1, Math.sin(part * Math.PI) * .9);
}, null, true);

/* Really Like You: typing, deleting and finally sending the message */
const chat = (x, y, w, h, mine, c, draw, s = 1) => place(x, y, 0, Math.max(.001, s), () => { pen.globalAlpha = 1; pen.fillStyle = c; pen.beginPath(); pen.roundRect(-w, -h, w * 2, h * 2, h * .9); pen.fill(); pen.beginPath(); const d = mine ? 1 : -1; pen.moveTo(d * (w - .2), h * .4); pen.quadraticCurveTo(d * w, h, d * (w + .13), h * 1.05); pen.quadraticCurveTo(d * (w - .1), h * 1.15, d * (w - .34), h * .85); pen.fill(); draw && draw(); });
const reacts = swarm(14);
theme('texting', (X, Y, pink) => {
  sheet(X, Y, [[0, '#9cc2ee'], [.55, '#d9e8fb'], [.8, '#ffe1ea'], [1, '#b7d3f200']]);
  for (const f of reacts) { const [x, y, a] = flow(f, Math.sin(f.t) * .08, -.2 - pulse * .8, X, Y); put(HEART, x, y, .085 * f.s * (1 + pulse * .5), wave(1, f.k) * .3, f.k % 3 ? '#ff7fa6' : '#ffffff', a * .9); }
  [[1.32, '#ffffff'], [1.2, '#ff7fa6'], [1.09, '#ffffff']].forEach(([r, c], k) => dot(0, 0, r + pulse * (.22 - k * .04), c));
  chat(-1.32, -1.3, .52, .21, false, '#ffffff', () => { for (let k = 0; k < 3; k++) dot((k - 1) * .22, Math.max(0, wave(7, -k)) * -.07, .062, '#7f93ad'); });
  chat(1.3, 1.24, .42, .22, true, '#3b82f6', () => { put(HEART, -.17, 0, .13 * (1 + pulse * .6), 0, '#ffffff'); put(HEART, .17, 0, .13 * (1 + pulse * .6), 0, '#ffffff'); });
  each('msg', b => { const t = b.text, w = .16 + t.length * .092; chat(b.x, b.y - b.age * .12, w, .19, b.mine, b.mine ? '#3b82f6' : '#ffffff', () => word(t, 0, .02, .19, b.mine ? '#ffffff' : '#1d3557'), Math.min(popIn(b), fadeOut(b, 6))); });
}, () => { if (!bits.some(b => b.mine === beatCount % 2)) { const m = beatCount % 2; add({ kind: 'msg', life: 1.4, mine: m, x: m ? 1.22 : -1.2, y: m ? -1.15 : 1.2, text: pick(['like u!', 'hey ♥', 'omg', '좋아해', 'really?', 'call me']) }); } });

/* BILLIONAIRE: a vault door turning, banknotes everywhere */
let dial = 0;
const notes = swarm(20);
theme('vault', (X, Y, gold) => {
  dial += tick * (.12 + pulse * 1.5);
  for (let x = -5; x < 5; x++) for (let y = -4; y < 4; y++) { shape((x + y) & 1 ? '#0a3532' : '#072a28', 1, () => pen.rect(x * .8, y * .8, .78, .78)); dot(x * .8 + .39, y * .8 + .39, .035, gold, .25 + pulse * .5); }
  glow(0, 0, 2.7, gold, .2 + pulse * .45);
  for (const n of notes) { const [x, y, a] = flow(n, Math.sin(n.t) * .3, .45 * n.s + pulse * .7, X, Y); place(x, y, n.t * .7, .23 * n.s, () => { pen.scale(1, .25 + .75 * Math.abs(Math.cos(n.t * 1.7))); pen.globalAlpha = a; pen.fillStyle = '#9fdcae'; pen.fillRect(-1, -.48, 2, .96); pen.strokeStyle = '#1c6b45'; pen.lineWidth = .07; pen.strokeRect(-.88, -.37, 1.76, .74); circle(0, 0, .24); pen.fillStyle = '#1c6b45'; pen.fill(); }); }
  strip(12, 1.72 + pulse * .22, dial * .4, () => { pen.globalAlpha = 1; pen.fillStyle = '#f7e6a4'; pen.fillRect(-.16, -.075, .32, .15); pen.fillStyle = '#8d6a1c'; pen.fillRect(-.16, .03, .32, .045); });
  pen.globalAlpha = 1; const g = pen.createLinearGradient(-1.6, -1.6, 1.6, 1.6); [[0, '#fff3c2'], [.3, '#c79a35'], [.5, '#ffeeb0'], [.75, '#8d6a1c'], [1, '#f7dc85']].forEach(([s, c]) => g.addColorStop(s, c));
  pen.fillStyle = g; circle(0, 0, 1.62 + pulse * .08); pen.fill(); dot(0, 0, 1.44 + pulse * .08, '#0a2f2c');
  strip(60, 1.33 + pulse * .1, -dial, k => { pen.globalAlpha = 1; pen.fillStyle = gold; pen.fillRect(-.05, -.009, k % 5 ? .07 : .15, k % 5 ? .014 : .03); }); ring(1.13 + pulse * .13, .05, gold);
  shape('#ff5a4a', 1, () => poly([-.09, -1.62 - pulse * .08], [.09, -1.62 - pulse * .08], [0, -1.4 - pulse * .08]));
  each('coin', (b, p) => { const [x, y] = flung(b, p, 1.3, 1.6); dot(x, y + p * p, .1, '#8d6a1c', fadeOut(b)); dot(x - .015, y + p * p - .015, .085, '#ffe28a', fadeOut(b)); });
}, f => throwOut('coin', 1 + f * 6));
