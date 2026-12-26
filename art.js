// Drawing helpers for the themes in songs-a.js and songs-b.js.
// `bits` are short-lived pieces thrown out by a beat: { kind, age, life, ... }, in units of the disc radius.
const bits = [];
let tick = 0, stageTime = 0, beatCount = 0;
const rand = (a, b) => a + Math.random() * (b - a), pick = list => list[Math.floor(Math.random() * list.length)];
const tint = (hex, a) => hex + Math.round(Math.max(0, Math.min(1, a)) * 255).toString(16).padStart(2, '0');
const polar = (angle, r) => [Math.cos(angle) * r, Math.sin(angle) * r];
const add = bit => { if (bits.length < 170) bits.push({ age: 0, ...bit }); };

function stepThemes(dt) {
  tick = dt;
  stageTime += dt;
  for (let i = bits.length - 1; i >= 0; i--) if ((bits[i].age += dt) > bits[i].life) bits.splice(i, 1);
}
function resetThemes() { bits.length = 0; stageTime = beatCount = 0; }

const ON_BEAT = {}, SCENES = {}, GENTLE = new Set();   // filled by theme()

const star = (points, inner) => new Path2D('M' + Array.from({ length: points * 2 }, (_, k) =>
  polar(k * Math.PI / points - Math.PI / 2, k % 2 ? inner : 1).map(n => n.toFixed(3)).join(' ')).join('L') + 'Z');
const HEART = new Path2D('M0 .9C-1.5-.15-.85-1.05-.38-.95-.12-.9 0-.68 0-.5 0-.68 .12-.9 .38-.95 .85-1.05 1.5-.15 0 .9Z'), STAR = star(5, .5), GLINT = star(4, .16);
const PETAL = new Path2D('M0 1C-.55 .55-.78-.05-.55-.6C-.45-.85-.2-.98-.1-.95Q-.03-.85 0-.7Q.03-.85 .1-.95C.2-.98 .45-.85 .55-.6C.78-.05 .55 .55 0 1Z');
const spread = (n, make) => Array.from({ length: n }, (_, k) => make(k));
const circle = (x, y, r) => { pen.beginPath(); pen.arc(x, y, Math.max(0, r), 0, 7); };
const noise = (...n) => { const s = Math.sin(n.reduce((a, v, i) => a + v * [127.1, 311.7, 74.7][i], 0)) * 43758.5; return s - Math.floor(s); };
const fadeOut = (b, hold = 2) => Math.min(1, (1 - b.age / b.life) * hold);

