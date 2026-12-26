// Themes for the songs from 2024's DRIP album to 2026, one drawing each. Uses the helpers in art.js.

/* Love In My Heart: hot-air balloons over golden fields at sunset */
const fleet = [[-.72, -.35, .5, '#e8483f'], [.76, .1, .42, '#ffb12e'], [-.5, .62, .26, '#f7f0df'], [.5, -.72, .3, '#d85f8c'], [-.93, .95, .2, '#ffb12e'], [.93, -.95, .18, '#f7f0df']];
theme('balloons', (X, Y) => {
  sheet(X, Y, [[0, '#7a3a5c'], [.35, '#e0703c'], [.6, '#ffc76b'], [.72, '#ffe3a1'], [1, '#c9822f']]);
  glow(0, .25, 2.7, '#fff0b8', .55 + soft * .45);
  for (const [k, c] of ['#c07a2c', '#a05f22', '#7a3a1c'].entries()) shape(c, 1, () => { pen.moveTo(-X, Y); for (let d = 0; d <= 24; d++) { const x = -X + d * X / 12; pen.lineTo(x, 1.02 + k * .28 + Math.sin(x * (1.1 + k * .5) + k * 2) * .14); } pen.lineTo(X, Y); });
  for (const [k, [fx, fy, s, c]] of fleet.entries()) place(fx * X, fy * Y * .85 + wave(.55, k * 1.7) * .09 - soft * .14, wave(.4, k) * .06, s * (1 + soft * .1), () => {
    glow(0, .62, 1.1, '#ffd25e', soft * 1.1);
    lines('#4a2412', .035, 1, () => { for (const q of [-1, 1]) { pen.moveTo(q * .4, .72); pen.lineTo(q * .17, 1.25); } }); shape('#6b3617', 1, () => pen.rect(-.19, 1.23, .38, .27));
    const skin = () => { pen.beginPath(); pen.moveTo(-.33, .82); pen.bezierCurveTo(-1.35, .05, -.95, -1.08, 0, -1.08); pen.bezierCurveTo(.95, -1.08, 1.35, .05, .33, .82); pen.closePath(); };
    pen.save(); skin(); pen.clip(); pen.globalAlpha = 1; pen.fillStyle = c; pen.fillRect(-1.3, -1.2, 2.6, 2.1); pen.fillStyle = '#fff6e0';
    for (const w of [.78, .3]) { pen.beginPath(); pen.ellipse(0, -.12, w, 1.02, 0, 0, 7); pen.fillStyle = w > .5 ? '#fff6e0' : c; pen.fill(); if (w > .5) { pen.beginPath(); pen.ellipse(0, -.12, .56, 1.02, 0, 0, 7); pen.fillStyle = c; pen.fill(); pen.beginPath(); pen.ellipse(0, -.12, .36, 1.02, 0, 0, 7); pen.fillStyle = '#fff6e0'; pen.fill(); } }
    put(HEART, 0, -.2, .26 + soft * .12, 0, '#e8483f', 1, '#fff6e0', .3); pen.restore();
  });
  ring(1.13 + soft * .1, .035, '#fff0c9', .9); ring(1.25 + soft * .2, .02, '#fff0c9', .5);
}, null, true);

/* Woke Up In Tokyo: a red sun over a night street of signs */
const signs = [['東京', '#ff4d5e'], ['夜', '#29d8ff'], ['ラーメン', '#ffd23f'], ['音楽', '#ff6bd5'], ['新宿', '#7dff9a'], ['二十四時間', '#ff8a3d'], ['カラオケ', '#29d8ff'], ['起きた', '#ff4d5e']];
const tokyoRain = swarm(40);
theme('tokyo', (X, Y, red) => {
  sheet(X, Y, [[0, '#0d0620'], [.6, '#3a1250'], [1, '#160824']]);
  strip(16, 1.9, stride * .1, k => { pen.globalAlpha = .16 + pulse * .3; pen.fillStyle = red; pen.beginPath(); pen.moveTo(-.7, -.17); pen.lineTo(1.5, -.4); pen.lineTo(1.5, .4); pen.lineTo(-.7, .17); pen.fill(); });
  glow(0, 0, 2.2, red, .3 + pulse * .5); dot(0, 0, 1.24 + pulse * .22, '#e8223a');
  for (let k = 0; k < 8; k++) {
    const s = k % 2 ? 1 : -1, row = k >> 1, near = 1 + row * .1, x = s * (X * (.97 - row * .02) - .2 - (row % 2) * .34), y = -Y * .82 + row * Y * .47, [t, c] = signs[k], h = t.length * .27 + .12, on = level[k % 6] > .3 || (k + beatCount) % 4 === 0;
    pen.globalAlpha = 1; pen.fillStyle = '#12061d'; pen.beginPath(); pen.roundRect(x - .19, y - .16, .38 * near, h, .05); pen.fill();
    lines(c, .025, on ? 1 : .35, () => pen.roundRect(x - .19, y - .16, .38 * near, h, .05)); if (on) glow(x, y + h / 2 - .16, .75, c, .3 + pulse * .35);
    [...t].forEach((ch, i) => word(ch, x + .015, y + .03 + i * .27, .22, on ? '#ffffff' : c, 0, on ? 1 : .5));
  }
  for (const r of tokyoRain) { const [x, y, a] = flow(r, -.12, 1.5 + r.s, X, Y); lines('#bfe9ff', .009, a * .55, () => { pen.moveTo(x, y); pen.lineTo(x + .02, y - .17); }); }
  each('train', (b, p) => { const x = (-X - 2 + p * (X * 2 + 4)) * b.d, y = 1.5; for (let k = 0; k < 9; k++) shape(k % 2 ? '#ffe9a8' : '#fff7dc', fadeOut(b, 4), () => pen.rect(x + k * .3 - 1.3, y, .24, .17)); lines(red, .03, fadeOut(b, 4), () => { pen.moveTo(x - 1.35, y + .25); pen.lineTo(x + 1.35, y + .25); }); });
}, () => { if (beatCount % 6 === 1) add({ kind: 'train', life: 1, d: side() }); });

