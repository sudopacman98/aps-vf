// Ferramentas de estudo: busca rápida (Ctrl+K), timer de foco (Pomodoro) e player de música.
import { h, store, toast, norm } from './ui.js';

export const ICON = {
  search: '<svg viewBox="0 0 16 16"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5L14 14"/></svg>',
  music: '<svg viewBox="0 0 16 16"><path d="M6 12V3l7-1.5V10"/><circle cx="4.5" cy="12" r="1.8"/><circle cx="11.5" cy="10.5" r="1.8"/></svg>',
  timer: '<svg viewBox="0 0 16 16"><circle cx="8" cy="9" r="5.5"/><path d="M8 9V6M6.5 1.5h3"/></svg>',
  play: '<svg viewBox="0 0 16 16"><path d="M5 3.5v9l7-4.5z" fill="currentColor" stroke="none"/></svg>',
  pause: '<svg viewBox="0 0 16 16"><path d="M5 3.5v9M11 3.5v9" stroke-width="2.2"/></svg>',
  prev: '<svg viewBox="0 0 16 16"><path d="M4 3.5v9" stroke-width="1.6"/><path d="M12.5 3.5v9L6 8z" fill="currentColor" stroke="none"/></svg>',
  next: '<svg viewBox="0 0 16 16"><path d="M12 3.5v9" stroke-width="1.6"/><path d="M3.5 3.5v9L10 8z" fill="currentColor" stroke="none"/></svg>',
  close: '<svg viewBox="0 0 16 16"><path d="M4 4l8 8M12 4l-8 8"/></svg>',
  trash: '<svg viewBox="0 0 16 16"><path d="M3 4.5h10M6.5 4.5V3h3v1.5M4.5 4.5l.6 8.5h5.8l.6-8.5"/></svg>',
};

const pops = [];
function popover(id, anchor, title) {
  const body = h('div', { class: 'pop-body' });
  const el = h('section', { class: 'pop', id, role: 'dialog', 'aria-label': title },
    h('header', { class: 'pop-head' }, h('span', {}, title), h('button', { class: 'iconbtn ghost', type: 'button', 'aria-label': 'Fechar', html: ICON.close, onclick: () => close() })), body);
  document.body.append(el);
  const open = () => { pops.forEach((p) => p !== api && p.close()); el.classList.add('open'); anchor.setAttribute('aria-expanded', 'true'); position(); };
  const close = () => { el.classList.remove('open'); anchor.setAttribute('aria-expanded', 'false'); };
  const position = () => {
    const r = anchor.getBoundingClientRect();
    const w = el.offsetWidth || 360;
    el.style.top = r.bottom + 6 + 'px';
    el.style.left = Math.max(8, Math.min(window.innerWidth - w - 8, r.right - w)) + 'px';
  };
  anchor.addEventListener('click', () => (el.classList.contains('open') ? close() : open()));
  window.addEventListener('resize', () => el.classList.contains('open') && position());
  const api = { el, body, open, close };
  pops.push(api);
  return api;
}

document.addEventListener('keydown', (e) => { if (e.key === 'Escape') pops.forEach((p) => p.close()); });
document.addEventListener('pointerdown', (e) => {
  if (e.target.closest('.pop') || e.target.closest('[aria-expanded]')) return;
  pops.forEach((p) => p.close());
});

// =====================================================================
// MÚSICA (YouTube / Spotify)
// =====================================================================
const PRESETS = [
  { name: 'Lofi Girl — beats to relax/study (YouTube)', url: 'https://www.youtube.com/watch?v=jfKfPfyJRdk' },
  { name: 'Deep Focus (Spotify)', url: 'https://open.spotify.com/playlist/37i9dQZF1DWZeKCadgRdKQ' },
  { name: 'Lofi Beats (Spotify)', url: 'https://open.spotify.com/playlist/37i9dQZF1DWWQRwui0ExPn' },
];

export function parseMusicURL(raw) {
  const s = String(raw || '').trim();
  const many = s.split(/[\s,]+/).filter(Boolean);
  if (many.length > 1) {
    const ids = many.map((u) => parseMusicURL(u)).filter((x) => x && x.kind === 'youtube' && x.video).map((x) => x.video);
    if (ids.length === many.length) return { kind: 'youtube', video: ids[0], queue: ids };
  }
  let m = /^spotify:(playlist|album|track|artist|episode|show):([A-Za-z0-9]+)/.exec(s);
  if (m) return { kind: 'spotify', type: m[1], id: m[2] };
  try {
    const u = new URL(s);
    if (/(^|\.)spotify\.com$/.test(u.hostname)) {
      m = /\/(playlist|album|track|artist|episode|show)\/([A-Za-z0-9]+)/.exec(u.pathname);
      if (m) return { kind: 'spotify', type: m[1], id: m[2] };
    }
    if (/(^|\.)(youtube\.com|youtu\.be)$/.test(u.hostname)) {
      const list = u.searchParams.get('list');
      const channel = u.searchParams.get('channel');
      if (/\/embed\/live_stream/.test(u.pathname) && channel) return { kind: 'youtube', channel };
      let video = u.searchParams.get('v');
      if (u.hostname === 'youtu.be') video = u.pathname.slice(1);
      const live = /\/(live|embed|shorts)\/([\w-]{6,})/.exec(u.pathname);
      if (!video && live) video = live[2];
      if (list || video) return { kind: 'youtube', list, video };
    }
  } catch { /* não é URL */ }
  return null;
}

