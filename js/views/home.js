// Página inicial: mapa dos 5 capítulos de resumo (Aulas 03a–06) e acesso ao Simulado VF.
import { h, readProgress, store } from '../ui.js';
import { MODULE_META, MODULE_ORDER } from '../content/theory.js';
import { EXAMS } from '../content/exams.js';

function getExamSummary(examId) {
  const saved = store.get('sim:' + examId, null);
  if (!saved) return null;
  const ex = EXAMS[examId];
  const objScore = saved.graded
    ? ex.objectives.reduce((s, q) => s + (saved.answers?.[q.num] === q.answer ? q.pts : 0), 0)
    : null;
  const modScore = ex.modeling.reduce((s, m) => {
    const checked = saved.rubric?.[m.id] || {};
    return s + m.rubric.reduce((acc, r) => acc + (checked[r.id] ? r.pts : 0), 0);
  }, 0);
  return { graded: Boolean(saved.graded), objScore, modScore, total: (objScore ?? 0) + modScore };
}

export function homeView() {
  const doneChapters = MODULE_ORDER.filter((k) => readProgress.isDone(k)).length;
  const pct = Math.round((100 * doneChapters) / MODULE_ORDER.length);
  const simOf = getExamSummary('vf_oficial');
  const simIn = getExamSummary('vf_inedito');
  const bestTotal = Math.max(
    simOf?.graded ? simOf.total : -1,
    simIn?.graded ? simIn.total : -1,
  );

  const rows = MODULE_ORDER.map((k) => {
    const m = MODULE_META[k];
    const done = readProgress.isDone(k);
    return h('a', { href: `#/${k}/resumo`, class: 'examrow' },
      h('span', { class: 'ex-n' }, m.n),
      h('span', { class: 'ex-body' },
        h('span', { class: 'ex-title' }, `${m.title} `, h('span', { class: 'tag' }, m.slides)),
        h('span', { class: 'ex-what' }, m.sub),
        h('span', { class: 'ex-seen' }, m.vfTags.map((t) => h('span', { class: 'yr' }, t)))),
      h('span', { class: 'ex-prog' + (done ? ' done' : '') },
        h('span', { class: 'num' }, done ? 'Revisado ✓' : 'A revisar'),
        h('span', { class: 'bar' }, h('i', { style: { width: done ? '100%' : '0%' } }))));
  });

  return h('div', { class: 'home' },
    h('section', { class: 'hero' },
      h('p', { class: 'kicker' }, 'IME · Eng. de Computação · Análise e Projeto de Sistemas I · VF'),
      h('h1', {}, 'Entenda a UML.', h('br'), h('em', {}, 'Sem decorar a prova.')),
      h('p', { class: 'lede' }, 'Resumos objetivos e visuais estritamente baseados nos slides das Aulas 03a a 06 (Prof. Clayton Escouper das Chagas), desenhados para você dominar os conceitos e resolver tanto a VF clássica quanto qualquer variação no simulado cronometrado.'),
      h('div', { class: 'hero-cta' },
        h('a', { href: '#/uml/resumo', class: 'btn primary' }, 'Começar pelos Resumos (Cap. I)'),
        h('a', { href: '#/simulado', class: 'btn' }, 'Abrir Simulado VF (180 min)'),
        h('a', { href: '#/pratica/resumo', class: 'btn ghost' }, 'Roteiro de Modelagem Q9 & Q10 →')),
      h('div', { class: 'stats-strip' },
        h('div', { class: 'stat-card' }, h('div', { class: 'stat-n' }, `${pct}%`), h('div', { class: 'stat-l' }, `${doneChapters} de ${MODULE_ORDER.length} capítulos revisados`)),
        h('div', { class: 'stat-card' }, h('div', { class: 'stat-n' }, '5'), h('div', { class: 'stat-l' }, 'Resumos focados nas Aulas 03a–06')),
        h('div', { class: 'stat-card' }, h('div', { class: 'stat-n' }, '2'), h('div', { class: 'stat-l' }, 'Simulados completos (Oficial + Inédito)')),
        h('div', { class: 'stat-card' }, h('div', { class: 'stat-n' }, bestTotal >= 0 ? bestTotal.toFixed(1).replace('.', ',') : '—'), h('div', { class: 'stat-l' }, 'Melhor nota registrada (/ 10,0)')))),

    h('section', { class: 'exam' },
      h('h2', { class: 'sec-title' }, 'Trilha de resumos, focada na VF'),
      h('p', { class: 'muted' }, 'Cada capítulo condensa apenas o que importa dos slides com tabelas comparativas, diagramas UML vetoriais e pegadinhas explicadas pelo raciocínio.'),
      h('div', { class: 'examrows' }, rows)),

    h('section', { class: 'callout', style: { marginTop: '28px' } },
      h('b', {}, 'Recorte exato da VF (Aulas 03a a 06): '),
      'A prova é composta por ',
      h('b', {}, '8 questões objetivas (0,5 pt cada = 4,0 pts)'),
      ' — todas pedindo a alternativa ',
      h('b', {}, 'INCORRETA'),
      ' sobre UML, Casos de Uso, Especificação e Classes de Análise — mais ',
      h('b', {}, '2 questões práticas de modelagem (3,0 pts cada = 6,0 pts)'),
      ': um Diagrama de Casos de Uso (Q9) e um Diagrama de Classes de Análise (Q10). Os slides introdutórios (SI/PDS/Requisitos/IHC) ficam fora do núcleo cobrado na VF.'),

    h('section', { class: 'notes' },
      h('div', { class: 'note' }, h('h3', {}, 'Raciocínio, não decoreba'), h('p', {}, 'Em vez de decorar gabarito de letra, os resumos explicam o porquê de cada conceito (por que «extend» aponta para o base, por que Sequência é comportamental, como aplicar Abbott na Q10).')),
      h('div', { class: 'note' }, h('h3', {}, 'Dois modos de Simulado'), h('p', {}, 'Treine no modo ', h('b', {}, 'Inédito'), ' (outras 8 objetivas + minimundo das Salas de Estudo) para provar que entendeu a matéria, e valide no modo ', h('b', {}, 'VF Oficial'), ' com cronômetro de 3 horas.')),
      h('div', { class: 'note' }, h('h3', {}, 'Busca rápida e foco'), h('p', {}, 'Aperte ', h('kbd', {}, 'Ctrl'), '+', h('kbd', {}, 'K'), ' para saltar direto para qualquer conceito ou diagrama. Use o timer Pomodoro e o player no topo para manter o ritmo.'))));
}