/* Ghost: the cover's burning violet and gold letters, haunted by little ghosts */
const SPOOK = new Path2D('M-.72 .95V-.1A.72 .78 0 0 1 .72-.1V.95L.48 .7 .24 .95 0 .7-.24 .95-.48 .7Z');
const haunt = swarm(8);
const flameRing = (r, tall, n, t, c, a) => shape(c, a, () => { for (let d = 0; d <= 180; d++) { const q = d * TAU / 180, f = Math.abs(Math.sin(q * n / 2 + t)) ** 3 + .5 * Math.abs(Math.sin(q * (n / 2 + 3) - t * 1.4)) ** 4; pen.lineTo(...polar(q + f * .1, r + f * tall)); } });
theme('ghostfire', (X, Y, gold) => {
  glow(0, 0, 2.9, '#7a22e0', .4 + pulse * .5);
  const heat = .22 + power * .22 + pulse * .55;
  flameRing(1.12, heat * 1.5, 10, stageTime * 1.9, '#5a16c4', .75); flameRing(1.1, heat * 1.05, 12, -stageTime * 2.2, '#e2489a', .8); flameRing(1.08, heat * .68, 14, stageTime * 2.6, gold, .95); flameRing(1.05, heat * .32, 16, -stageTime * 3, '#fffbe8', 1);
  for (const [k, g] of haunt.entries()) { const [x, y, a] = flow(g, Math.sin(g.t * .8) * .2, -.17 * g.s - pulse * .3, X, Y), far = Math.hypot(x, y); place(x, y, wave(1.3, k) * .16, .27 * g.s * (1 + pulse * .3), () => { glow(0, 0, 1.7, '#9d5cff', a * .4); put(SPOOK, 0, 0, 1, 0, '#fffdf2', a * (far < 1.2 ? .2 : .92)); for (const q of [-1, 1]) shape('#2a0f52', a, () => pen.ellipse(q * .26, -.16, .11, .17 + pulse * .1, 0, 0, 7)); shape('#2a0f52', a, () => pen.ellipse(0, .2, .1 + pulse * .1, .07 + pulse * .17, 0, 0, 7)); }); }
  each('boo', b => { place(b.x, b.y, b.turn, .5 * popIn(b), () => { put(SPOOK, 0, 0, 1, 0, gold, fadeOut(b, 3) * .95); for (const q of [-1, 1]) shape('#2a0f52', fadeOut(b, 3), () => pen.ellipse(q * .28, -.15, .15, .2, 0, 0, 7)); shape('#2a0f52', fadeOut(b, 3), () => pen.ellipse(0, .35, .22, .25, 0, 0, 7)); }); });
}, f => { if (f > .5 && !bits.length) { const s = side(); add({ kind: 'boo', life: .8, x: s * 1.5, y: rand(-1.3, 1.1), turn: s * .2 }); } });

