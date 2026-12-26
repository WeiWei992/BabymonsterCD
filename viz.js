// Songs with their own theme: YouTube id -> style. A song that is not listed gets 'waves' in its album's colours.
// Each id needs beats/<id>.json: loudness of 6 pitch ranges (bass to treble), 25 times a second.
// It holds no audio, only levels, and lets the effect follow a YouTube video the page cannot hear.
const EFFECTS = {
  'ynOtYmpZxak': 'dream',       // DREAM
  'olDWm2veCrM': 'baseball',    // BATTER UP
  'GsV1i0QHi-o': 'neonscript',  // Stuck In The Middle
  'XnvvqFWdoz0': 'claws',       // MONSTERS (Intro)
  '2wA_b6YHjqQ': 'gothic',      // SHEESH
  'M8r3x4Re8-I': 'halftone',    // LIKE THAT
  'eJCHKjt0MPw': 'chrome',      // FOREVER
  'o0oW3lPoOXM': 'shutter',     // CLIK CLAK
  'Zp-Jhuhq0bQ': 'drip',        // DRIP
  'q2KJumLIxsM': 'daisy',       // Love, Maybe
  'XShaIZs7J7M': 'texting',     // Really Like You
  'Gz_yRl6703c': 'vault',       // BILLIONAIRE
  '1kXLsrun51s': 'balloons',    // Love In My Heart
  'EYMBCcCbxpU': 'tokyo',       // Woke Up In Tokyo (RUKA & ASA)
  'VTUm10Ja4f8': 'ghostfire',   // Ghost
  'xn8mQqz2xmM': 'sauce',       // HOT SAUCE
  'wlHwjkYpSr0': 'rise',        // WE GO UP
  'yd_uG3TtREs': 'hypno',       // PSYCHO
  'SbdOIdg2McI': 'lava',        // SUPA DUPA LUV
  'b361rg4AJgc': 'western',     // WILD
  'xXZwZ0DolJc': 'moon',        // MOON
  'x3eqqoZPV_E': 'brush',       // 춤 (CHOOM)
  '9cS2wv6AfHk': 'summer',      // I LIKE IT
  'PDs_wgMaG48': 'lovelock',    // LOCKED IN
  'naoGk-Zjc1s': 'honey',       // SUGAR HONEY ICE TEA
  'oC6brLXQe4I': 'embers',      // DESERVE
};
const FPS = 25;
const viz = $('viz'), pen = viz.getContext('2d'), disc = $('disc');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const maps = new Map();              // song + source -> beat map, or null while loading
let effect = null, frameId = 0, lastFrame = -1;
let pulse = 0, soft = .3, power = .4, level = Array(6).fill(.35);

