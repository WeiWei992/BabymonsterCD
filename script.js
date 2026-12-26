// One entry per release, by the date it first came out. Colours are taken from the cover:
// color = panel, on = text on the panel, accent = play button and highlights.
// Cover images are shown from Apple Music, not stored here.
const ALBUMS = {
  dream: { name: 'DREAM (Pre-debut)', date: '2023-05-14', color: '#dfe9f7', on: '#24406e', accent: '#2f62b8',
    link: 'babymons7er-ep/1737962888',
    art: 'Music221/v4/fb/68/85/fb68856f-4965-5d30-78ea-fe6bb261f4ff/3000px.jpg' },
  batterup: { name: 'BATTER UP', date: '2023-11-27', color: '#0f1240', on: '#f3f1ea', accent: '#f0432c',
    link: 'batter-up-single/1717533939',
    art: 'Music126/v4/cf/fd/ec/cffdec06-a89b-326f-f897-13a5a7c657f4/BABYMONSTER_BATTER_UP_Cover_4000.jpg' },
  stuck: { name: 'Stuck In The Middle', date: '2024-02-01', color: '#04303f', on: '#e6fdff', accent: '#5fe6f5',
    link: 'stuck-in-the-middle-single/1727482937',
    art: 'Music126/v4/fc/ec/8a/fcec8ac9-47f7-f0b1-c777-0f5a96ba542a/BM_STIM_Cover_4000.jpg' },
  mini1: { name: 'BABYMONS7ER', date: '2024-04-01', color: '#f6f2f1', on: '#7c0d16', accent: '#c4142a',
    link: 'babymons7er-ep/1737962888',
    art: 'Music221/v4/fb/68/85/fb68856f-4965-5d30-78ea-fe6bb261f4ff/3000px.jpg' },
  forever: { name: 'FOREVER', date: '2024-07-01', color: '#aebdd6', on: '#16294a', accent: '#2c5fa8',
    link: 'forever-single/1753210714',
    art: 'Music211/v4/5b/2a/86/5b2a8611-2005-2287-1981-9edac10b795b/BABYMONSTER_FORVER.jpg' },
  drip: { name: 'DRIP', date: '2024-11-01', color: '#2a0a78', on: '#ffe3f6', accent: '#ff2fae',
    link: 'drip/1773262053',
    art: 'Music221/v4/b9/e1/ef/b9e1ef3a-e3eb-8152-e91b-20aca0fc9ffd/BM_DRIP_Digital-Cover_4000.jpg' },
  ghost: { name: 'Ghost', date: '2025-05-07', color: '#0c0518', on: '#fff3d6', accent: '#ffd45e',
    link: 'ghost-single/1810613358',
    art: 'Music221/v4/5b/88/8f/5b888f67-7354-c59c-dbf1-0c9832d83378/4547366747492.jpg' },
  hotsauce: { name: 'HOT SAUCE', date: '2025-07-01', color: '#141414', on: '#fff6e6', accent: '#ff4a2e',
    link: 'hot-sauce-single/1822714115',
    art: 'Music221/v4/d6/82/b4/d682b4f1-cc18-237f-361e-d735e36ae034/8809519880699_cover.jpg' },
  wegoup: { name: 'WE GO UP', date: '2025-10-10', color: '#17191a', on: '#eef2ee', accent: '#2bea1e',
    link: 'we-go-up-ep/1843247940',
    art: 'Music221/v4/dc/2c/91/dc2c911c-4860-2834-2fc8-3d1d55f077d8/8809519880989_cover.jpg' },
  choom: { name: '춤 (CHOOM)', date: '2026-05-04', color: '#a30a0a', on: '#fff0e8', accent: '#ffd9b8',
    link: '%EC%B6%A4-choom-ep/1895588322',
    art: 'Music221/v4/01/cb/8f/01cb8f4b-e6da-9898-6c66-c77fa5bc3c48/8809519881283_cover.jpg' },
  sugar: { name: 'SUGAR HONEY ICE TEA', date: '2026-06-08', color: '#ffc838', on: '#1a1408', accent: '#a83c00',
    link: 'sugar-honey-ice-tea-single/6774417988',
    art: 'Music211/v4/77/8e/36/778e36c9-909f-75f0-940a-91baf34e3a82/8809519881382_cover.jpg' },
  deserve: { name: 'DESERVE', date: '2026-10-23', color: '#17181a', on: '#f0eee9', accent: '#ff8a3d',
    link: 'deserve-single/6823611519',
    art: 'Music211/v4/e5/57/b5/e557b507-2668-752b-4260-34af04ea0d7b/8809519881528_cover.jpg' },
};
const artUrl = (album, size) => `https://is1-ssl.mzstatic.com/image/thumb/${album.art}/${size}x${size}bb.jpg`;