/* HOT SAUCE: marquee lights, bottles shaking out sauce, flying chillies */
const CHILLI = new Path2D('M-.12-.72C.55-.75 .6 .1 .05 .55-.2 .8-.6 .95-.92 .92-.5 .7-.3 .4-.32-.05-.33-.35-.3-.68-.12-.72Z');
theme('sauce', (X, Y, yellow) => {
  for (let k = 0; k < 18; k++) { const a = k * TAU / 18 + stride * .17; shape(k % 2 ? '#c92a14' : '#8f1209', 1, () => { pen.moveTo(0, 0); pen.lineTo(...polar(a, 5)); pen.lineTo(...polar(a + TAU / 18, 5)); }); }
  dot(0, 0, 1.52 + pulse * .13, '#1b1b1b'); ring(1.52 + pulse * .13, .05, yellow);
  strip(28, 1.36 + pulse * .13, 0, k => { const on = (k + beatCount) % 2; dot(0, 0, .055, on ? '#fff8d8' : ['#ff4a2e', '#33b3ff', '#4fd36a', '#ff7fc4'][k % 4]); if (on) glow(0, 0, .19, '#ffe27a', .6 + pulse * .4); });
  dot(0, 0, 1.17 + pulse * .15, '#e0301a');
  for (const s of [-1, 1]) place(s * X * .8, s * .95 - s * pulse * .1, s * (.42 + pulse * .35 * side()) + (s > 0 ? 0 : Math.PI), .52, () => {
    pen.globalAlpha = 1; pen.fillStyle = '#ff3b1f'; pen.beginPath(); pen.roundRect(-.4, -.5, .8, 1.55, .16); pen.fill(); shape('#ff3b1f', 1, () => poly([-.4, -.38], [-.15, -.95], [.15, -.95], [.4, -.38])); shape('#2f9e44', 1, () => pen.rect(-.18, -1.25, .36, .32)); shape('#fff3d8', 1, () => pen.rect(-.4, -.1, .8, .72)); put(CHILLI, .05, .24, .3, .3, '#e0301a');
  });
  each('chilli', (b, p) => { const [x, y] = flung(b, p, 1.5, 1.5); place(x, y + p * p * .5, b.turn * 7 * p + b.a, .2 * b.s, () => { put(CHILLI, 0, 0, 1, 0, b.k % 3 ? '#ff4a2e' : yellow, fadeOut(b), '#5c0a05', .14); lines('#3fbf57', .2, fadeOut(b), () => { pen.moveTo(-.05, -.72); pen.lineTo(.12, -1.05); }); }); });
  each('squirt', b => { const a = fadeOut(b, 3); lines(yellow, .13, a, () => { for (let d = 0; d <= 26 * Math.min(1, b.age * 5); d++) pen.lineTo(b.x + (d - 13) * .062, b.y + Math.sin(d * .95) * .13); }); });
}, f => { throwOut('chilli', 1 + f * 4, k => ({ k: k + beatCount })); if (beatCount % 4 === 1) add({ kind: 'squirt', life: 1.1, x: side() * .6, y: side() * -1.68 }); });

/* WE GO UP: cracked concrete, green tape, everything heading upwards */
const climbers = swarm(26);
const cracks = spread(9, k => { let a = k * TAU / 9 + .3, p = []; for (let r = 1; r < 3.6; r += .22) p.push(polar(a += rand(-.12, .12), r)); return p; });
theme('rise', (X, Y, green) => {
  for (let k = 0; k < 40; k++) dot((noise(k, 1) * 2 - 1) * X, (noise(k, 2) * 2 - 1) * Y, .1 + noise(k, 3) * .35, k % 2 ? '#24282a' : '#0a0b0c', .35);
  for (const c of cracks) { lines('#050606', .035, 1, () => c.forEach(p => pen.lineTo(...p))); lines(green, .02, pulse * 1.2, () => c.forEach(p => pen.lineTo(...p))); }
  const step = 1.0, up = (stride * .5) % 1;                  // big arrows climbing one step per two beats
  for (const s of [-1, 1]) for (let k = -3; k <= 3; k++) { const y = (k - up) * step + step / 2, x = s * X * .76; lines(k & 1 ? green : '#eef2ee', .13, .3 + pulse * .6, () => { pen.moveTo(x - .36, y + .2); pen.lineTo(x, y - .16); pen.lineTo(x + .36, y + .2); }, 'butt'); }
  for (const c of climbers) { const [x, y, a] = flow(c, 0, -(.5 + power * .7 + pulse * 3) * c.s, X, Y); lines(c.k % 3 ? '#ffffff' : green, .016, a * .7, () => { pen.moveTo(x, y); pen.lineTo(x, y + .14 + pulse * .5); }); }
  for (const s of [-1, 1]) place(0, s * 1.6, s * -.055, 1, () => { shape(green, 1, () => pen.rect(-X * 1.1, -.17, X * 2.2, .34)); for (let k = -4; k <= 4; k++) { const x = k * .92 - s * ((stageTime * .22) % .92); if (k & 1) put(STAR, x, 0, .11, .2, '#0a0b0c'); else word('UP', x, .01, .27, '#0a0b0c'); } });
  dot(0, 0, 1.1 + pulse * .17, '#eef2ee');
  each('boost', (b, p) => { lines(green, .09 * (1 - p), 1 - p, () => { const r = 1.15 + p * 1.1; pen.arc(0, -p * .7, r, Math.PI * 1.15, Math.PI * 1.85); }); });
}, f => { if (f > .3) add({ kind: 'boost', life: .6 }); });