// Here one unit is the disc's radius: the disc covers everything closer than 1 to the middle (0, 0).
// X and Y are how far the canvas reaches; a phone shows about 1.6 to each side, a computer about 2.5.
let stride = 0;                                             // follows beatCount smoothly
const theme = (name, draw, beat, gentle) => {
  SCENES[name] = (R, W, H, accent) => {
    stride = Math.abs(beatCount - stride) > 3 ? beatCount : stride + (beatCount - stride) * Math.min(1, tick * 12);
    pen.save(); pen.scale(R, R); pen.lineJoin = 'round'; draw((viz.half || W / 2) / R, H / 2 / R, accent); pen.restore();
  };
  if (beat) ON_BEAT[name] = beat;
  if (gentle) GENTLE.add(name);
};
const TAU = Math.PI * 2, clamp = v => Math.max(0, Math.min(1, v)), wave = (speed, shift = 0) => Math.sin(stageTime * speed + shift);
const dot = (x, y, r, c, a = 1) => { pen.globalAlpha = clamp(a); pen.fillStyle = c; circle(x, y, r); pen.fill(); };
const ring = (r, w, c, a = 1) => { pen.globalAlpha = clamp(a); pen.strokeStyle = c; pen.lineWidth = w; circle(0, 0, r); pen.stroke(); };
const glow = (x, y, r, c, a = 1) => {
  const g = pen.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, c); g.addColorStop(.4, tint(c, .45)); g.addColorStop(1, tint(c, 0));
  pen.globalAlpha = clamp(a); pen.fillStyle = g; circle(x, y, r); pen.fill();
};
const lines = (c, w, a, path, cap = 'round') => { pen.globalAlpha = clamp(a); pen.strokeStyle = c; pen.lineWidth = w; pen.lineCap = cap; pen.beginPath(); path(); pen.stroke(); };
const shape = (c, a, path) => { pen.globalAlpha = clamp(a); pen.fillStyle = c; pen.beginPath(); path(); pen.fill(); };
const poly = (...p) => { p.forEach(([x, y], i) => i ? pen.lineTo(x, y) : pen.moveTo(x, y)); pen.closePath(); };
const sheet = (X, Y, stops, a = 1) => { const g = pen.createLinearGradient(0, -Y, 0, Y); stops.forEach(([s, c]) => g.addColorStop(s, c)); pen.globalAlpha = a; pen.fillStyle = g; pen.fillRect(-X, -Y, X * 2, Y * 2); };
const place = (x, y, turn, size, draw) => { pen.save(); pen.translate(x, y); pen.rotate(turn); pen.scale(size, size); draw(); pen.restore(); };
const put = (path, x, y, size, turn, fill, a = 1, edge, w = .15) => place(x, y, turn, Math.max(.001, size), () => {
  pen.globalAlpha = clamp(a);
  if (edge) { pen.strokeStyle = edge; pen.lineWidth = w; pen.stroke(path); }
  if (fill) { pen.fillStyle = fill; pen.fill(path); }
});
const word = (text, x, y, size, c, turn = 0, a = 1, edge, w = 22) => place(x, y, turn, Math.max(.0001, size / 100), () => {
  pen.globalAlpha = clamp(a); pen.font = '900 100px Anybody, sans-serif'; pen.textAlign = 'center'; pen.textBaseline = 'middle';
  if (edge) { pen.strokeStyle = edge; pen.lineWidth = w; pen.strokeText(text, 0, 0); }
  if (c) { pen.fillStyle = c; pen.fillText(text, 0, 0); }
});
// Pieces that drift across the whole picture and come back on the other side.
const swarm = (n, extra = () => ({})) => spread(n, k => ({ x: rand(-.5, .5), y: ((k * 7) % n + Math.random()) / n - .5, s: rand(.6, 1.3), t: rand(0, TAU), k, ...extra(k) }));
const flow = (f, vx, vy, X, Y) => {
  f.t += tick; f.x += vx * tick / X / 2; f.y += vy * tick / Y / 2;
  if (f.x > .5) f.x -= 1; if (f.x < -.5) f.x += 1;
  if (f.y > .5) { f.y -= 1; f.x = rand(-.5, .5); } if (f.y < -.5) { f.y += 1; f.x = rand(-.5, .5); }
  return [f.x * 2 * X, f.y * 2 * Y, clamp((.5 - Math.abs(f.y)) * 8)];
};
const each = (kind, draw) => { for (const b of bits) if (b.kind === kind) draw(b, b.age / b.life); };
const throwOut = (kind, n, make) => { for (let k = 0; k < n; k++) add({ kind, life: rand(.8, 1.5), a: rand(0, TAU), v: rand(.6, 1.6), turn: rand(-1, 1), s: rand(.7, 1.3), ...(make ? make(k) : {}) }); };
const flung = (b, p, far = 1.3, from = 1) => polar(b.a, from + (1 - (1 - p) ** 2) * b.v * far);
const popIn = b => Math.min(1, b.age * 8) * (1 + .35 * Math.sin(Math.min(1, b.age * 4) * Math.PI));
const side = () => (beatCount % 2 ? 1 : -1);
const nearDisc = (min = 1.3, max = 1.8) => { const [x, y] = polar(rand(0, TAU), rand(min, max)); return { x, y }; };
const strip = (n, r, turn, draw) => { for (let k = 0; k < n; k++) { const a = k * TAU / n + turn; place(...polar(a, r), a, 1, () => draw(k)); } };

const DROP = new Path2D('M0-1.25C.2-.6 .72-.2 .72 .3A.72 .72 0 0 1-.72 .3C-.72-.2-.2-.6 0-1.25Z');
const CLOUD = new Path2D('M-1 .4A.4 .4 0 0 1-.85-.36A.55 .55 0 0 1 .12-.62A.46 .46 0 0 1 .78-.2A.32 .32 0 0 1 1 .4Z');