// Every BABYMONSTER song in order of release, once each (no remixes, live versions or second versions).
// Edit this list to change the CD. `id` is the part after "v=" in a YouTube link.
// `look` gives a song its own colours in place of the album's, on a dark page (or a light one).
// `match` holds words looked for in the names of the song files you add, in small letters without punctuation.
const SONGS = [
  { title: 'DREAM', id: 'ynOtYmpZxak', album: 'dream', match: ['dream'],
    look: { color: '#c9dcf5', on: '#1f3f78', accent: '#2f62b8', light: true } },
  { title: 'BATTER UP', id: 'olDWm2veCrM', album: 'batterup', match: ['batter up'],
    look: { color: '#10143f', on: '#fbf7ec', accent: '#ff5a3c' } },
  { title: 'Stuck In The Middle', id: 'GsV1i0QHi-o', album: 'stuck', match: ['stuck in the middle'],
    look: { color: '#04293a', on: '#e6fdff', accent: '#5fe6f5' } },
  { title: 'MONSTERS (Intro)', id: 'XnvvqFWdoz0', album: 'mini1', match: ['monsters'],
    look: { color: '#f3efee', on: '#7c0d16', accent: '#c4142a', light: true } },
  { title: 'SHEESH', id: '2wA_b6YHjqQ', album: 'mini1', match: ['sheesh'],
    look: { color: '#1a0508', on: '#ffe9d2', accent: '#ff4a3a' } },
  { title: 'LIKE THAT', id: 'M8r3x4Re8-I', album: 'mini1', match: ['like that'],
    look: { color: '#f4f4f2', on: '#111111', accent: '#c8156a', light: true } },
  { title: 'FOREVER', id: 'eJCHKjt0MPw', album: 'forever', match: ['forever'],
    look: { color: '#16294a', on: '#f2f7ff', accent: '#a9ccff' } },
  { title: 'CLIK CLAK', id: 'o0oW3lPoOXM', album: 'drip', match: ['clik clak'],
    look: { color: '#0c0c0d', on: '#f6f6f6', accent: '#ff3b3b' } },
  { title: 'DRIP', id: 'Zp-Jhuhq0bQ', album: 'drip', match: ['drip'],
    look: { color: '#2a0a78', on: '#ffe3f6', accent: '#ff5cc0' } },
  { title: 'Love, Maybe', id: 'q2KJumLIxsM', album: 'drip', match: ['love maybe'],
    look: { color: '#bfe3d4', on: '#1d4d40', accent: '#1f6f5a', light: true } },
  { title: 'Really Like You', id: 'XShaIZs7J7M', album: 'drip', match: ['really like you'],
    look: { color: '#b7d3f2', on: '#1d3557', accent: '#b02a5c', light: true } },
  { title: 'BILLIONAIRE', id: 'Gz_yRl6703c', album: 'drip', match: ['billionaire'],
    look: { color: '#04201f', on: '#eafff3', accent: '#e9c767' } },
  { title: 'Love In My Heart', id: '1kXLsrun51s', album: 'drip', match: ['love in my heart'],
    look: { color: '#7a3a1c', on: '#fff1da', accent: '#ffc163' } },
  { title: 'Woke Up In Tokyo (RUKA & ASA)', id: 'EYMBCcCbxpU', album: 'drip', match: ['woke up in tokyo'],
    look: { color: '#1a0b2e', on: '#fff0f2', accent: '#ff4d5e' } },
  { title: 'Ghost', id: 'VTUm10Ja4f8', album: 'ghost', match: ['ghost'],
    look: { color: '#0c0518', on: '#fff3d6', accent: '#ffd45e' } },
  { title: 'HOT SAUCE', id: 'xn8mQqz2xmM', album: 'hotsauce', match: ['hot sauce'],
    look: { color: '#a81a10', on: '#fff3d8', accent: '#ffd23f' } },
  { title: 'WE GO UP', id: 'wlHwjkYpSr0', album: 'wegoup', match: ['we go up'],
    look: { color: '#121416', on: '#f1f6f0', accent: '#2bea1e' } },
  { title: 'PSYCHO', id: 'yd_uG3TtREs', album: 'wegoup', match: ['psycho'],
    look: { color: '#16020a', on: '#ffe6ea', accent: '#ff3355' } },
  { title: 'SUPA DUPA LUV', id: 'SbdOIdg2McI', album: 'wegoup', match: ['supa dupa luv'],
    look: { color: '#3a1a66', on: '#ffeaf8', accent: '#ff9fd8' } },
  { title: 'WILD', id: 'b361rg4AJgc', album: 'wegoup', match: ['wild'],
    look: { color: '#5a2214', on: '#fff0d2', accent: '#ffb648' } },
  { title: 'MOON', id: 'xXZwZ0DolJc', album: 'choom', match: ['moon'],
    look: { color: '#07080f', on: '#f4f1e4', accent: '#e8dcae' } },
  { title: '춤 (CHOOM)', id: 'x3eqqoZPV_E', album: 'choom', match: ['choom', '춤'],
    look: { color: '#a30a0a', on: '#fff0e8', accent: '#ffd9b8' } },
  { title: 'I LIKE IT', id: '9cS2wv6AfHk', album: 'choom', match: ['i like it'],
    look: { color: '#8fe3ea', on: '#0c4a5a', accent: '#c2185b', light: true } },
  { title: 'LOCKED IN', id: 'PDs_wgMaG48', album: 'choom', match: ['locked in'],
    look: { color: '#4a2340', on: '#ffeedd', accent: '#ffb48a' } },
  { title: 'SUGAR HONEY ICE TEA', id: 'naoGk-Zjc1s', album: 'sugar', match: ['sugar honey ice tea'],
    look: { color: '#ffc838', on: '#1a1408', accent: '#a83c00', light: true } },
  { title: 'DESERVE', id: 'oC6brLXQe4I', album: 'deserve', match: ['deserve'],
    look: { color: '#121214', on: '#f3eee6', accent: '#ff8a3d' } },
];

