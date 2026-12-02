// APS I VF — Ponto de entrada, roteador hash, sidebar de progresso e busca rápida Ctrl+K.
import { h, store, readProgress, toast } from './ui.js';
import { initDock } from './dock.js';
import { THEORY, MODULE_META, MODULE_ORDER } from './content/theory.js';
import { homeView } from './views/home.js';
import { simuladoView } from './views/simulado.js';

const app = document.getElementById('app');

function sidebar() {
  const nav = document.getElementById('chapters');
  nav.innerHTML = '';
  nav.append(h('a', { href: '#/', class: 'ch home', 'data-ch': 'home' },
    h('span', { class: 'ch-n' }, '§'),
    h('span', { class: 'ch-t' }, 'Início', h('small', {}, 'mapa da VF · Aulas 03–06'))));

  MODULE_ORDER.forEach((k) => {
    const m = MODULE_META[k];
    const done = readProgress.isDone(k);
    nav.append(h('a', { href: `#/${k}/resumo`, class: 'ch' + (done ? ' done' : ''), 'data-ch': k },
      h('span', { class: 'ch-n' }, m.n),
      h('span', { class: 'ch-t' }, m.title, h('small', {}, `${m.slides}${done ? ' · ✓' : ''}`)),
      h('span', { class: 'ch-p', title: done ? 'Revisado' : 'A revisar' }, h('i', { style: { width: done ? '100%' : '0%' } }))));
  });

  nav.append(
    h('a', { href: '#/simulado', class: 'ch sim', 'data-ch': 'simulado' },
      h('span', { class: 'ch-n' }, '⏱'),
      h('span', { class: 'ch-t' }, 'Simulado VF', h('small', {}, '180 min · Oficial + Inédito'))));
  markNav();
}

function markNav() {
  const cur = location.hash.split('/')[1] || 'home';
  document.querySelectorAll('#chapters .ch').forEach((a) => a.classList.toggle('on', a.dataset.ch === (cur || 'home')));
}
document.addEventListener('progress', sidebar);

function chapterPage(key) {
  const m = MODULE_META[key];
  const idx = MODULE_ORDER.indexOf(key);
  const prevKey = idx > 0 ? MODULE_ORDER[idx - 1] : null;
  const nextKey = idx < MODULE_ORDER.length - 1 ? MODULE_ORDER[idx + 1] : null;

  const doneBtn = h('button', {
    type: 'button',
    class: 'btn small ' + (readProgress.isDone(key) ? 'ok-btn' : ''),
    onclick: () => {
      const now = readProgress.toggle(key);
      doneBtn.className = 'btn small ' + (now ? 'ok-btn' : '');
      doneBtn.textContent = now ? 'Capítulo revisado ✓' : 'Marcar capítulo como revisado';
      toast(now ? `Cap. ${m.n} marcado como revisado ✓` : `Cap. ${m.n} desmarcado.`);
    },
  }, readProgress.isDone(key) ? 'Capítulo revisado ✓' : 'Marcar capítulo como revisado');

  return h('div', { class: 'module' },
    h('header', { class: 'mod-head' },
      h('span', { class: 'mod-n' }, m.n),
      h('h1', {}, m.title),
      h('span', { class: 'mod-sub' }, `${m.slides} · ${m.sub}`)),
    h('div', { class: 'mod-bar' },
      ...m.vfTags.map((t) => h('span', { class: 'tag' }, t)),
      h('span', { class: 'grow' }),
      doneBtn,
      h('a', { href: '#/simulado', class: 'btn small ghost' }, 'Ir para o Simulado →')),
    h('article', { class: 'prose', html: THEORY[key] }),
    h('nav', { class: 'pager' },
      prevKey ? h('a', { href: `#/${prevKey}/resumo` }, `← Cap. ${MODULE_META[prevKey].n} · ${MODULE_META[prevKey].title}`) : h('a', { href: '#/' }, '← Início'),
      nextKey ? h('a', { href: `#/${nextKey}/resumo` }, `Cap. ${MODULE_META[nextKey].n} · ${MODULE_META[nextKey].title} →`) : h('a', { href: '#/simulado' }, 'Fazer Simulado VF (180 min) →')));
}

function route() {
  const raw = location.hash.replace(/^#\/?/, '').split('?')[0];
  const [seg1] = raw.split('/').filter(Boolean).map(decodeURIComponent);
  let page;
  if (!seg1) page = homeView();
  else if (seg1 === 'simulado') page = simuladoView();
  else if (MODULE_META[seg1]) page = chapterPage(seg1);
  else page = h('p', {}, 'Página não encontrada. ', h('a', { href: '#/' }, 'Voltar ao início'));

  app.innerHTML = '';
  app.append(page);
  markNav();
  document.body.classList.toggle('nav-open', false);
  window.scrollTo(0, 0);

  const t = seg1 && MODULE_META[seg1] ? MODULE_META[seg1].title
    : seg1 === 'simulado' ? 'Simulado VF'
    : '';
  if (!/^\d\d:\d\d ·/.test(document.title)) document.title = (t ? t + ' · ' : '') + 'APS I VF · IME';
}
window.addEventListener('hashchange', route);

// Tema claro/escuro
document.getElementById('themebtn').addEventListener('click', () => {
  const cur = document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  const nx = cur === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = nx;
  store.set('theme', nx);
});
document.getElementById('menubtn').addEventListener('click', () => document.body.classList.toggle('nav-open'));

// Índice de busca Ctrl+K (capítulos + seções + simulado)
const getSearchItems = () => [
  ...MODULE_ORDER.map((k) => ({
    kind: `Cap. ${MODULE_META[k].n}`,
    title: MODULE_META[k].title,
    sub: MODULE_META[k].slides,
    tags: MODULE_META[k].sub + ' ' + MODULE_META[k].vfTags.join(' '),
    href: `#/${k}/resumo`,
    done: readProgress.isDone(k),
  })),
  ...MODULE_ORDER.flatMap((k) => MODULE_META[k].sections.map((s) => ({
    kind: MODULE_META[k].title,
    title: s.title,
    sub: MODULE_META[k].slides,
    href: `#/${k}/resumo`,
    anchor: s.id,
  }))),
  { kind: 'Prova', title: 'Simulado VF Oficial — Clínica Veterinária (180 min)', sub: '8 objetivas + Q9 + Q10', href: '#/simulado' },
  { kind: 'Prova', title: 'Simulado VF Inédito — Salas de Estudo (Sem Decorar)', sub: '8 objetivas inéditas + Q9 + Q10', href: '#/simulado' },
];

sidebar();
initDock({ getSearchItems });
route();