/* ---------- Beat maps ---------- */
// Finds how hard each beat hits and how intense each part of the song is.
function beatMap(bands) {
  const n = bands[0].length, hit = new Float32Array(n), full = new Float32Array(n), power = new Float32Array(n);
  const top = (a, p) => Float32Array.from(a).sort()[Math.floor(a.length * p)] || 1;
  for (let i = 0; i < n; i++) {
    full[i] = (bands[0][i] * 1.5 + bands[1][i] * 1.2 + bands[2][i] + bands[3][i] + bands[4][i] + bands[5][i]) / 6.7;
    for (const [b, w] of [[0, 1], [1, .7], [3, .35], [4, .35]]) {
      const before = i > 2 ? Math.min(bands[b][i - 1], bands[b][i - 2], bands[b][i - 3]) : bands[b][i];
      hit[i] += w * Math.max(0, bands[b][i] - before);
    }
  }
  const hard = top(hit, .97), loud = top(full, .9);
  let sum = 0;
  const half = FPS;                  // average over about 2 seconds
  for (let i = 0; i < n + half; i++) {
    if (i < n) sum += full[i];
    if (i >= half * 2) sum -= full[i - half * 2];
    if (i >= half) power[i - half] = Math.min(1, sum / Math.min(i + 1, half * 2) / loud);
  }
  for (let i = 0; i < n; i++) hit[i] = Math.min(1, hit[i] / hard);
  return { bands, hit, power, n };
}
async function mapFromYouTube(id) {
  const res = await fetch(`beats/${id}.json`);
  if (!res.ok) throw new Error('no beat map');
  return beatMap((await res.json()).bands.map(s => Float32Array.from(s, c => (c.charCodeAt(0) - 48) / 63)));
}
// The owner's file can be a different edit from the video, so it is measured on the phone itself.
async function mapFromFile(file) {
  const rate = 16000, raw = await file.arrayBuffer();
  const sound = await new OfflineAudioContext(1, 1, rate).decodeAudioData(raw);
  const bands = [], size = rate / FPS;
  for (const [low, high] of [[0, 90], [90, 200], [200, 600], [600, 2000], [2000, 6000], [6000, 0]]) {
    const ctx = new OfflineAudioContext(1, sound.length, rate), src = ctx.createBufferSource();
    src.buffer = sound;
    let node = src;
    for (const [type, freq] of [['highpass', low], ['highpass', low], ['lowpass', high], ['lowpass', high]]) {
      if (!freq) continue;
      const f = ctx.createBiquadFilter();
      f.type = type; f.frequency.value = freq;
      node.connect(f); node = f;
    }
    node.connect(ctx.destination);
    src.start();
    const d = (await ctx.startRendering()).getChannelData(0), out = new Float32Array(Math.floor(d.length / size));
    for (let i = 0; i < out.length; i++) {
      let s = 0;
      for (let k = i * size; k < (i + 1) * size; k++) s += d[k] * d[k];
      out[i] = Math.sqrt(s / size);
    }
    const peak = Float32Array.from(out).sort()[Math.floor(out.length * .99)] || 1;
    bands.push(out.map(v => Math.min(1, v / peak)));
  }
  return beatMap(bands);
}
const songKey = () => {
  const id = SONGS[current].id, f = files.get(id);
  return f ? `${id}|${f.name}|${f.size}` : id;
};
function loadMap() {
  const key = songKey(), id = SONGS[current].id, file = files.get(id);
  if (maps.has(key)) return;
  maps.set(key, null);
  (file ? mapFromFile(file) : mapFromYouTube(id)).then(m => maps.set(key, m)).catch(() => maps.delete(key));
}

/* ---------- Song position ---------- */
// YouTube only reports its position a few times a second, so fill in the gaps.
let seen = -1, anchor = 0, anchorAt = 0;
function songTime(now) {
  if (files.has(SONGS[current].id)) return audio.currentTime;
  if (!ytReady) return 0;
  const t = yt.getCurrentTime() || 0, speed = (yt.getPlaybackRate && yt.getPlaybackRate()) || 1;
  const guess = anchor + (now - anchorAt) / 1000 * speed;
  if (t !== seen) {
    seen = t;
    if (Math.abs(t - guess) > .06) { anchor = t; anchorAt = now; return t; }
  }
  return Math.min(guess, t + 1);
}