function loadScript(src) {
  return new Promise((res, rej) => {
    const s = document.createElement('script');
    s.src = src; s.async = true; s.onload = res; s.onerror = rej;
    document.head.append(s);
  });
}

let ytReady = null;
function loadYT() {
  if (window.YT && window.YT.Player) return Promise.resolve();
  if (!ytReady) {
    ytReady = new Promise((res) => {
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => { if (prev) prev(); res(); };
    });
    loadScript('https://www.youtube.com/iframe_api').catch(() => { ytReady = null; });
  }
  return ytReady;
}

function initMusic(btn, mini) {
  const pop = popover('music-pop', btn, 'Música');
  const st = store.get('music', { saved: PRESETS, last: null, volume: 60 });
  let yt = null, kind = null;

  const slot = h('div', { class: 'player-slot' }, h('div', { class: 'empty-note' }, 'Nada tocando. Cole um link ou escolha uma playlist salva.'));
  const input = h('input', { class: 'input', type: 'url', placeholder: 'Link do YouTube ou Spotify', value: st.last || '' });
  const vol = h('input', { type: 'range', min: 0, max: 100, value: st.volume ?? 60, 'aria-label': 'Volume' });
  const volRow = h('label', { class: 'vol-row', hidden: true }, 'Volume', vol);
  const list = h('ul', { class: 'saved-list' });

  const playBtn = h('button', { class: 'iconbtn', type: 'button', 'aria-label': 'Tocar/pausar', html: ICON.play, onclick: () => toggle() });
  const prevBtn = h('button', { class: 'iconbtn', type: 'button', 'aria-label': 'Anterior', html: ICON.prev, onclick: () => yt && yt.previousVideo() });
  const nextBtn = h('button', { class: 'iconbtn', type: 'button', 'aria-label': 'Próxima', html: ICON.next, onclick: () => yt && yt.nextVideo() });
  const titleEl = h('button', { class: 'mini-title', type: 'button', onclick: () => pop.open() }, '');
  mini.append(prevBtn, playBtn, nextBtn, titleEl);

  function setPlaying(p) {
    playBtn.innerHTML = p ? ICON.pause : ICON.play;
    btn.classList.toggle('live', p);
  }
  function setTitle(t) { titleEl.textContent = t || ''; titleEl.title = t || ''; }
  function toggle() {
    if (kind === 'youtube' && yt) (yt.getPlayerState?.() === 1 ? yt.pauseVideo() : yt.playVideo());
  }
  function teardown() {
    try { yt && yt.destroy(); } catch { /* */ }
    yt = null; kind = null; slot.innerHTML = ''; setPlaying(false);
  }

  async function play(url, name) {
    const p = parseMusicURL(url);
    if (!p) { toast('Link não reconhecido. Use YouTube ou Spotify.'); return; }
    teardown();
    st.last = url; store.set('music', st);
    input.value = url;
    mini.hidden = false;
    prevBtn.hidden = nextBtn.hidden = p.kind !== 'youtube';
    volRow.hidden = p.kind !== 'youtube';
    setTitle(name || 'Carregando…');
    const target = h('div');
    slot.append(target);
    if (p.kind === 'youtube') {
      kind = 'youtube';
      try { await loadYT(); } catch { slot.innerHTML = ''; slot.append(h('div', { class: 'errbox' }, 'Não foi possível carregar o player do YouTube.')); return; }
      const vars = { autoplay: 1, rel: 0, playsinline: 1, modestbranding: 1 };
      if (p.list) { vars.listType = 'playlist'; vars.list = p.list; }
      if (p.queue) { vars.playlist = p.queue.slice(1).join(','); vars.loop = 1; }
      yt = new window.YT.Player(target, {
        width: '100%', height: '190', videoId: p.channel ? 'live_stream' : (p.video || undefined),
        playerVars: p.channel ? { ...vars, channel: p.channel } : vars,
        events: {
          onReady: (e) => { e.target.setVolume(Number(vol.value)); e.target.playVideo(); },
          onStateChange: (e) => {
            setPlaying(e.data === 1);
            const d = e.target.getVideoData?.();
            if (d && d.title) setTitle(d.title);
          },
          onError: () => toast('O YouTube recusou este conteúdo.'),
        },
      });
    } else {
      kind = 'spotify';
      setTitle(name || 'Spotify');
      target.replaceWith(h('iframe', {
        src: `https://open.spotify.com/embed/${p.type}/${p.id}`,
        width: '100%', height: '352',
        allow: 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture',
        loading: 'lazy', style: { border: '0', borderRadius: '6px' },
      }));
    }
  }

  function renderSaved() {
    list.innerHTML = '';
    st.saved.forEach((s, i) => {
      list.append(h('li', {},
        h('button', { class: 'saved-play', type: 'button', onclick: () => play(s.url, s.name), title: s.url },
          h('span', { class: 'saved-kind' }, parseMusicURL(s.url)?.kind === 'spotify' ? 'Spotify' : 'YouTube'),
          h('span', {}, s.name)),
        h('button', { class: 'iconbtn ghost', type: 'button', 'aria-label': 'Remover', html: ICON.trash, onclick: () => { st.saved.splice(i, 1); store.set('music', st); renderSaved(); } })));
    });
    if (!st.saved.length) list.append(h('li', { class: 'muted small' }, 'Nenhuma playlist salva.'));
  }

  vol.oninput = () => { st.volume = Number(vol.value); store.set('music', st); yt && yt.setVolume && yt.setVolume(st.volume); };
  const go = () => play(input.value);
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });

  pop.body.append(
    h('div', { class: 'field-row' }, input, h('button', { class: 'btn primary', type: 'button', onclick: go }, 'Tocar')),
    h('p', { class: 'hint' }, 'Aceita YouTube, YouTube Music e Spotify para acompanhar sessões de estudo.'),
    slot, volRow,
    h('div', { class: 'pop-section' }, h('span', {}, 'Playlists salvas'), h('button', { class: 'btn ghost small', type: 'button', onclick: () => {
      const url = input.value.trim();
      if (!parseMusicURL(url)) return toast('Cole um link válido antes de salvar.');
      const name = prompt('Nome para esta playlist:', titleEl.textContent || 'Minha playlist');
      if (!name) return;
      st.saved.unshift({ name, url }); store.set('music', st); renderSaved();
    } }, 'Salvar link atual')),
    list,
  );
  renderSaved();
}