/* PSYCHO: a red and black hypnosis spiral with eyes that won't stop looking */
const watchers = [[-.8, -.72, .4], [.82, -.55, .33], [-.86, .6, .34], [.8, .75, .42]];
theme('hypno', (X, Y, red) => {
  for (let arm = 0; arm < 5; arm++) { const t = arm * TAU / 5 - stageTime * .7 - stride * .22; shape(red, .55 + pulse * .45, () => { for (let k = 0; k <= 46; k++) { const r = .7 + k * .08, wob = Math.sin(k * .7 - stageTime * 5) * .05 * pulse; pen.lineTo(...polar(t + r * 1.35 + wob, r)); } for (let k = 46; k >= 0; k--) { const r = .7 + k * .08; pen.lineTo(...polar(t + r * 1.35 + TAU / 10, r)); } }); }
  dot(0, 0, 1.2 + pulse * .16, '#16020a'); ring(1.13 + pulse * .15, .05, red);
  for (const [k, [fx, fy, s]] of watchers.entries()) {
    const blink = (beatCount + k) % 5 === 0 ? clamp(1 - pulse * 2.2) : 1, look = [Math.sin(stride * 1.7 + k) * .22, Math.cos(stride * 1.3 + k * 2) * .1];
    place(fx * X, fy * Y * .9, (k % 2 ? 1 : -1) * .14, s * (1 + pulse * .25), () => { const lid = .72 * blink + .02; shape('#fff4f2', 1, () => { pen.moveTo(-1, 0); pen.quadraticCurveTo(0, -lid * 1.5, 1, 0); pen.quadraticCurveTo(0, lid * 1.5, -1, 0); }); pen.save(); pen.clip(); dot(look[0], look[1], .42, red); for (const r of [.33, .22]) { pen.globalAlpha = 1; pen.strokeStyle = '#16020a'; pen.lineWidth = .045; circle(look[0], look[1], r); pen.stroke(); } dot(look[0], look[1], .12 + pulse * .12, '#16020a'); pen.restore(); lines('#16020a', .13, 1, () => { pen.moveTo(-1, 0); pen.quadraticCurveTo(0, -lid * 1.5, 1, 0); }); });
  }
  each('glitch', b => { word('PSYCHO', b.x + .035, b.y, b.s * .5, '#25e6ff', b.turn, fadeOut(b, 6) * .8); word('PSYCHO', b.x - .035, b.y, b.s * .5, '#ffffff', b.turn, fadeOut(b, 6)); });
}, f => { if (f > .4 && beatCount % 4 === 1) add({ kind: 'glitch', life: .45, s: rand(.7, 1.1), x: rand(-.5, .5), y: side() * 1.5, turn: rand(-.12, .12) }); });

/* SUPA DUPA LUV: slow lava-lamp shapes in pink and violet */
const wax = spread(13, k => ({ x: (k % 2 ? 1 : -1) * rand(.62, .95), p: rand(0, TAU), v: rand(.16, .34), r: rand(.2, .5), c: ['#ff7ac8', '#ffb27a', '#b77bff', '#ff5a9d'][k % 4] }));
theme('lava', (X, Y, pink) => {
  sheet(X, Y, [[0, '#6b2bb0'], [.5, '#a03bb0'], [1, '#ff6f91']]);
  glow(0, 0, 2.6, '#ffc3ea', .3 + soft * .45);
  for (const w of wax) { const y = Math.sin(stageTime * w.v + w.p) * Y * .95, x = w.x * X * .92 + wave(.5, w.p) * .1, v = Math.cos(stageTime * w.v + w.p), r = w.r * (1 + soft * .35); glow(x, y, r * 1.9, w.c, .5); shape(w.c, .92, () => pen.ellipse(x, y, r * (1 - Math.abs(v) * .16), r * (1 + Math.abs(v) * .3), 0, 0, 7)); shape('#ffffff', .35, () => pen.ellipse(x - r * .32, y - r * .42, r * .16, r * .26, .5, 0, 7)); }
  [['#ff5a9d', 1.42, 3, .1], ['#ffb27a', 1.29, 4, .075], [pink, 1.16, 5, .05]].forEach(([c, r, n, amp], k) => shape(c, .85, () => { for (let d = 0; d <= 90; d++) { const a = d * TAU / 90; pen.lineTo(...polar(a, r + soft * .14 + amp * (1 + soft) * Math.sin(a * n + stageTime * (.6 + k * .2) * (k % 2 ? -1 : 1)))); } }));
  each('luv', (b, p) => put(HEART, b.x + Math.sin(p * 5 + b.a) * .1, b.y - p * .9, .15 * b.s * popIn(b), Math.sin(p * 4) * .2, '#fff0fa', fadeOut(b)));
}, () => { if (bits.length < 6) throwOut('luv', 1, () => ({ life: 2.2, ...nearDisc(1.35, 1.7) })); }, true);