/* ---------- Drawing ---------- */
function advance(now) {
  const map = maps.get(songKey());
  if (!map) return;
  const at = songTime(now) * FPS, i = Math.floor(at);
  if (i === lastFrame || i < 0 || i >= map.n) return;
  // Catch up on skipped frames so a beat is never missed on a slow phone.
  const from = i > lastFrame && i - lastFrame < 8 ? lastFrame + 1 : i;
  for (let f = from; f <= i; f++) {
    power = map.power[f];
    pulse = Math.max(pulse * .8, map.hit[f] * (.25 + .75 * power));
    soft += (Math.max(power * .45, pulse) - soft) * .16;     // the same beat, but slow and gentle
    for (let b = 0; b < 6; b++) level[b] = Math.max(level[b] * .78, map.bands[b][f] * (.3 + .7 * power));
    const h = map.hit;
    if (h[f] > .45 && h[f] >= h[f - 1] && h[f] > h[f + 1] && ON_BEAT[effect]) {
      beatCount++;
      ON_BEAT[effect](h[f] * (.3 + .7 * power));
    }
  }
  lastFrame = i;
}
let drawnAt = 0;
function draw(now) {
  const dpr = viz.dpr, W = viz.width / dpr, H = viz.height / dpr, R = disc.offsetHeight / 2, accent = viz.accent;
  stepThemes(Math.min(.05, Math.max(0, (now - drawnAt) / 1000)) * playing);
  drawnAt = now;
  pen.setTransform(1, 0, 0, 1, 0, 0);
  pen.clearRect(0, 0, viz.width, viz.height);
  pen.setTransform(dpr, 0, 0, dpr, viz.width / 2, viz.height / 2);
  if (effect === 'waves') drawWaves(R, W, viz.wave);
  if (SCENES[effect]) SCENES[effect](R, W, H, accent);
  if (GENTLE.has(effect)) {
    disc.style.transform = `scale(${(1 + soft * .07).toFixed(4)})`;
    return;
  }
  disc.style.transform = `translateY(${(-pulse * 2).toFixed(2)}%) scale(${(1 + pulse * .13).toFixed(4)})`;
  $('title').style.setProperty('--hit', pulse.toFixed(3));
  $('title').style.setProperty('--side', beatCount % 2 ? 1 : -1);
}
// Wavy rings: each strong beat sends one out from the CD, and the ring at the edge swells with the music.
ON_BEAT.waves = force => add({ kind: 'wave', life: 1.5, force, turn: beatCount % 2 * Math.PI });
function wavyRing(r, height, bumps, turn) {
  pen.beginPath();
  for (let d = 0; d < 360; d += 2) {
    const a = d * Math.PI / 180, q = r + height * Math.sin(bumps * a + turn);
    pen.lineTo(Math.cos(a) * q, Math.sin(a) * q);
  }
  pen.closePath();
}
function drawWaves(R, W, accent) {
  const reach = Math.min(3, Math.max(2.1, W / 2 / R));
  pen.lineJoin = 'round';
  for (const b of bits) if (b.kind === 'wave') {
    const p = b.age / b.life, out = 1 - (1 - p) ** 1.8;
    pen.globalAlpha = (1 - p) ** 1.2 * (.35 + .65 * b.force);
    pen.strokeStyle = b.force > .75 ? accent : viz.ink;
    pen.lineWidth = R * (.012 + .035 * b.force * (1 - p));
    wavyRing(R * (1.06 + out * (reach - 1.06)), R * (.035 + .075 * b.force), 12, b.turn);
    pen.stroke();
  }
  // six rings at the edge, bass on the inside, each swelling with its own part of the sound
  for (let k = 5; k >= 0; k--) {
    const loud = level[k];
    pen.globalAlpha = .9 - k * .12;
    pen.strokeStyle = k % 2 ? accent : viz.ink;
    pen.lineWidth = R * (.026 - k * .003);
    wavyRing(R * (1.07 + pulse * .13 + k * (.045 + .035 * power)), R * (.008 + .07 * loud), 12, k * Math.PI / 3);
    pen.stroke();
  }
}

const wide = matchMedia('(min-width:900px)');

/* ---------- Start and stop ---------- */
function fit() {
  if (!effect) return;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  viz.dpr = dpr;
  viz.width = Math.round(viz.offsetWidth * dpr);
  viz.height = Math.round(viz.offsetHeight * dpr);
  viz.half = Math.min(viz.offsetWidth, wide.matches ? $('case').closest('.deck').clientWidth : innerWidth) / 2;   // how far to each side can be seen
  // Read the colour through a canvas pixel, so any CSS colour format works.
  const c = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  c.fillStyle = getComputedStyle(viz).color;
  c.fillRect(0, 0, 1, 1);
  viz.rgb = [...c.getImageData(0, 0, 1, 1).data].slice(0, 3).join(' ');
  viz.ink = `rgb(${viz.rgb})`;
  viz.accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
  // On phones the album's page is pale, so a pale accent would vanish: use the panel colour for the waves.
  const pale = [1, 3, 5].reduce((sum, i, k) => sum + parseInt(viz.accent.slice(i, i + 2), 16) * [.3, .59, .11][k], 0) > 140;
  viz.wave = pale && !wide.matches ? getComputedStyle(document.documentElement).getPropertyValue('--c').trim() : viz.accent;
  draw(performance.now());
}
function loop(now) {
  frameId = 0;
  if (!effect || !playing || calm.matches) return;
  advance(now);
  draw(now);
  frameId = requestAnimationFrame(loop);
}
// Called by script.js whenever the song or the play state changes.
function updateEffect(recolour) {
  const next = EFFECTS[SONGS[current].id] || 'waves', key = songKey();
  if (next !== effect || key !== viz.key) {
    effect = next; viz.key = key;
    lastFrame = seen = -1; pulse = 0; soft = .3; power = .4; level.fill(.3);
    disc.style.transform = '';
    document.body.dataset.fx = effect || '';
    resetThemes();
    recolour = true;
  }
  if (!effect) return;
  if (recolour) fit();
  loadMap();
  if (playing && !frameId) frameId = requestAnimationFrame(loop);
}
new ResizeObserver(fit).observe($('case'));
if (viz.key === undefined && document.querySelector('.list li')) updateEffect();