// =====================================================================
// TIMER DE FOCO (Pomodoro)
// =====================================================================
function beep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    [0, 0.25, 0.5].forEach((t) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.value = 880; o.connect(g); g.connect(ctx.destination);
      g.gain.setValueAtTime(0.0001, ctx.currentTime + t);
      g.gain.exponentialRampToValueAtTime(0.22, ctx.currentTime + t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + t + 0.2);
      o.start(ctx.currentTime + t); o.stop(ctx.currentTime + t + 0.22);
    });
  } catch { /* */ }
}

function initTimer(btn, label) {
  const pop = popover('timer-pop', btn, 'Timer de foco');
  const cfg = store.get('timer', { foco: 25, pausa: 5, longa: 15, ciclos: 0 });
  const MODES = { foco: 'Foco', pausa: 'Pausa curta', longa: 'Pausa longa' };
  let mode = 'foco', left = cfg.foco * 60, running = false, endAt = 0, tick = null;

  const display = h('div', { class: 'timer-display' });
  const modeBtns = {};
  const modeRow = h('div', { class: 'seg' });
  for (const k of Object.keys(MODES)) {
    modeBtns[k] = h('button', { type: 'button', onclick: () => setMode(k) }, MODES[k]);
    modeRow.append(modeBtns[k]);
  }
  const startBtn = h('button', { class: 'btn primary', type: 'button', onclick: () => (running ? pause() : start()) }, 'Iniciar');
  const resetBtn = h('button', { class: 'btn', type: 'button', onclick: () => { pause(); left = cfg[mode] * 60; draw(); } }, 'Zerar');
  const count = h('div', { class: 'hint' });

  const durInputs = Object.keys(MODES).map((k) => {
    const i = h('input', { class: 'input num', type: 'number', min: 1, max: 120, value: cfg[k] });
    i.onchange = () => {
      cfg[k] = Math.max(1, Math.min(120, Number(i.value) || cfg[k]));
      store.set('timer', cfg);
      if (mode === k && !running) { left = cfg[k] * 60; draw(); }
    };
    return h('label', { class: 'dur' }, MODES[k], i, 'min');
  });

  const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  function draw() {
    display.textContent = fmt(left);
    Object.entries(modeBtns).forEach(([k, b]) => b.classList.toggle('on', k === mode));
    startBtn.textContent = running ? 'Pausar' : (left < cfg[mode] * 60 ? 'Continuar' : 'Iniciar');
    label.textContent = running || left < cfg[mode] * 60 ? `${mode === 'foco' ? 'Foco' : 'Pausa'} ${fmt(left)}` : 'Foco';
    btn.classList.toggle('live', running);
    count.textContent = `Ciclos de foco concluídos: ${cfg.ciclos}`;
    if (running) document.title = `${fmt(left)} · APS I VF`;
  }
  function setMode(k) { pause(); mode = k; left = cfg[k] * 60; draw(); }
  function start() {
    running = true; endAt = Date.now() + left * 1000;
    clearInterval(tick);
    tick = setInterval(() => {
      left = Math.max(0, Math.round((endAt - Date.now()) / 1000));
      if (left === 0) finish();
      draw();
    }, 250);
    draw();
  }
  function pause() { running = false; clearInterval(tick); draw(); }
  function finish() {
    pause(); beep();
    if (mode === 'foco') {
      cfg.ciclos++; store.set('timer', cfg);
      toast('Ciclo de foco concluído! Hora de uma pausa.', 5000);
      setMode(cfg.ciclos % 4 === 0 ? 'longa' : 'pausa');
    } else {
      toast('Pausa terminada. De volta aos estudos!', 5000);
      setMode('foco');
    }
  }

  pop.body.append(
    modeRow, display,
    h('div', { class: 'btnrow center' }, startBtn, resetBtn),
    count,
    h('details', { class: 'pop-details' }, h('summary', {}, 'Durações'), h('div', { class: 'durs' }, durInputs)),
  );
  draw();
}