/* WILD: a lasso swinging over the desert at dusk */
const cactus = (x, y, s, c) => place(x, y, 0, s, () => lines(c, .3, 1, () => { pen.moveTo(0, .3); pen.lineTo(0, -1.3); pen.moveTo(0, -.35); pen.lineTo(-.5, -.35); pen.lineTo(-.5, -.8); pen.moveTo(0, -.15); pen.lineTo(.5, -.15); pen.lineTo(.5, -.62); }));
const SHOE = [[-.62, .72], [-.78, .1], [-.6, -.5], [0, -.82], [.6, -.5], [.78, .1], [.62, .72]];
theme('western', (X, Y, gold) => {
  sheet(X, Y, [[0, '#4a1a3a'], [.42, '#c2442a'], [.66, '#ffa63d'], [.78, '#ffd98a'], [.8, '#a8502a'], [1, '#5a2214']]);
  dot(0, .1, 1.55 + pulse * .12, '#ffcf6b', .9);
  shape('#8a3520', 1, () => poly([-X, .98], [-X, .1], [-X * .86, .02], [-X * .62, .05], [-X * .55, .98])); shape('#8a3520', 1, () => poly([X * .5, .98], [X * .56, .3], [X * .78, .26], [X * .84, -.12], [X, -.16], [X, .98])); shape('#6b2a17', 1, () => pen.rect(-X, .95, X * 2, .08));
  cactus(-X * .72, 1.55, .6 + pulse * .06, '#1f3d2b'); cactus(X * .8, 1.45, .46 + pulse * .05, '#1f3d2b');
  const t = stageTime * 2.4, tilt = .16 + pulse * .1, rope = (w, c) => { lines(c, w, 1, () => { for (let d = 0; d <= 100; d++) { const a = d * TAU / 100; pen.lineTo(...polar(a, 1.27 + pulse * .24 + tilt * .5 * Math.sin(a * 2 + t) + .02 * Math.sin(a * 9 - t * 2))); } }); lines(c, w, 1, () => { const [sx, sy] = polar(.9, 1.27 + pulse * .24 + tilt * .5 * Math.sin(1.8 + t)); pen.moveTo(sx, sy); pen.quadraticCurveTo(X * .55, 1.4 + wave(3) * .12, X, Y * .8); }); };
  rope(.1, '#6b3617'); rope(.065, '#f2d49a'); pen.setLineDash([.03, .07]); rope(.065, '#c79255'); pen.setLineDash([]);
  each('shoe', (b, p) => { const [x, y] = flung(b, p, 1.2, 1.55); place(x, y + p * p * .5, b.turn * 6 * p, .2 * b.s, () => { lines('#3a1a10', .5, fadeOut(b), () => SHOE.forEach(q => pen.lineTo(...q))); lines('#e9e2d4', .32, fadeOut(b), () => SHOE.forEach(q => pen.lineTo(...q))); }); });
  each('sheriff', b => put(STAR, b.x, b.y, .3 * popIn(b), b.turn, gold, fadeOut(b, 3), '#6b3617', .2));
}, f => { throwOut('shoe', f > .6 ? 2 : 1); if (beatCount % 2) add({ kind: 'sheriff', life: .9, turn: rand(-.3, .3), ...nearDisc(1.55, 2) }); });

/* MOON: the CD eclipses a huge cratered moon above slow 808 ripples */
const craters = spread(26, () => { const [x, y] = polar(rand(0, TAU), rand(1.05, 1.62)); return [x, y, rand(.05, .19)]; });
const nightDots = spread(70, k => [noise(k, 5) * 2 - 1, noise(k, 6) * 2 - 1, .006 + noise(k, 7) * .016, noise(k, 8) * TAU]);
theme('moon', (X, Y, pale) => {
  for (const [x, y, r, p] of nightDots) dot(x * X, y * Y, r, '#ffffff', .45 + .45 * wave(1.2, p));
  glow(0, 0, 3.2, '#b9c2ff', .2 + soft * .35);
  const r = 1.72 + soft * .1, sh = stageTime * .12; dot(0, 0, r, pale);
  pen.save(); circle(0, 0, r); pen.clip();
  for (const [x, y, s] of craters) { dot(x, y, s, '#bfb48c', .8); dot(x + s * .22, y + s * .22, s * .78, '#d6cb9f', .9); }
  dot(Math.cos(sh) * .75, Math.sin(sh) * .75, r, '#07080f', .72); pen.restore();
  each('bass', (b, p) => { pen.save(); pen.translate(0, 1.95); pen.scale(1, .2); lines(pale, .05, (1 - p) * .8 * b.f, () => pen.arc(0, 0, .4 + p * X * 1.2, 0, 7)); pen.restore(); lines('#b9c2ff', .02, (1 - p) * .7 * b.f, () => pen.arc(0, 0, r + p * 1.1, 0, 7)); });
  for (let k = 0; k < 4; k++) { const y = -1.35 + k * .92, x = wave(.09, k * 2) * X * .7; pen.save(); pen.translate(x, y); pen.scale(1, .13); glow(0, 0, 1.5, '#5b6390', .33); pen.restore(); }
  dot(0, 0, 1.06 + soft * .07, '#07080f'); ring(1.06 + soft * .07, .02, '#ffffff', .5 + soft * .5);
}, f => add({ kind: 'bass', life: 2, f }), true);

