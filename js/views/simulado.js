// Espaço de Simulado cronometrado (180 min) no formato oficial da VF de APS I (IME).
// Permite alternar entre a VF Oficial (Clínica Veterinária) e o Simulado Inédito (Salas de Estudo).
import { h, store, drafts, toast } from '../ui.js';
import { EXAMS } from '../content/exams.js';
import { MODULE_META } from '../content/theory.js';
import { DIAGRAMS } from '../content/diagrams.js';

const DEFAULT_STATE = () => ({
  start: null,
  pausedLeftMs: null,
  answers: {},
  graded: false,
  rubric: {},
});

export function simuladoView() {
  let activeId = store.get('sim:active', 'vf_oficial');
  if (!EXAMS[activeId]) activeId = 'vf_oficial';

  const root = h('div', { class: 'module' });

  function render() {
    const exam = EXAMS[activeId];
    let st = store.get('sim:' + activeId, null) || DEFAULT_STATE();
    const save = () => store.set('sim:' + activeId, st);

    root.innerHTML = '';

    // -----------------------------------------------------------------------
    // Cabeçalho e seletor de modo
    // -----------------------------------------------------------------------
    const modeCards = Object.values(EXAMS).map((ex) => h('button', {
      type: 'button',
      class: 'mode-card' + (ex.id === activeId ? ' on' : ''),
      onclick: () => {
        activeId = ex.id;
        store.set('sim:active', activeId);
        render();
      },
    }, h('strong', {}, ex.label), h('span', {}, ex.shortDesc)));

    // -----------------------------------------------------------------------
    // Cronômetro de 180 minutos (3 horas)
    // -----------------------------------------------------------------------
    const totalMs = exam.durationMin * 60000;
    const fmt = (s) => `${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
    const clock = h('span', { class: 'clock' }, fmt(exam.durationMin * 60));
    let tick = null;

    const getLeftMs = () => {
      if (st.start) return Math.max(0, st.start + (st.pausedLeftMs ?? totalMs) - Date.now());
      return st.pausedLeftMs ?? totalMs;
    };

    const drawClock = () => {
      const left = getLeftMs();
      clock.textContent = fmt(Math.floor(left / 1000));
      if (st.start && left === 0) {
        st.start = null;
        st.pausedLeftMs = 0;
        save();
        clearInterval(tick);
        toast('Tempo encerrado (180 min)! Corrija sua prova abaixo.', 5000);
        syncClockBtns();
      }
    };

    const loop = () => {
      clearInterval(tick);
      tick = setInterval(() => {
        if (!document.contains(clock)) { clearInterval(tick); return; }
        drawClock();
      }, 500);
    };

    const startPauseBtn = h('button', {
      class: 'btn primary small',
      type: 'button',
      onclick: () => {
        if (st.start) {
          st.pausedLeftMs = getLeftMs();
          st.start = null;
          clearInterval(tick);
        } else {
          if ((st.pausedLeftMs ?? totalMs) <= 0) st.pausedLeftMs = totalMs;
          st.start = Date.now();
          loop();
        }
        save();
        drawClock();
        syncClockBtns();
      },
    }, 'Iniciar (3 h)');

    const resetClockBtn = h('button', {
      class: 'btn small ghost',
      type: 'button',
      onclick: () => {
        clearInterval(tick);
        st.start = null;
        st.pausedLeftMs = null;
        save();
        drawClock();
        syncClockBtns();
      },
    }, 'Zerar');

    function syncClockBtns() {
      if (st.start) startPauseBtn.textContent = 'Pausar';
      else if (st.pausedLeftMs !== null && st.pausedLeftMs < totalMs) startPauseBtn.textContent = 'Continuar';
      else startPauseBtn.textContent = 'Iniciar (3 h)';
    }

    if (st.start) loop();
    drawClock();
    syncClockBtns();

    // -----------------------------------------------------------------------
    // Resumo dinâmico de pontuação
    // -----------------------------------------------------------------------
    const scoreTotalEl = h('span', { class: 'simscore' });
    const scoreBreakEl = h('div', { class: 'score-break' });

    function updateScoreSummary() {
      const answeredCount = Object.keys(st.answers || {}).length;
      const objScore = st.graded
        ? exam.objectives.reduce((s, q) => s + (st.answers?.[q.num] === q.answer ? q.pts : 0), 0)
        : 0;
      const modScores = exam.modeling.map((m) => {
        const checked = st.rubric?.[m.id] || {};
        return m.rubric.reduce((s, r) => s + (checked[r.id] ? r.pts : 0), 0);
      });
      const modTotal = modScores.reduce((a, b) => a + b, 0);
      const total = objScore + modTotal;

      scoreTotalEl.textContent = st.graded
        ? `Nota estimada: ${total.toFixed(2).replace('.', ',')} / 10,0`
        : `Parte I: ${answeredCount}/8 marcadas · Autoavaliação Parte II: ${modTotal.toFixed(2).replace('.', ',')} / 6,0`;

      scoreBreakEl.innerHTML = '';
      scoreBreakEl.append(
        h('span', {}, `Objetivas (Q1–Q8): `, h('b', {}, st.graded ? `${objScore.toFixed(2).replace('.', ',')} / 4,00` : `${answeredCount}/8 respondidas`)),
        h('span', {}, `Q9 (Casos de Uso): `, h('b', {}, `${modScores[0].toFixed(2).replace('.', ',')} / 3,00`)),
        h('span', {}, `Q10 (Classes): `, h('b', {}, `${modScores[1].toFixed(2).replace('.', ',')} / 3,00`)),
      );
    }

    // -----------------------------------------------------------------------
    // PARTE I — 8 Questões Objetivas
    // -----------------------------------------------------------------------
    const objCards = exam.objectives.map((q) => {
      const picked = st.answers?.[q.num] || null;
      const isRight = st.graded && picked === q.answer;
      const card = h('section', {
        class: 'simq' + (st.graded ? (isRight ? ' graded-ok' : ' graded-bad') : ''),
      });

      const statusBadge = st.graded
        ? h('span', { class: 'badge ' + (isRight ? 'ok' : 'bad') },
            isRight ? 'Acertou (+0,5)' : picked ? `Errou (marcou ${picked}, gabarito ${q.answer})` : `Em branco (gabarito ${q.answer})`)
        : picked
          ? h('span', { class: 'tag blue' }, `Marcada: ${picked})`)
          : h('span', { class: 'yr' }, 'Pendente');

      const optList = h('div', { class: 'mc-list' }, q.options.map((o) => {
        let cls = 'mc-opt';
        if (st.graded) {
          if (o.key === q.answer) cls += ' correct';
          else if (picked === o.key) cls += ' wrong';
        } else if (picked === o.key) {
          cls += ' picked';
        }
        return h('button', {
          type: 'button',
          class: cls,
          disabled: st.graded,
          onclick: () => {
            if (st.graded) return;
            st.answers = { ...(st.answers || {}), [q.num]: o.key };
            save();
            render();
          },
        }, h('span', { class: 'mc-key' }, o.key + ')'), h('span', {}, o.text));
      }));

      const sol = st.graded
        ? h('div', { class: 'ex-sol' },
            h('h4', {}, `Comentário · Gabarito: alternativa (${q.answer})`),
            h('div', { class: 'sol-step' },
              h('div', { class: 'sol-step-title' }, 'Por que esta é a alternativa INCORRETA'),
              h('div', {}, q.whyCorrect)),
            h('div', { class: 'sol-step wrong-note' },
              h('div', { class: 'sol-step-title' }, 'Por que as outras três estão corretas'),
              h('ul', { style: { margin: '4px 0 0', paddingLeft: '18px' } }, q.others.map((txt) => h('li', {}, txt)))),
            h('p', { class: 'small', style: { marginTop: '8px' } },
              h('a', { href: `#/${q.mod}/resumo` }, `Revisar este assunto no Cap. ${MODULE_META[q.mod].n} — ${MODULE_META[q.mod].title} →`)))
        : null;

      card.append(
        h('div', { class: 'simq-head' },
          h('h3', {}, `Questão ${q.num} `, h('span', { class: 'val' }, `(0,5 ponto)`)),
          statusBadge),
        optList,
      );
      if (sol) card.append(sol);
      return card;
    });

    const gradeBtn = h('button', {
      class: 'btn primary',
      type: 'button',
      onclick: () => {
        const answered = Object.keys(st.answers || {}).length;
        if (answered < 8 && !confirm(`Você respondeu ${answered} de 8 questões objetivas. Deseja corrigir a Parte I agora mesmo assim?`)) return;
        st.graded = true;
        save();
        render();
        toast('Parte I corrigida! Confira os comentários em cada questão.');
      },
    }, st.graded ? 'Parte I já corrigida ✓' : 'Corrigir Parte I (8 objetivas)');
    if (st.graded) gradeBtn.disabled = true;

    const resetExamBtn = h('button', {
      class: 'btn',
      type: 'button',
      onclick: () => {
        if (!confirm('Limpar todas as respostas, rubricas e reiniciar o cronômetro deste simulado?')) return;
        clearInterval(tick);
        st = DEFAULT_STATE();
        save();
        render();
        toast('Simulado reiniciado.');
      },
    }, 'Limpar e refazer simulado');

    // -----------------------------------------------------------------------
    // PARTE II — Minimundo + Q9 e Q10 (Modelagem com Rubrica + SVG de Referência)
    // -----------------------------------------------------------------------
    const miniBox = h('section', { class: 'minimundo-box' },
      h('h3', {}, exam.minimundo.title),
      h('p', {}, exam.minimundo.intro),
      h('ul', { style: { paddingLeft: '20px', margin: '8px 0 0' } }, exam.minimundo.items.map((it) => h('li', {}, it))));

    const modCards = exam.modeling.map((m) => {
      const checkedMap = st.rubric?.[m.id] || {};
      const ptsDone = m.rubric.reduce((s, r) => s + (checkedMap[r.id] ? r.pts : 0), 0);

      const ta = h('textarea', {
        class: 'input',
        rows: 4,
        placeholder: 'Use este rascunho para listar atores/casos de uso ou classes/atributos/multiplicidades enquanto desenha no papel (salvo automaticamente)…',
        oninput: () => drafts.set(m.id, ta.value),
      });
      ta.value = drafts.get(m.id);

      const rubricScoreBadge = h('span', { class: 'badge ' + (ptsDone >= 2.4 ? 'ok' : ptsDone > 0 ? 'warn' : '') },
        `Autoavaliação: ${ptsDone.toFixed(2).replace('.', ',')} / 3,00`);

      const rubricList = h('ul', { class: 'rubric-list' }, m.rubric.map((r) => {
        const cb = h('input', {
          type: 'checkbox',
          checked: Boolean(checkedMap[r.id]),
          onchange: () => {
            st.rubric = st.rubric || {};
            st.rubric[m.id] = { ...(st.rubric[m.id] || {}), [r.id]: cb.checked };
            save();
            const now = m.rubric.reduce((s, item) => s + (st.rubric[m.id][item.id] ? item.pts : 0), 0);
            rubricScoreBadge.textContent = `Autoavaliação: ${now.toFixed(2).replace('.', ',')} / 3,00`;
            rubricScoreBadge.className = 'badge ' + (now >= 2.4 ? 'ok' : now > 0 ? 'warn' : '');
            updateScoreSummary();
          },
        });
        return h('li', {},
          h('label', { class: 'rubric-item' },
            cb,
            h('span', {}, r.label),
            h('span', { class: 'rubric-pts' }, `+${r.pts.toFixed(2).replace('.', ',')} pt`)));
      }));

      const solBox = h('div', { class: 'ex-sol', hidden: true },
        h('h4', {}, 'Diagrama de Referência + Análise Comentada'),
        DIAGRAMS[m.diagram] ? h('div', { html: DIAGRAMS[m.diagram]() }) : null,
        h('div', { html: m.commentary }),
        h('h4', { style: { marginTop: '16px' } }, 'Rubrica de Autoavaliação (marque o que você contemplou no papel)'),
        rubricList);

      const toggleSolBtn = h('button', {
        class: 'btn primary small',
        type: 'button',
        onclick: () => {
          solBox.hidden = !solBox.hidden;
          toggleSolBtn.textContent = solBox.hidden
            ? 'Ver gabarito comentado + diagrama SVG'
            : 'Ocultar gabarito e rubrica';
        },
      }, 'Ver gabarito comentado + diagrama SVG');

      return h('section', { class: 'simq' },
        h('div', { class: 'simq-head' },
          h('h3', {}, `Questão ${m.num} — ${m.title} `, h('span', { class: 'val' }, `(3,0 pontos)`)),
          rubricScoreBadge),
        h('p', { html: m.statement }),
        h('div', { class: 'callout' }, h('b', {}, 'Dica de prova: '), m.tip),
        h('label', { class: 'field-lbl', style: { display: 'block', marginTop: '12px', marginBottom: '4px' } }, 'Seu planejamento / rascunho antes de desenhar no papel'),
        ta,
        h('div', { class: 'btnrow' },
          toggleSolBtn,
          h('a', { href: `#/${m.mod}/resumo`, class: 'btn small ghost' }, `Revisar Cap. ${MODULE_META[m.mod].n}`),
          h('a', { href: '#/pratica/resumo', class: 'btn small ghost' }, 'Roteiro de Modelagem')),
        solBox);
    });

    updateScoreSummary();

    // -----------------------------------------------------------------------
    // Montagem da página
    // -----------------------------------------------------------------------
    root.append(
      h('header', { class: 'mod-head' },
        h('span', { class: 'mod-n' }, '⏱'),
        h('h1', {}, 'Simulado VF'),
        h('span', { class: 'mod-sub' }, 'Ambiente cronometrado de 180 minutos no formato da prova do IME (8 objetivas + 2 diagramas).')),
      h('div', { class: 'mode-bar' }, modeCards),
      h('div', { class: 'sheet-head' },
        h('div', {}, h('div', { class: 'sh-k' }, 'DISCIPLINA'), h('div', {}, exam.discipline)),
        h('div', {}, h('div', { class: 'sh-k' }, 'TIPO DE PROVA'), h('div', {}, exam.type)),
        h('div', {}, h('div', { class: 'sh-k' }, 'DURAÇÃO'), h('div', {}, `${exam.durationMin} minutos`)),
        h('div', {}, h('div', { class: 'sh-k' }, 'CONSULTA'), h('div', {}, '☒ proibida')),
        h('div', { class: 'sh-clock' }, clock, startPauseBtn, resetClockBtn)),

      h('div', { class: 'sim-part-head' },
        h('h2', {}, 'Parte I — Questões Objetivas (Q1 a Q8)'),
        h('span', { class: 'muted' }, '0,5 ponto cada · Total 4,0 pontos')),
      h('p', { style: { fontWeight: '600', marginTop: '8px' } }, exam.objectiveHeader),
      ...objCards,
      h('div', { class: 'btnrow' }, gradeBtn, resetExamBtn),

      h('div', { class: 'sim-part-head' },
        h('h2', {}, 'Parte II — Modelagem UML (Q9 e Q10)'),
        h('span', { class: 'muted' }, '3,0 pontos cada · Total 6,0 pontos · Desenhe no papel e compare com a rubrica')),
      miniBox,
      ...modCards,

      h('section', { class: 'score-summary' },
        scoreTotalEl,
        scoreBreakEl,
        h('span', { class: 'grow' }),
        resetExamBtn.cloneNode(true)));

    // Bind cloned bottom reset button
    const bottomReset = root.querySelector('.score-summary .btn');
    bottomReset?.addEventListener('click', () => resetExamBtn.click());
  }

  render();
  return root;
}