// =====================================================================
// BUSCA RÁPIDA (Ctrl+K)
// =====================================================================
function initSearch(btn, getItems) {
  let sel = 0, filtered = [];
  const input = h('input', { class: 'palette-input', type: 'search', placeholder: 'Buscar conceito, relação UML, tópico ou simulado…' });
  const list = h('ul', { class: 'palette-list', role: 'listbox' });
  const overlay = h('div', { class: 'overlay', hidden: true },
    h('div', { class: 'palette', role: 'dialog', 'aria-label': 'Busca rápida' },
      input, list,
      h('div', { class: 'palette-foot' }, h('span', {}, '↑↓ navegar'), h('span', {}, 'Enter abrir'), h('span', {}, 'Esc fechar'))));
  document.body.append(overlay);

  function render() {
    const q = norm(input.value.trim());
    const terms = q ? q.split(/\s+/) : [];
    const items = getItems();
    filtered = terms.length
      ? items.filter((it) => {
          const hay = norm(`${it.kind} ${it.title} ${it.sub || ''} ${it.tags || ''}`);
          return terms.every((t) => hay.includes(t));
        })
      : items.slice(0, 18);
    if (sel >= filtered.length) sel = 0;
    list.innerHTML = '';
    if (!filtered.length) {
      list.append(h('li', { class: 'muted' }, 'Nenhum resultado encontrado.'));
      return;
    }
    filtered.slice(0, 28).forEach((it, i) => {
      const li = h('li', { class: i === sel ? 'on' : '', onclick: () => go(it) },
        h('span', { class: 'pk' }, it.kind),
        h('span', { class: 'pt' }, it.title, it.sub ? h('span', { class: 'muted small' }, ' · ' + it.sub) : null),
        it.done ? h('span', { class: 'pdone' }, '✓') : null);
      list.append(li);
    });
  }
  function go(it) {
    close();
    if (it && it.href) {
      location.hash = it.href;
      if (it.anchor) {
        setTimeout(() => document.getElementById(it.anchor)?.scrollIntoView({ behavior: 'smooth' }), 60);
      }
    }
  }
  function open() {
    pops.forEach((p) => p.close());
    overlay.hidden = false;
    input.value = '';
    sel = 0;
    render();
    input.focus();
  }
  function close() { overlay.hidden = true; }

  btn.addEventListener('click', open);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
  input.addEventListener('input', () => { sel = 0; render(); });
  input.addEventListener('keydown', (e) => {
    const max = Math.min(filtered.length, 28);
    if (e.key === 'Escape') { close(); return; }
    if (e.key === 'ArrowDown') { e.preventDefault(); sel = (sel + 1) % Math.max(1, max); render(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); sel = (sel - 1 + Math.max(1, max)) % Math.max(1, max); render(); }
    else if (e.key === 'Enter' && filtered[sel]) { e.preventDefault(); go(filtered[sel]); }
  });
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); overlay.hidden ? open() : close(); }
  });
}

export function initDock({ getSearchItems }) {
  initMusic(document.getElementById('musicbtn'), document.getElementById('miniplayer'));
  initTimer(document.getElementById('timerbtn'), document.getElementById('timerlabel'));
  initSearch(document.getElementById('searchbtn'), getSearchItems);
}