/* CHOOM (dance): black ink strokes like the cover, dancing around the CD */
const stroke = (n, r, wide, len, turn, c, a) => { for (let k = 0; k < n; k++) shape(c, a, () => { const t = k * TAU / n + turn, st = 22; for (let d = 0; d <= st; d++) { const u = d / st; pen.lineTo(...polar(t + u * len, r + u * .75 + Math.sin(Math.PI * u) * wide)); } for (let d = st; d >= 0; d--) { const u = d / st; pen.lineTo(...polar(t + u * len, r + u * .75 - Math.sin(Math.PI * u) ** 2 * wide * .5)); } }); };
theme('brush', (X, Y, cream) => {
  glow(0, 0, 3, '#ff2a1a', .25 + pulse * .55);
  for (let k = 0; k < 5; k++) lines('#7a0505', .16 - k * .02, .8, () => { for (let d = 0; d <= 30; d++) { const x = -X + d * X / 15; pen.lineTo(x, -Y + (k + .5) * Y * .4 + Math.sin(x * 1.2 + k * 2 + stride * .5) * .22); } });
  stroke(5, 1.12, .2 + pulse * .3, 1.5 + pulse * .25, stride * .42, '#0d0303', 1); stroke(5, 1.1, .08 + pulse * .12, 1.15, stride * .42 + .5, cream, .95);
  dot(0, 0, 1.13 + pulse * .15, '#0d0303');
  each('slash', (b, p) => { const o = Math.min(1, b.age * 8), a = fadeOut(b, 2.5); place(b.x, b.y, b.turn, 1, () => { shape(b.c, a, () => { pen.moveTo(-.75, .06); pen.quadraticCurveTo(-.2, -.3 * b.s, -.75 + 1.5 * o, -.1); pen.quadraticCurveTo(-.1, .14 * b.s, -.75, .06); }); for (let k = 0; k < 5; k++) dot(-.75 + 1.5 * o + k * .06, -.12 - noise(k, b.s) * .16, .015 + noise(k, 3) * .025, b.c, a); }); });
  each('dance', b => word('춤', b.x, b.y, .75 * popIn(b), cream, b.turn, fadeOut(b, 4), '#0d0303', 26));
}, f => { add({ kind: 'slash', life: .75, s: .7 + f * .8, turn: rand(-1.2, 1.2), c: beatCount % 3 ? '#0d0303' : '#fff0e8', ...nearDisc(1.55, 2) }); if (beatCount % 8 === 1) { const s = side(); add({ kind: 'dance', life: 1.2, x: s * 1.42, y: -1.35, turn: s * .15 }); } });

/* I LIKE IT: a pool-side summer with ice cream and splashes */
const ripples = spread(8, k => k);
const cone = (x, y, s, turn, c, a = 1) => place(x, y, turn, s, () => { shape('#e0a35a', a, () => poly([-.5, .05], [.5, .05], [0, 1.35])); lines('#b87a35', .05, a, () => { for (const q of [-.25, 0, .25]) { pen.moveTo(q - .2, .08); pen.lineTo(q * .3 + .12, .8); pen.moveTo(q + .2, .08); pen.lineTo(q * .3 - .12, .8); } }); dot(0, -.28, .58, c, a); for (const q of [-.42, -.14, .16, .44]) dot(q, .1, .17, c, a); dot(-.2, -.48, .12, '#ffffff', a * .6); dot(.08, -.92, .13, '#e0243c', a); });
theme('summer', (X, Y, pink) => {
  sheet(X, Y, [[0, '#6fd6e6'], [1, '#2fb4cf']]);
  for (const k of ripples) for (let j = -2; j < 3; j++) lines('#d9fbff', .035, .55, () => { const x = j * 1.3 + (k % 2) * .65 + wave(.5, k) * .12, y = -Y + k * Y * .28; pen.moveTo(x - .32, y); pen.quadraticCurveTo(x - .16, y - .13 - pulse * .08, x, y); pen.quadraticCurveTo(x + .16, y + .13 + pulse * .08, x + .32, y); });
  const r = 1.38 + pulse * .17; dot(.07, .1, r + .02, '#11758a', .3); // a striped swim ring around the CD
  for (let k = 0; k < 12; k++) shape(k % 2 ? '#ffffff' : '#ff6f91', 1, () => { pen.moveTo(0, 0); pen.arc(0, 0, r, k * TAU / 12 + wave(.7) * .08, (k + 1) * TAU / 12 + wave(.7) * .08); }); lines('#ffffff', .07, .55, () => pen.arc(0, 0, r - .13, 3.5, 5)); dot(0, 0, 1.04 + pulse * .13, '#1b8aa3');
  cone(-X * .74, -1.18, .42 * (1 + pulse * .15), -.25 + wave(1.1) * .1, '#ff9dbd'); cone(X * .77, 1.02, .4 * (1 + pulse * .15), .25 + wave(1.2, 1) * .1, '#fff0b8');
  place(X * .72, -1.3, wave(.4) * .2, .42 + pulse * .04, () => { for (let k = 0; k < 8; k++) shape(k % 2 ? '#ffffff' : '#ffc93d', 1, () => { pen.moveTo(0, 0); pen.arc(0, 0, 1, k * TAU / 8, (k + 1) * TAU / 8); }); dot(0, 0, .1, '#ff6f91'); });
  each('splash', (b, p) => { const [x, y] = flung(b, p, 1.3, 1.45); put(DROP, x, y + p * p * .8, .085 * b.s, b.a - Math.PI / 2, '#ffffff', fadeOut(b)); });
  each('like', b => put(HEART, b.x, b.y, .22 * popIn(b), b.turn, pink, fadeOut(b, 4), '#ffffff', .35));
}, f => { throwOut('splash', 2 + f * 7); if (beatCount % 3 === 0) add({ kind: 'like', life: .9, turn: rand(-.3, .3), ...nearDisc(1.6, 1.9) }); });