const $ = id => document.getElementById(id);
const audio = $('audio');
const files = new Map();          // YouTube id -> the owner's audio file
const day = song => ALBUMS[song.album].date;
let newestFirst = false;
try { newestFirst = localStorage.getItem('bm-order') === 'newest'; } catch { /* storage blocked */ }
function sortSongs() {      // songs of one release keep their track order
  SONGS.sort((a, b) => (newestFirst ? -1 : 1) * day(a).localeCompare(day(b)));
}
sortSongs();
let current = 0, playing = false, wantPlay = false;
let yt = null, ytReady = false, objectUrl = null;

/* ---------- Saved song files (IndexedDB, this browser only) ---------- */
const db = new Promise((ok, no) => {
  const r = indexedDB.open('babymonster-cd', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('songs');
  r.onsuccess = () => ok(r.result);
  r.onerror = () => no(r.error);
});
db.catch(() => {});
async function store(mode, work) {
  const tx = (await db).transaction('songs', mode);
  const out = work(tx.objectStore('songs'));
  return new Promise((ok, no) => {
    tx.oncomplete = () => ok(out && out.result);
    tx.onerror = tx.onabort = () => no(tx.error);
  });
}
async function loadFiles() {
  try {
    const d = await db;
    await new Promise((ok, no) => {
      const r = d.transaction('songs').objectStore('songs').openCursor();
      r.onsuccess = () => {
        const c = r.result;
        if (!c) return ok();
        files.set(c.key, c.value);
        c.continue();
      };
      r.onerror = () => no(r.error);
    });
  } catch { $('fileStatus').textContent = 'This browser is blocking storage, so files cannot be saved here.'; }
}

/* ---------- Display ---------- */
const clock = s => isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : '0:00';
function setPlaying(on) {
  playing = on;
  document.body.classList.toggle('playing', on);
  $('play').setAttribute('aria-label', on ? 'Pause' : 'Play');
  $('playIcon').setAttribute('d', on ? 'M6 4h4v16H6zM14 4h4v16h-4z' : 'M7 4v16l13-8z');
  if ('mediaSession' in navigator) navigator.mediaSession.playbackState = on ? 'playing' : 'paused';
  if (window.updateEffect) updateEffect();
}
let rows = [];                    // one button per song, in the order of SONGS
function buildList() {
  const years = new Map();
  rows = SONGS.map((t, i) => {
    const date = new Date(day(t) + 'T00:00'), year = date.getFullYear();
    const li = document.createElement('li'), b = document.createElement('button');
    b.type = 'button';
    b.innerHTML = '<img class="thumb" alt="" width="44" height="44" loading="lazy"><span class="name"><span></span><small></small></span><time class="tag"></time>';
    b.children[0].src = artUrl(ALBUMS[t.album], 120);
    b.children[1].children[0].textContent = t.title;
    b.children[2].dateTime = day(t);
    b.children[2].textContent = date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
    b.onclick = () => {
      openCase();
      select(i, true);
      // On phones the CD and video are above the list, so go back up to them.
      if (innerWidth < 900) scrollTo(0, 0);
    };
    li.append(b);
    if (!years.has(year)) {
      const box = document.createElement('section'), h = document.createElement('h3'), ol = document.createElement('ol');
      h.textContent = year;
      box.append(h, ol);
      years.set(year, box);
    }
    years.get(year).lastChild.append(li);
    return b;
  });
  $('list').replaceChildren(...years.values());
  $('count').textContent = `${SONGS.length} songs`;
  $('order').value = newestFirst ? 'newest' : 'oldest';
}
$('order').onchange = e => {
  const song = SONGS[current];
  newestFirst = e.target.value === 'newest';
  try { localStorage.setItem('bm-order', e.target.value); } catch { /* storage blocked */ }
  sortSongs();
  current = SONGS.indexOf(song);
  rows = [];
  render();
};
function render() {
  const s = SONGS[current], own = files.has(s.id);
  const al = { ...ALBUMS[s.album], ...s.look }, root = document.documentElement.style;
  root.setProperty('--c', al.color);
  root.setProperty('--on', al.on);
  root.setProperty('--accent', al.accent);
  root.setProperty('--art', `url("${artUrl(al, 600)}")`);
  document.documentElement.classList.toggle('dark', !!s.look && !s.look.light);
  document.documentElement.classList.toggle('light', !!s.look && !!s.look.light);
  $('title').textContent = s.title;
  $('album').textContent = `${al.name} (${al.date.slice(0, 4)})`;
  $('album').href = 'https://music.apple.com/my/album/' + al.link;
  $('title').style.setProperty('--len', s.title.length);
  $('source').textContent = own ? 'From your file' : 'From YouTube';
  $('videoBox').hidden = own;
  $('seekBox').hidden = !own;
  if (!rows.length) buildList();
  rows.forEach((b, i) => {
    const t = SONGS[i];
    b.setAttribute('aria-current', i === current);
    b.querySelector('small').textContent = ALBUMS[t.album].name + (files.has(t.id) ? ' · My file' : '');
  });
  // Fetch the covers on either side now, so the disc changes without a blank moment.
  if ($('case').classList.contains('open'))
    for (const n of [1, SONGS.length - 1]) new Image().src = artUrl(ALBUMS[SONGS[(current + n) % SONGS.length].album], 600);
  $('clear').hidden = !files.size;
  if (window.updateEffect) updateEffect(true);
}

/* ---------- Playback ---------- */
function select(i, start) {
  current = (i + SONGS.length) % SONGS.length;
  wantPlay = start;
  const s = SONGS[current], file = files.get(s.id);
  audio.pause();
  if (objectUrl) { URL.revokeObjectURL(objectUrl); objectUrl = null; audio.removeAttribute('src'); }
  setPlaying(false);
  render();
  if (file) {
    if (ytReady) yt.stopVideo();
    audio.src = objectUrl = URL.createObjectURL(file);
    if (start) audio.play().catch(() => setPlaying(false));
    if ('mediaSession' in navigator)
      navigator.mediaSession.metadata = new MediaMetadata({
        title: s.title, artist: 'BABYMONSTER', album: ALBUMS[s.album].name,
        artwork: [{ src: artUrl(ALBUMS[s.album], 600), sizes: '600x600', type: 'image/jpeg' }],
      });
  } else if (ytReady) {
    start ? yt.loadVideoById(s.id) : yt.cueVideoById(s.id);
  } else loadYouTube();
}
function toggle() {
  openCase();
  const own = files.has(SONGS[current].id);
  wantPlay = !playing;
  if (own) playing ? audio.pause() : audio.play().catch(() => setPlaying(false));
  else if (ytReady) playing ? yt.pauseVideo() : yt.playVideo();
}
const step = n => select(current + n, true);

audio.onplay = () => setPlaying(true);
audio.onpause = () => setPlaying(false);
audio.onended = () => step(1);
audio.onerror = () => {
  if (objectUrl) $('source').textContent = 'This file will not play here. Try an MP3 or M4A copy.';
};
audio.ontimeupdate = audio.onloadedmetadata = () => {
  $('now').textContent = clock(audio.currentTime);
  $('total').textContent = clock(audio.duration);
  $('seek').value = audio.duration ? audio.currentTime / audio.duration * 100 : 0;
};
$('seek').oninput = e => { if (audio.duration) audio.currentTime = e.target.value / 100 * audio.duration; };

function loadYouTube() {
  if (document.getElementById('ytApi')) return;
  const tag = document.createElement('script');
  tag.id = 'ytApi';
  tag.src = 'https://www.youtube.com/iframe_api';
  tag.onerror = () => { tag.remove(); $('source').textContent = 'YouTube did not load. Check your connection.'; };
  document.head.append(tag);
}
window.onYouTubeIframeAPIReady = () => {
  yt = new YT.Player('yt', {
    videoId: SONGS[current].id,
    playerVars: { playsinline: 1, rel: 0 },
    events: {
      onReady() {
        ytReady = true;
        const s = SONGS[current];
        if (files.has(s.id)) return;
        wantPlay ? yt.loadVideoById(s.id) : yt.cueVideoById(s.id);
      },
      onStateChange(e) {
        if (files.has(SONGS[current].id)) return;
        // YouTube reports "unstarted" (-1) for as long as an ad plays before the song.
        if (e.data === -1 && wantPlay) $('source').textContent = 'Starting on YouTube. An ad may play first.';
        if (e.data === YT.PlayerState.PLAYING) {
          openCase();
          setPlaying(true);
          $('source').textContent = 'From YouTube';
        }
        if (e.data === YT.PlayerState.PAUSED) setPlaying(false);
        if (e.data === YT.PlayerState.ENDED) step(1);
      },
      onError() {
        const s = SONGS[current];
        if (files.has(s.id)) return;
        setPlaying(false);
        const a = document.createElement('a');
        a.href = 'https://www.youtube.com/watch?v=' + s.id;
        a.textContent = 'Open it on YouTube';
        $('source').replaceChildren('This video will not play here. ', a);
      },
    },
  });
};

/* ---------- Case and buttons ---------- */
function openCase() {
  if ($('case').classList.contains('open')) return;
  $('case').classList.add('open');
}
$('cover').onclick = toggle;
$('play').onclick = toggle;
$('prev').onclick = () => { openCase(); step(-1); };
$('next').onclick = () => { openCase(); step(1); };
if ('mediaSession' in navigator) {
  const m = navigator.mediaSession;
  m.setActionHandler('play', () => { if (!playing) toggle(); });
  m.setActionHandler('pause', () => { if (playing) toggle(); });
  m.setActionHandler('previoustrack', () => step(-1));
  m.setActionHandler('nexttrack', () => step(1));
}

/* ---------- Adding files ---------- */
function matchSong(name) {
  // Whole words first; run-together names like "bonabona.mp3" also count for longer titles.
  const n = ` ${name.replace(/\.[^.]+$/, '').normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim()} `;
  const joined = n.replaceAll(' ', '');
  const words = SONGS.flatMap(s => s.match.map(w => [w, s])).sort((a, b) => b[0].length - a[0].length);
  const hit = words.find(([w]) => n.includes(` ${w} `)) ||
    words.find(([w]) => w.replaceAll(' ', '').length > 3 && joined.includes(w.replaceAll(' ', '')));
  return hit && hit[1];
}
async function save(song, file) {
  await store('readwrite', s => s.put(file, song.id));
  files.set(song.id, file);
}
function refreshCurrent(hadFile) {
  // A newly added file takes over from YouTube, and keeps playing if music was on.
  if (!hadFile && files.has(SONGS[current].id)) select(current, playing);
  else render();
}
$('picker').onchange = async e => {
  const picked = [...e.target.files], had = files.has(SONGS[current].id);
  e.target.value = '';
  $('unmatched').replaceChildren();
  let saved = 0;
  try {
    for (const f of picked) {
      const song = matchSong(f.name);
      if (song) { await save(song, f); saved++; } else askSong(f);
    }
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist();
    $('fileStatus').textContent = `${saved} added. ${files.size} of ${SONGS.length} songs now play without ads.`;
  } catch {
    $('fileStatus').textContent = 'Could not save every file. Your phone may be low on space.';
  }
  refreshCurrent(had);
};
function askSong(file) {
  const label = document.createElement('label'), sel = document.createElement('select');
  label.append(`Which song is “${file.name}”?`, sel);
  sel.append(new Option('Choose a song', ''), ...SONGS.map((s, i) => new Option(s.title, i)));
  sel.onchange = async () => {
    if (sel.value === '') return;
    const had = files.has(SONGS[current].id);
    try {
      await save(SONGS[sel.value], file);
      label.remove();
      $('fileStatus').textContent = `${files.size} of ${SONGS.length} songs now play without ads.`;
      refreshCurrent(had);
    } catch { $('fileStatus').textContent = 'Could not save that file. Your phone may be low on space.'; }
  };
  $('unmatched').append(label);
}
$('clear').onclick = async () => {
  if (!confirm('Remove your song files from this page? The originals on your phone are not touched.')) return;
  await store('readwrite', s => s.clear());
  files.clear();
  $('fileStatus').textContent = 'Your files were removed from this page.';
  select(current, false);
};

loadFiles().then(() => select(0, false));
