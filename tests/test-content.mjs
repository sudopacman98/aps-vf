// Validação automatizada de integridade do conteúdo (5 capítulos de resumo, 9 SVGs e 2 simulados de 10 pontos).
import assert from 'node:assert/strict';
import { THEORY, MODULE_META, MODULE_ORDER } from '../js/content/theory.js';
import { DIAGRAMS } from '../js/content/diagrams.js';
import { EXAMS } from '../js/content/exams.js';

const hasPlaceholder = (s) => /\b(TODO|FIXME)\b/.test(s) || /\b(em breve|placeholder|lorem ipsum)\b/i.test(s);

// 1. Capítulos de resumo
assert.equal(MODULE_ORDER.length, 5, 'Esperava 5 capítulos de resumo');
for (const k of MODULE_ORDER) {
  const meta = MODULE_META[k];
  const html = THEORY[k];
  assert.ok(meta && meta.title && meta.slides, `Metadados inválidos no capítulo ${k}`);
  assert.ok(html && html.length > 2500, `Resumo do capítulo ${k} ausente ou curto demais (${html?.length})`);
  assert.equal(hasPlaceholder(html), false, `Placeholder encontrado no resumo de ${k}`);
  for (const sec of meta.sections) {
    assert.ok(html.includes(`id="${sec.id}"`), `Âncora #${sec.id} ausente no capítulo ${k}`);
  }
}

// 2. Diagramas SVG
const diagKeys = Object.keys(DIAGRAMS);
assert.equal(diagKeys.length, 9, `Esperava 9 diagramas SVG, encontrei ${diagKeys.length}`);
for (const dk of diagKeys) {
  const svg = DIAGRAMS[dk]();
  assert.ok(svg.includes('<svg') && svg.includes('</svg>'), `Diagrama ${dk} inválido`);
}

// 3. Integridade dos 2 simulados (soma exata = 10,0 pontos)
for (const [examId, ex] of Object.entries(EXAMS)) {
  assert.equal(ex.durationMin, 180, `Duração inesperada em ${examId}`);
  assert.equal(ex.objectives.length, 8, `Esperava 8 objetivas em ${examId}`);
  assert.equal(ex.modeling.length, 2, `Esperava 2 questões de modelagem em ${examId}`);

  let totalPts = 0;
  for (const q of ex.objectives) {
    assert.equal(q.options.length, 4, `Q${q.num} de ${examId} não tem 4 alternativas`);
    assert.ok(q.options.some((o) => o.key === q.answer), `Gabarito inválido em Q${q.num} de ${examId}`);
    assert.ok(MODULE_META[q.mod], `Módulo inválido em Q${q.num} de ${examId}`);
    assert.ok(q.whyCorrect && q.whyCorrect.length > 30, `Comentário curto em Q${q.num} de ${examId}`);
    assert.equal(hasPlaceholder(q.whyCorrect), false);
    totalPts += q.pts;
  }

  for (const m of ex.modeling) {
    assert.ok(typeof DIAGRAMS[m.diagram] === 'function', `Diagrama ${m.diagram} ausente em Q${m.num} de ${examId}`);
    const rubricSum = m.rubric.reduce((s, r) => s + r.pts, 0);
    assert.ok(Math.abs(rubricSum - m.pts) < 1e-6, `Soma da rubrica (${rubricSum}) difere de ${m.pts} em Q${m.num} de ${examId}`);
    totalPts += m.pts;
  }

  assert.ok(Math.abs(totalPts - 10.0) < 1e-6, `Total de pontos em ${examId} é ${totalPts}, esperava 10.0`);
}

// 4. Conferência do gabarito oficial (VF/gabarito objetiva.txt)
const expectedOfficial = { 1: 'a', 2: 'd', 3: 'c', 4: 'd', 5: 'd', 6: 'c', 7: 'd', 8: 'a' };
for (const q of EXAMS.vf_oficial.objectives) {
  assert.equal(q.answer, expectedOfficial[q.num], `Gabarito divergente na Q${q.num} da VF Oficial`);
}

console.log('✓ 5 capítulos de resumo validados com todas as âncoras e sem placeholders.');
console.log('✓ 9 diagramas UML vetoriais (SVG) validados.');
console.log('✓ 2 simulados completos (VF Oficial + Inédito) validados com 10,0 pontos exatos e gabarito oficial conferido.');