/* LOCKED IN: love locks on a bridge fence at dusk, with fairy lights */
const padlocks = spread(13, k => ({ x: (k * .618 % 1) * 2 - 1, y: noise(k, 3) * 2 - 1, s: rand(.15, .25), c: ['#e8a13a', '#d96a7b', '#8fa9c9', '#e9d5b0'][k % 4], p: rand(0, TAU) }));
const lock = (x, y, s, turn, c, shut = 1) => place(x, y, turn, s, () => { lines('#cfd6df', .22, 1, () => { pen.moveTo(-.45, -.1); pen.lineTo(-.45, -.55 - (1 - shut) * .3); pen.arc(0, -.55 - (1 - shut) * .3, .45, Math.PI, 0); pen.lineTo(.45, -.1 - (1 - shut) * .45); }); pen.globalAlpha = 1; pen.fillStyle = c; pen.beginPath(); pen.roundRect(-.75, -.2, 1.5, 1.2, .2); pen.fill(); put(HEART, 0, .4, .3, 0, '#4a2340'); });
theme('lovelock', (X, Y, peach) => {
  sheet(X, Y, [[0, '#3b2454'], [.45, '#a04a68'], [.75, '#ff9d73'], [1, '#6b2f4c']]);
  glow(0, .3, 2.6, '#ffc79a', .35 + soft * .45);
  const g = .42; for (const s of [-1, 1]) lines('#2a1428', .025, .75, () => { for (let k = -14; k <= 14; k++) { pen.moveTo(k * g - Y * s, -Y); pen.lineTo(k * g + Y * s, Y); } });
  for (const p of padlocks) { const x = p.x * X * .95, y = p.y * Y * .88; if (Math.hypot(x, y) > 1.32) lock(x, y, p.s * (1 + soft * .16), wave(.9, p.p) * .12, p.c); }
  for (const s of [0, 1]) for (let k = 0; k <= 14; k++) { const u = k / 14, x = -X + u * X * 2, y = -Y * (.93 - s * .13) + Math.sin(u * Math.PI * (2 + s)) ** 2 * .3; dot(x, y, .032, '#fff3c9'); glow(x, y, .22, '#ffd98a', .35 + .5 * soft + .25 * wave(2, k * 1.7 + s)); }
  strip(22, 1.17 + soft * .11, 0, k => { pen.globalAlpha = 1; pen.strokeStyle = k % 2 ? '#f4cf9a' : '#d59a5c'; pen.lineWidth = .045; pen.beginPath(); pen.ellipse(0, 0, k % 2 ? .05 : .085, .2, 0, 0, 7); pen.stroke(); });
  lock(0, 1.36 + soft * .13, .34, 0, '#e8a13a', clamp(.55 + soft));
  each('key', (b, p) => place(b.x, b.y - p * .35, b.turn + p, .16 * b.s, () => { const a = Math.sin(p * Math.PI); pen.globalAlpha = a; pen.strokeStyle = peach; pen.lineWidth = .24; circle(0, -.6, .42); pen.stroke(); lines(peach, .24, a, () => { pen.moveTo(0, -.15); pen.lineTo(0, 1); pen.moveTo(0, .95); pen.lineTo(.4, .95); pen.moveTo(0, .55); pen.lineTo(.3, .55); }); }));
}, () => { if (bits.length < 3) add({ kind: 'key', life: 2.2, s: rand(.8, 1.2), turn: rand(-.8, .8), ...nearDisc(1.45, 1.8) }); }, true);

/* SUGAR HONEY ICE TEA: honey running through honeycomb into iced tea */
const hex = (x, y, r) => { for (let k = 0; k < 6; k++) { const [a, b] = polar(k * TAU / 6 + Math.PI / 6, r); k ? pen.lineTo(x + a, y + b) : pen.moveTo(x + a, y + b); } pen.closePath(); };
const cubes = spread(6, k => ({ x: [-.82, .8, -.6, .92, -.95, .55][k], y: [.98, 1.15, 1.6, .85, 1.5, 1.7][k], s: rand(.17, .25), p: rand(0, TAU) }));
theme('honey', (X, Y, brown) => {
  const g = .33, dx = g * Math.sqrt(3), nx = Math.ceil(X / dx) + 1, ny = Math.ceil(Y / (g * 1.5));
  for (let j = -ny; j <= ny; j++) for (let i = -nx; i <= nx; i++) { const x = (i + (j & 1) * .5) * dx, y = j * g * 1.5, d = Math.hypot(x, y); if (d < .9) continue; const v = clamp(level[Math.min(5, Math.floor(noise(i, j) * 6))] * .9 - .15), fall = noise(j, i); shape(fall > .72 ? '#e88a12' : '#ffb71f', .35 + v * .65, () => hex(x, y, g * (.8 + v * .14))); }
  const top = 1.02 - pulse * .1; // iced tea
  shape('#b5520f', .93, () => { pen.moveTo(-X, Y); for (let d = 0; d <= 30; d++) { const x = -X + d * X / 15; pen.lineTo(x, top + Math.sin(x * 2.4 + stageTime * 1.6) * (.035 + pulse * .1)); } pen.lineTo(X, Y); });
  for (const c of cubes) place(c.x * X, c.y * Y / 1.95 + top - .75 + wave(1.1, c.p) * .05 - pulse * .1, c.p + wave(.5, c.p) * .2, c.s, () => { pen.globalAlpha = .72; pen.fillStyle = '#fff3dc'; pen.beginPath(); pen.roundRect(-1, -1, 2, 2, .35); pen.fill(); lines('#ffffff', .13, 1, () => { pen.moveTo(-.6, .3); pen.lineTo(-.6, -.6); pen.lineTo(.2, -.6); }); });
  const h = 1.13 + pulse * .15; shape(brown, 1, () => { for (let d = 0; d <= 120; d++) { const a = d * TAU / 120, down = Math.max(0, Math.sin(a)); pen.lineTo(...polar(a, h + .05 + down * (.1 + power * .2 + pulse * .22) * Math.max(0, Math.cos(a * 9)) ** 2)); } }); shape('#ffa51a', 1, () => { for (let d = 0; d <= 120; d++) { const a = d * TAU / 120, down = Math.max(0, Math.sin(a)); pen.lineTo(...polar(a, h + down * (.08 + power * .19 + pulse * .22) * Math.max(0, Math.cos(a * 9)) ** 2)); } }); lines('#fff0b0', .045, .9, () => pen.arc(0, 0, h - .05, 3.6, 4.9));
  each('sugar', (b, p) => { const [x, y] = flung(b, p, 1.1, 1.3); place(x, y + p * p * .6, b.turn * 5 * p, .075 * b.s, () => { pen.globalAlpha = fadeOut(b); pen.fillStyle = '#ffffff'; pen.fillRect(-1, -1, 2, 2); pen.strokeStyle = '#c98a2a'; pen.lineWidth = .25; pen.strokeRect(-1, -1, 2, 2); }); });
  each('slam', b => word(b.text, 0, -1.55, .5 * popIn(b), '#1a1408', side() * .02, fadeOut(b, 5), '#ffc838', 26));
}, f => { throwOut('sugar', 1 + f * 5); if (beatCount % 4 === 1) add({ kind: 'slam', life: .7, text: ['SUGAR', 'HONEY', 'ICE', 'TEA'][(beatCount >> 2) % 4] }); });

/* DESERVE: a burnt field at night, headlights in the fog, sparks and far-off fireworks */
const sparks = swarm(60);
const stalks = spread(90, k => ({ x: (k / 89) * 2 - 1, h: .18 + noise(k, 4) * .42, p: noise(k, 9) * TAU }));
theme('embers', (X, Y, orange) => {
  sheet(X, Y, [[0, '#0b0c10'], [.55, '#23211f'], [.76, '#7a3414'], [.8, '#1a0f0a'], [1, '#0a0706']]);
  each('burst', (b, p) => { const o = 1 - (1 - p) ** 3; for (let k = 0; k < 18; k++) { const [x, y] = polar(k * TAU / 18, o * b.s), [u, v] = polar(k * TAU / 18, o * b.s * .72); lines(k % 3 ? b.c : '#fff6e0', .022, (1 - p) * 1.2, () => { pen.moveTo(b.x + u, b.y + v + p * p * .2); pen.lineTo(b.x + x, b.y + y + p * p * .3); }); } glow(b.x, b.y, b.s * 1.5, b.c, (1 - p) * .35); });
  for (const s of [-1, 1]) { glow(s * .62, .98, .95, '#e8ffd8', .3 + soft * .5); dot(s * .62, .98, .05, '#ffffff'); }
  for (let k = 0; k < 11; k++) { const x = -X + k * X / 5, f = .3 + level[k % 6] * .75 + .1 * wave(5, k * 2); glow(x, 1.3, .55 + f * .3, orange, .5); put(DROP, x + wave(3, k) * .04, 1.3 - f * .35, f * .5, wave(4, k) * .1, '#ff6a1f', .9); put(DROP, x, 1.34 - f * .2, f * .27, 0, '#ffd27a'); }
  for (const s of stalks) lines('#060403', .028, 1, () => { const x = s.x * X; pen.moveTo(x, Y); pen.quadraticCurveTo(x, 1.6, x + wave(.8, s.p) * .08, 1.62 - s.h); });
  for (const s of sparks) { const [x, y, a] = flow(s, Math.sin(s.t * 1.3) * .2, -(.3 + power * .3 + pulse * 1.1) * s.s, X, Y); dot(x, y, .017 * s.s, s.k % 3 ? orange : '#ffe2a8', a * (.55 + pulse * .5)); }
  for (let k = 3; k >= 0; k--) ring(1.05 + pulse * .13 + k * (.05 + pulse * .1), .03, k ? orange : '#f3eee6', k ? .5 - k * .12 : .95); // the cover's blurred echoes
}, f => { if (beatCount % 2 || f > .8) add({ kind: 'burst', life: 1.3, s: .4 + f * .5, x: side() * rand(1.1, 1.9), y: rand(-1.55, -.8), c: pick(['#ff8a3d', '#ff4a3a', '#ffd27a', '#e8ffd8']) }); });
