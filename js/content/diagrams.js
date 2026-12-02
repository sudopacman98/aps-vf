// Diagramas UML vetoriais (SVG) responsivos e compatíveis com tema claro e escuro.

const actor = (x, y, label, isSystem = false) => isSystem
  ? `
    <g transform="translate(${x},${y})">
      <rect x="-18" y="-14" width="36" height="24" rx="2" fill="var(--sheet-2)" stroke="var(--ink)" stroke-width="1.6"/>
      <line x1="-12" y1="14" x2="12" y2="14" stroke="var(--ink)" stroke-width="1.6"/>
      <line x1="0" y1="10" x2="0" y2="14" stroke="var(--ink)" stroke-width="1.6"/>
      <text x="0" y="-20" text-anchor="middle" font-size="9.5" font-family="var(--mono)" fill="var(--blue)">«sistema»</text>
      <text x="0" y="29" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--ink)">${label}</text>
    </g>`
  : `
    <g transform="translate(${x},${y})">
      <circle cx="0" cy="-16" r="7.5" fill="var(--sheet)" stroke="var(--ink)" stroke-width="1.6"/>
      <line x1="0" y1="-8.5" x2="0" y2="9" stroke="var(--ink)" stroke-width="1.6"/>
      <line x1="-12" y1="-2" x2="12" y2="-2" stroke="var(--ink)" stroke-width="1.6"/>
      <line x1="0" y1="9" x2="-9" y2="22" stroke="var(--ink)" stroke-width="1.6"/>
      <line x1="0" y1="9" x2="9" y2="22" stroke="var(--ink)" stroke-width="1.6"/>
      <text x="0" y="36" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--ink)">${label}</text>
    </g>`;

const uc = (cx, cy, rx, ry, lines, hi = false) => {
  const arr = Array.isArray(lines) ? lines : [lines];
  const lh = 13;
  const startY = cy - ((arr.length - 1) * lh) / 2 + 4;
  return `
    <g>
      <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${hi ? 'var(--accent-soft)' : 'var(--sheet-2)'}" stroke="${hi ? 'var(--accent)' : 'var(--ink)'}" stroke-width="1.5"/>
      ${arr.map((t, i) => `<text x="${cx}" y="${startY + i * lh}" text-anchor="middle" font-size="11.2" font-weight="${hi ? '600' : '500'}" fill="var(--ink)">${t}</text>`).join('')}
    </g>`;
};

const classBox = (x, y, w, name, attrs = null, ops = null, hi = false) => {
  const lh = 14.5;
  const headH = 24;
  const attrH = attrs ? Math.max(20, attrs.length * lh + 10) : 0;
  const opH = ops ? Math.max(20, ops.length * lh + 10) : 0;
  const totalH = headH + attrH + opH;
  let out = `<g>
    <rect x="${x}" y="${y}" width="${w}" height="${totalH}" rx="2" fill="var(--sheet)" stroke="${hi ? 'var(--accent)' : 'var(--ink)'}" stroke-width="1.5"/>
    <rect x="${x}" y="${y}" width="${w}" height="${headH}" fill="${hi ? 'var(--accent-soft)' : 'var(--sheet-2)'}" stroke="${hi ? 'var(--accent)' : 'var(--ink)'}" stroke-width="1.2"/>
    <text x="${x + w / 2}" y="${y + 16}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">${name}</text>`;
  let curY = y + headH;
  if (attrs) {
    out += `<line x1="${x}" y1="${curY}" x2="${x + w}" y2="${curY}" stroke="var(--ink)" stroke-width="1.1"/>`;
    attrs.forEach((a, i) => {
      out += `<text x="${x + 7}" y="${curY + 14 + i * lh}" font-size="10.8" font-family="var(--mono)" fill="var(--ink-2)">${a}</text>`;
    });
    curY += attrH;
  }
  if (ops) {
    out += `<line x1="${x}" y1="${curY}" x2="${x + w}" y2="${curY}" stroke="var(--ink)" stroke-width="1.1"/>`;
    ops.forEach((o, i) => {
      out += `<text x="${x + 7}" y="${curY + 14 + i * lh}" font-size="10.8" font-family="var(--mono)" fill="var(--ink)">${o}</text>`;
    });
  }
  out += `</g>`;
  return out;
};

const defsArrows = `
  <defs>
    <marker id="arrow-open" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M1,1 L9,5 L1,9" fill="none" stroke="var(--ink)" stroke-width="1.6"/>
    </marker>
    <marker id="arrow-open-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M1,1 L9,5 L1,9" fill="none" stroke="var(--accent)" stroke-width="1.8"/>
    </marker>
    <marker id="arrow-open-blue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M1,1 L9,5 L1,9" fill="none" stroke="var(--blue)" stroke-width="1.8"/>
    </marker>
    <marker id="tri-hollow" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="9" markerHeight="9" orient="auto-start-reverse">
      <polygon points="1,1 11,6 1,11" fill="var(--sheet)" stroke="var(--ink)" stroke-width="1.5"/>
    </marker>
    <marker id="dia-hollow" viewBox="0 0 16 10" refX="1" refY="5" markerWidth="12" markerHeight="8" orient="auto">
      <polygon points="1,5 8,1 15,5 8,9" fill="var(--sheet)" stroke="var(--ink)" stroke-width="1.4"/>
    </marker>
    <marker id="dia-filled" viewBox="0 0 16 10" refX="1" refY="5" markerWidth="12" markerHeight="8" orient="auto">
      <polygon points="1,5 8,1 15,5 8,9" fill="var(--ink)" stroke="var(--ink)" stroke-width="1.4"/>
    </marker>
  </defs>`;

export const DIAGRAMS = {
  // -------------------------------------------------------------------------
  // 1. Taxonomia dos Diagramas UML (Estruturais x Comportamentais)
  // -------------------------------------------------------------------------
  umlTaxonomy() {
    return `
<figure class="diag-box">
  <svg viewBox="0 0 780 278" width="780" height="278" role="img" aria-label="Divisão dos diagramas UML em Estruturais e Comportamentais">
    <rect x="295" y="10" width="190" height="34" rx="3" fill="var(--ink)"/>
    <text x="390" y="31" text-anchor="middle" font-size="13.5" font-weight="600" fill="var(--paper)">Diagramas da UML</text>

    <path d="M390,44 L390,62 L190,62 L190,78 M390,62 L590,62 L590,78" fill="none" stroke="var(--ink)" stroke-width="1.5"/>

    <!-- Estruturais -->
    <rect x="24" y="78" width="332" height="186" rx="4" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="1.5"/>
    <text x="190" y="102" text-anchor="middle" font-size="14" font-weight="700" fill="var(--blue)">Diagramas Estruturais</text>
    <text x="190" y="119" text-anchor="middle" font-size="11.5" fill="var(--ink-2)">Visão estática — “fotografia” do sistema</text>
    <g font-size="12" fill="var(--ink)">
      <rect x="42" y="132" width="142" height="28" rx="2" fill="var(--sheet)" stroke="var(--blue)" stroke-width="1.1"/>
      <text x="113" y="150" text-anchor="middle" font-weight="600">Classes ★</text>
      <rect x="196" y="132" width="142" height="28" rx="2" fill="var(--sheet)" stroke="var(--rule-2)"/>
      <text x="267" y="150" text-anchor="middle">Objetos</text>
      <rect x="42" y="168" width="142" height="28" rx="2" fill="var(--sheet)" stroke="var(--rule-2)"/>
      <text x="113" y="186" text-anchor="middle">Componentes</text>
      <rect x="196" y="168" width="142" height="28" rx="2" fill="var(--sheet)" stroke="var(--rule-2)"/>
      <text x="267" y="186" text-anchor="middle">Implantação</text>
      <rect x="42" y="204" width="296" height="28" rx="2" fill="var(--sheet)" stroke="var(--rule-2)"/>
      <text x="190" y="222" text-anchor="middle" font-size="11.2" fill="var(--ink-2)">UML 2.x também inclui: Pacotes · Estrutura Composta · Perfil</text>
    </g>

    <!-- Comportamentais -->
    <rect x="424" y="78" width="332" height="186" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.5"/>
    <text x="590" y="102" text-anchor="middle" font-size="14" font-weight="700" fill="var(--accent-ink)">Diagramas Comportamentais</text>
    <text x="590" y="119" text-anchor="middle" font-size="11.5" fill="var(--ink-2)">Visão dinâmica — interações e estados no tempo</text>
    <g font-size="12" fill="var(--ink)">
      <rect x="442" y="132" width="142" height="28" rx="2" fill="var(--sheet)" stroke="var(--accent)" stroke-width="1.1"/>
      <text x="513" y="150" text-anchor="middle" font-weight="600">Casos de Uso ★</text>
      <rect x="596" y="132" width="142" height="28" rx="2" fill="var(--sheet)" stroke="var(--rule-2)"/>
      <text x="667" y="150" text-anchor="middle">Atividades</text>
      <rect x="442" y="168" width="296" height="28" rx="2" fill="var(--sheet)" stroke="var(--rule-2)"/>
      <text x="590" y="186" text-anchor="middle">Máquina / Transição de Estados</text>
      <rect x="442" y="204" width="296" height="46" rx="2" fill="var(--sheet)" stroke="var(--accent)" stroke-width="1.6"/>
      <text x="590" y="222" text-anchor="middle" font-weight="700" fill="var(--accent-ink)">Diagramas de Interação (Comportamental!)</text>
      <text x="590" y="239" text-anchor="middle" font-size="11.2" fill="var(--ink)">Sequência · Colaboração/Comunicação · Tempo · Visão Geral</text>
    </g>
  </svg>
  <figcaption class="diag-cap">Os dois grandes grupos da UML: Estruturais (estático) × Comportamentais (dinâmico). Atenção: Sequência é comportamental (interação).</figcaption>
</figure>`;
  },

  // -------------------------------------------------------------------------
  // 2. Relacionamentos em Casos de Uso (Sentido das Setas!)
  // -------------------------------------------------------------------------
  useCaseRelations() {
    return `
<figure class="diag-box">
  <svg viewBox="0 0 780 315" width="780" height="315" role="img" aria-label="Comparação visual dos relacionamentos em Diagrama de Casos de Uso">
    ${defsArrows}

    <!-- 1. Inclusão -->
    <rect x="10" y="10" width="370" height="140" rx="4" fill="var(--sheet-2)" stroke="var(--rule-2)"/>
    <text x="24" y="32" font-size="13" font-weight="700" fill="var(--blue)">1. Inclusão — «include» (obrigatória)</text>
    ${uc(96, 84, 68, 24, ['Realizar', 'Saque'])}
    ${uc(296, 84, 68, 24, ['Validar', 'Cliente'], false)}
    <line x1="164" y1="84" x2="226" y2="84" stroke="var(--blue)" stroke-width="1.8" stroke-dasharray="5,4" marker-end="url(#arrow-open-blue)"/>
    <text x="195" y="74" text-anchor="middle" font-size="10.5" font-family="var(--mono)" font-weight="600" fill="var(--blue)">«include»</text>
    <text x="24" y="128" font-size="11.2" fill="var(--ink-2)">Seta: <tspan font-weight="700" fill="var(--ink)">Base → Incluído</tspan>. Base NÃO é completo sem o incluído.</text>
    <text x="24" y="142" font-size="10.8" fill="var(--muted)">Sempre executado; usado para reutilizar comportamento comum.</text>

    <!-- 2. Extensão -->
    <rect x="400" y="10" width="370" height="140" rx="4" fill="var(--sheet-2)" stroke="var(--accent)" stroke-width="1.5"/>
    <text x="414" y="32" font-size="13" font-weight="700" fill="var(--accent-ink)">2. Extensão — «extend» (opcional / condicional)</text>
    ${uc(486, 84, 68, 24, ['Realizar', 'Saque'], true)}
    ${uc(686, 84, 68, 24, ['Autorizar', 'Saque > 5k'])}
    <line x1="618" y1="84" x2="556" y2="84" stroke="var(--accent)" stroke-width="2" stroke-dasharray="5,4" marker-end="url(#arrow-open-accent)"/>
    <text x="587" y="72" text-anchor="middle" font-size="10.5" font-family="var(--mono)" font-weight="700" fill="var(--accent-ink)">«extend»</text>
    <text x="587" y="101" text-anchor="middle" font-size="9.5" font-family="var(--mono)" fill="var(--muted)">[valor &gt; 5000]</text>
    <text x="414" y="128" font-size="11.2" fill="var(--ink-2)">Seta: <tspan font-weight="700" fill="var(--accent-ink)">Extensor → Base</tspan>. Base É completo por si só!</text>
    <text x="414" y="142" font-size="10.8" fill="var(--muted)">Só ocorre se a condição for verdadeira ou o ator escolher.</text>

    <!-- 3. Associação -->
    <rect x="10" y="164" width="370" height="140" rx="4" fill="var(--sheet-2)" stroke="var(--rule-2)"/>
    <text x="24" y="186" font-size="13" font-weight="700" fill="var(--ink)">3. Associação (Ator — Caso de Uso)</text>
    ${actor(82, 232, 'Cliente')}
    ${uc(252, 232, 82, 24, ['Consultar Saldo'])}
    <line x1="100" y1="232" x2="170" y2="232" stroke="var(--ink)" stroke-width="1.6"/>
    <text x="24" y="286" font-size="11.2" fill="var(--ink-2)">Linha contínua simples: indica troca de informações com o sistema.</text>
    <text x="24" y="299" font-size="10.8" fill="var(--muted)">Nunca se liga dois atores por associação direta.</text>

    <!-- 4. Generalização -->
    <rect x="400" y="164" width="370" height="140" rx="4" fill="var(--sheet-2)" stroke="var(--rule-2)"/>
    <text x="414" y="186" font-size="13" font-weight="700" fill="var(--ink)">4. Generalização (Atores ou Casos de Uso)</text>
    ${uc(486, 232, 68, 22, ['Pagar Conta'])}
    ${uc(672, 212, 72, 18, ['Pagar Cartão'])}
    ${uc(672, 256, 72, 18, ['Pagar Dinheiro'])}
    <path d="M600,212 L572,212 L572,232 L556,232" fill="none" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#tri-hollow)"/>
    <path d="M600,256 L572,256 L572,232" fill="none" stroke="var(--ink)" stroke-width="1.5"/>
    <text x="414" y="288" font-size="11.2" fill="var(--ink-2)">Linha sólida com triângulo vazio apontando para o <tspan font-weight="700" fill="var(--ink)">mais geral</tspan>.</text>
    <text x="414" y="301" font-size="10.8" fill="var(--muted)">Herdeiro reutiliza e pode especializar o comportamento/acesso.</text>
  </svg>
  <figcaption class="diag-cap">Regra de ouro das setas: «include» sai do caso base para o incluído; «extend» entra no caso base vindo do extensor.</figcaption>
</figure>`;
  },

  // -------------------------------------------------------------------------
  // 3. Fluxos da Especificação de Caso de Uso
  // -------------------------------------------------------------------------
  useCaseSpecFlow() {
    return `
<figure class="diag-box">
  <svg viewBox="0 0 780 245" width="780" height="245" role="img" aria-label="Anatomia de uma especificação textual de Caso de Uso">
    ${defsArrows}
    <!-- Pré-condições -->
    <rect x="14" y="86" width="134" height="68" rx="4" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="1.5"/>
    <text x="81" y="108" text-anchor="middle" font-size="12" font-weight="700" fill="var(--blue)">Pré-condições</text>
    <text x="81" y="126" text-anchor="middle" font-size="10.5" fill="var(--ink-2)">Estado verdadeiro</text>
    <text x="81" y="140" text-anchor="middle" font-size="10.5" fill="var(--ink-2)">para iniciar o CdU</text>

    <line x1="148" y1="120" x2="184" y2="120" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#arrow-open)"/>

    <!-- Fluxo Básico -->
    <rect x="186" y="72" width="236" height="96" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="1.6"/>
    <text x="304" y="94" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ok)">Fluxo Básico (Principal)</text>
    <text x="304" y="112" text-anchor="middle" font-size="11" fill="var(--ink)">“Caminho feliz” — passos 1, 2, 3… N</text>
    <text x="304" y="129" text-anchor="middle" font-size="10.5" fill="var(--ink-2)">Voz ativa · tempo presente · sem UI</text>
    <text x="304" y="145" text-anchor="middle" font-size="10.5" fill="var(--ink-2)">Inclui referências a RN e «include»</text>

    <!-- Desvios Alternativos / Exceção -->
    <path d="M265,72 L265,34 L462,34" fill="none" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="4,3" marker-end="url(#arrow-open-accent)"/>
    <rect x="464" y="12" width="176" height="48" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.3"/>
    <text x="552" y="32" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--accent-ink)">Fluxo Alternativo 1</text>
    <text x="552" y="48" text-anchor="middle" font-size="10.2" fill="var(--ink-2)">Desvio válido (ex.: desiste)</text>

    <path d="M304,168 L304,206 L462,206" fill="none" stroke="var(--warn)" stroke-width="1.5" stroke-dasharray="4,3" marker-end="url(#arrow-open)"/>
    <rect x="464" y="180" width="176" height="52" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="1.3"/>
    <text x="552" y="200" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--warn)">Fluxo Alternativo 2 / Exceção</text>
    <text x="552" y="216" text-anchor="middle" font-size="10.2" fill="var(--ink-2)">Pode haver VÁRIOS desvios!</text>
    <text x="552" y="228" text-anchor="middle" font-size="9.8" fill="var(--muted)">(retorna ao básico ou encerra)</text>

    <!-- Retorno da exceção -->
    <path d="M464,218 L344,218 L344,170" fill="none" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="3,3" marker-end="url(#arrow-open)"/>

    <!-- Pós-condições -->
    <line x1="422" y1="120" x2="652" y2="120" stroke="var(--ok)" stroke-width="1.6" marker-end="url(#arrow-open)"/>
    <path d="M640,36 L710,36 L710,84" fill="none" stroke="var(--accent)" stroke-width="1.3" stroke-dasharray="4,3" marker-end="url(#arrow-open-accent)"/>

    <rect x="654" y="86" width="114" height="68" rx="4" fill="var(--sheet-2)" stroke="var(--ink)" stroke-width="1.5"/>
    <text x="711" y="108" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Pós-condições</text>
    <text x="711" y="126" text-anchor="middle" font-size="10.3" fill="var(--ink-2)">Estado final de</text>
    <text x="711" y="140" text-anchor="middle" font-size="10.3" fill="var(--ink-2)">cada fluxo final</text>
  </svg>
  <figcaption class="diag-cap">Um mesmo Caso de Uso possui um Fluxo Básico e pode ter múltiplos Fluxos Alternativos e de Exceção.</figcaption>
</figure>`;
  },

  // -------------------------------------------------------------------------
  // 4. Notação de Classe (1, 2 ou 3 compartimentos — Aula 06)
  // -------------------------------------------------------------------------
  classNotation() {
    return `
<figure class="diag-box">
  <svg viewBox="0 0 780 206" width="780" height="206" role="img" aria-label="Quatro formas válidas de notação de uma classe na UML">
    <text x="390" y="18" text-anchor="middle" font-size="12" font-weight="600" fill="var(--accent-ink)">Uma classe tem NO MÁXIMO 3 compartimentos — apenas o Nome é obrigatório!</text>
    ${classBox(16, 44, 152, 'ContaBancária', null, null, true)}
    <text x="92" y="92" text-anchor="middle" font-size="11" fill="var(--muted)">1 compartimento</text>
    <text x="92" y="107" text-anchor="middle" font-size="10.5" fill="var(--ink-2)">(só o nome)</text>

    ${classBox(194, 44, 168, 'ContaBancária', ['número', 'saldo', 'dataAbertura'], null)}
    <text x="278" y="144" text-anchor="middle" font-size="11" fill="var(--muted)">2 compartimentos</text>
    <text x="278" y="159" text-anchor="middle" font-size="10.5" fill="var(--ink-2)">(nome + atributos)</text>

    ${classBox(388, 44, 168, 'ContaBancária', null, ['criar()', 'creditar()', 'debitar()'])}
    <text x="472" y="144" text-anchor="middle" font-size="11" fill="var(--muted)">2 compartimentos</text>
    <text x="472" y="159" text-anchor="middle" font-size="10.5" fill="var(--ink-2)">(nome + operações)</text>

    ${classBox(582, 34, 182, 'ContaBancária', ['número', 'saldo', 'dataAbertura'], ['criar()', 'creditar()', 'debitar()'])}
    <text x="673" y="188" text-anchor="middle" font-size="11" fill="var(--muted)">3 compartimentos (completa)</text>
  </svg>
  <figcaption class="diag-cap">Slide da Aula 06: no nível de Análise não se colocam modificadores de visibilidade (+, -, #) nem tipos de linguagem de programação.</figcaption>
</figure>`;
  },

  // -------------------------------------------------------------------------
  // 5. Relacionamentos no Diagrama de Classes
  // -------------------------------------------------------------------------
  classRelations() {
    return `
<figure class="diag-box">
  <svg viewBox="0 0 780 358" width="780" height="358" role="img" aria-label="Relacionamentos no Diagrama de Classes de Análise">
    ${defsArrows}

    <!-- Associação Simples -->
    <rect x="10" y="10" width="370" height="92" rx="4" fill="var(--sheet-2)" stroke="var(--rule-2)"/>
    <text x="22" y="28" font-size="12" font-weight="700" fill="var(--ink)">1. Associação (nome, direção ▶, papéis, multiplicidade)</text>
    ${classBox(24, 46, 102, 'Organização')}
    ${classBox(262, 46, 102, 'Indivíduo')}
    <line x1="126" y1="58" x2="262" y2="58" stroke="var(--ink)" stroke-width="1.5"/>
    <text x="194" y="52" text-anchor="middle" font-size="11" font-weight="600" fill="var(--ink)">contrata ▶</text>
    <text x="134" y="72" font-size="10.5" font-family="var(--mono)" fill="var(--accent-ink)">*</text>
    <text x="252" y="72" text-anchor="end" font-size="10.5" font-family="var(--mono)" fill="var(--accent-ink)">*</text>
    <text x="132" y="88" font-size="10" fill="var(--muted)">contratante</text>
    <text x="256" y="88" text-anchor="end" font-size="10" fill="var(--muted)">contratado</text>

    <!-- Agregação -->
    <rect x="400" y="10" width="370" height="92" rx="4" fill="var(--sheet-2)" stroke="var(--rule-2)"/>
    <text x="412" y="28" font-size="12" font-weight="700" fill="var(--blue)">2. Agregação — losango vazio ◇ (todo-parte independente)</text>
    ${classBox(418, 46, 98, 'Equipe')}
    ${classBox(656, 46, 98, 'Jogador')}
    <line x1="518" y1="58" x2="656" y2="58" stroke="var(--ink)" stroke-width="1.5" marker-start="url(#dia-hollow)"/>
    <text x="536" y="73" font-size="10.5" font-family="var(--mono)" fill="var(--ink)">*</text>
    <text x="646" y="73" text-anchor="end" font-size="10.5" font-family="var(--mono)" fill="var(--ink)">*</text>
    <text x="586" y="90" text-anchor="middle" font-size="10.2" fill="var(--muted)">Jogador existe sem a Equipe (compartilhável)</text>

    <!-- Composição -->
    <rect x="10" y="114" width="370" height="92" rx="4" fill="var(--sheet-2)" stroke="var(--accent)" stroke-width="1.3"/>
    <text x="22" y="132" font-size="12" font-weight="700" fill="var(--accent-ink)">3. Composição — losango cheio ◆ (todo-parte forte)</text>
    ${classBox(24, 150, 100, 'Pedido')}
    ${classBox(256, 150, 108, 'ItemPedido')}
    <line x1="126" y1="162" x2="256" y2="162" stroke="var(--ink)" stroke-width="1.6" marker-start="url(#dia-filled)"/>
    <text x="144" y="177" font-size="10.5" font-family="var(--mono)" fill="var(--accent-ink)">1</text>
    <text x="246" y="177" text-anchor="end" font-size="10.5" font-family="var(--mono)" fill="var(--accent-ink)">1..*</text>
    <text x="194" y="194" text-anchor="middle" font-size="10.2" fill="var(--muted)">Parte pertence a 1 único todo e morre com ele</text>

    <!-- Classe Associativa -->
    <rect x="400" y="114" width="370" height="92" rx="4" fill="var(--sheet-2)" stroke="var(--rule-2)"/>
    <text x="412" y="132" font-size="12" font-weight="700" fill="var(--ink)">4. Classe Associativa (atributos da própria ligação)</text>
    ${classBox(414, 144, 84, 'Pessoa')}
    ${classBox(676, 144, 84, 'Empresa')}
    <line x1="498" y1="156" x2="676" y2="156" stroke="var(--ink)" stroke-width="1.4"/>
    <text x="506" y="150" font-size="10.5" font-family="var(--mono)" fill="var(--ink)">*</text>
    <text x="668" y="150" text-anchor="end" font-size="10.5" font-family="var(--mono)" fill="var(--ink)">*</text>
    <line x1="587" y1="156" x2="587" y2="174" stroke="var(--ink)" stroke-width="1.3" stroke-dasharray="4,3"/>
    <rect x="525" y="174" width="124" height="24" rx="2" fill="var(--sheet)" stroke="var(--ink)" stroke-width="1.3"/>
    <text x="587" y="190" text-anchor="middle" font-size="11" font-weight="600" fill="var(--ink)">Emprego (salário)</text>

    <!-- Generalização com restrições -->
    <rect x="10" y="218" width="760" height="130" rx="4" fill="var(--sheet-2)" stroke="var(--rule-2)"/>
    <text x="22" y="236" font-size="12" font-weight="700" fill="var(--ink)">5. Generalização / Especialização com Restrições UML</text>
    ${classBox(335, 244, 110, 'Pessoa', null, null, true)}
    ${classBox(180, 294, 124, 'Cliente')}
    ${classBox(476, 294, 124, 'Veterinário')}
    <path d="M242,294 L242,282 L390,282 L390,269" fill="none" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#tri-hollow)"/>
    <path d="M538,294 L538,282 L390,282" fill="none" stroke="var(--ink)" stroke-width="1.5"/>
    <text x="412" y="276" font-size="10.8" font-family="var(--mono)" fill="var(--accent-ink)">{incompleta, sobreposta}</text>
    <text x="390" y="336" text-anchor="middle" font-size="10.6" fill="var(--ink-2)">• <tspan font-weight="600">completa / incompleta</tspan>: há outros subtipos? &nbsp;&nbsp;• <tspan font-weight="600">disjunta / sobreposta</tspan>: objeto pode acumular subtipos?</text>
  </svg>
  <figcaption class="diag-cap">Principais elementos relacionais do Diagrama de Classes de Análise (Aula 06).</figcaption>
</figure>`;
  },

  // -------------------------------------------------------------------------
  // 6. Gabarito SVG — Q9 VF Oficial (Casos de Uso · Clínica Veterinária)
  // -------------------------------------------------------------------------
  vetUseCaseRef() {
    return `
<figure class="diag-box">
  <svg viewBox="0 0 820 442" width="820" height="442" role="img" aria-label="Diagrama de Casos de Uso de referência para Clínica Veterinária">
    ${defsArrows}

    <!-- Fronteira do sistema -->
    <rect x="128" y="14" width="546" height="414" rx="4" fill="var(--sheet)" stroke="var(--ink)" stroke-width="1.8"/>
    <text x="401" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Sistema de Controle de Clínica Veterinária</text>

    <!-- Atores -->
    ${actor(56, 195, 'Cliente')}
    ${actor(748, 96, 'Secretária')}
    ${actor(748, 232, 'Veterinário')}
    ${actor(748, 366, 'Pagamentos', true)}

    <!-- Casos de uso: Marcar consulta + extends -->
    ${uc(246, 92, 68, 22, ['Marcar', 'consulta'], true)}
    ${uc(448, 66, 66, 18, 'Cadastrar cliente')}
    ${uc(448, 114, 66, 18, 'Cadastrar animal')}

    <line x1="382" y1="68" x2="312" y2="85" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="4,3" marker-end="url(#arrow-open-accent)"/>
    <text x="348" y="65" text-anchor="middle" font-size="9.5" font-family="var(--mono)" fill="var(--accent-ink)">«extend»</text>
    <line x1="382" y1="112" x2="312" y2="100" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="4,3" marker-end="url(#arrow-open-accent)"/>
    <text x="348" y="121" text-anchor="middle" font-size="9.5" font-family="var(--mono)" fill="var(--accent-ink)">«extend»</text>

    <!-- Casos de uso: Realizar consulta + includes + extend -->
    ${uc(246, 232, 70, 24, ['Realizar', 'consulta'], true)}
    ${uc(470, 166, 68, 18, 'Informar sintomas')}
    ${uc(470, 212, 68, 18, 'Gerar histórico')}
    ${uc(470, 258, 68, 18, 'Gerar conta')}
    ${uc(470, 306, 68, 18, 'Solicitar exames')}

    <line x1="304" y1="216" x2="402" y2="170" stroke="var(--blue)" stroke-width="1.5" stroke-dasharray="4,3" marker-end="url(#arrow-open-blue)"/>
    <text x="348" y="178" text-anchor="middle" font-size="9.5" font-family="var(--mono)" fill="var(--blue)">«include»</text>

    <line x1="316" y1="226" x2="400" y2="214" stroke="var(--blue)" stroke-width="1.5" stroke-dasharray="4,3" marker-end="url(#arrow-open-blue)"/>
    <text x="358" y="212" text-anchor="middle" font-size="9.5" font-family="var(--mono)" fill="var(--blue)">«include»</text>

    <line x1="316" y1="240" x2="400" y2="254" stroke="var(--blue)" stroke-width="1.5" stroke-dasharray="4,3" marker-end="url(#arrow-open-blue)"/>
    <text x="358" y="261" text-anchor="middle" font-size="9.5" font-family="var(--mono)" fill="var(--blue)">«include»</text>

    <line x1="404" y1="300" x2="306" y2="250" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="4,3" marker-end="url(#arrow-open-accent)"/>
    <text x="346" y="294" text-anchor="middle" font-size="9.5" font-family="var(--mono)" fill="var(--accent-ink)">«extend»</text>

    <!-- Casos de uso: Realizar pagamento -->
    ${uc(246, 366, 70, 22, ['Realizar', 'pagamento'], true)}

    <!-- Casos de uso: Manter cadastros (Secretária) -->
    ${uc(598, 96, 60, 22, ['Manter', 'cadastros'], true)}
    <text x="598" y="134" text-anchor="middle" font-size="9.2" fill="var(--muted)">(cliente, animal, médico)</text>

    <!-- Associações dos Atores -->
    <!-- Cliente -->
    <line x1="72" y1="180" x2="178" y2="96" stroke="var(--ink)" stroke-width="1.5"/>
    <line x1="72" y1="196" x2="176" y2="230" stroke="var(--ink)" stroke-width="1.5"/>
    <line x1="72" y1="210" x2="178" y2="362" stroke="var(--ink)" stroke-width="1.5"/>

    <!-- Secretária -->
    <line x1="728" y1="96" x2="658" y2="96" stroke="var(--ink)" stroke-width="1.5"/>
    <path d="M728,82 L688,42 L246,42 L246,70" fill="none" stroke="var(--ink)" stroke-width="1.4"/>

    <!-- Veterinário -->
    <path d="M728,232 L586,232 L586,334 L272,334 L272,256" fill="none" stroke="var(--ink)" stroke-width="1.4"/>

    <!-- Sistema de Pagamento -->
    <line x1="726" y1="366" x2="316" y2="366" stroke="var(--ink)" stroke-width="1.5"/>
  </svg>
  <figcaption class="diag-cap">Diagrama de Casos de Uso de referência (Clínica Veterinária). Observe: «include» para ações obrigatórias da consulta; «extend» para ações opcionais/condicionais; Manter cadastros evita explodir o diagrama em dezenas de elipses.</figcaption>
</figure>`;
  },

  // -------------------------------------------------------------------------
  // 7. Gabarito SVG — Q10 VF Oficial (Classes de Análise · Clínica Veterinária)
  // -------------------------------------------------------------------------
  vetClassesRef() {
    // Alturas exatas (head=24, lh=14.5, pad=10):
    // Pessoa (5 attrs, 1 op): 24 + 82.5 + 24.5 = 131 (y=14 -> bottom=145)
    // Cliente (2 attrs, 4 ops): 24 + 39 + 68 = 131 (y=194 -> bottom=325)
    // Animal (6 attrs, 4 ops): 24 + 97 + 68 = 189 (y=194 -> bottom=383)
    // Veterinário (3 attrs, 4 ops): 24 + 53.5 + 68 = 145.5 (y=194 -> bottom=339.5)
    // Conta (4 attrs, 2 ops): 24 + 68 + 39 = 131 (y=446 -> bottom=577)
    // Consulta (4 attrs, 4 ops): 24 + 68 + 68 = 160 (y=446 -> bottom=606)
    // Exame (3 attrs, 3 ops): 24 + 53.5 + 53.5 = 131 (y=446 -> bottom=577)
    return `
<figure class="diag-box">
  <svg viewBox="0 0 820 626" width="820" height="626" role="img" aria-label="Diagrama de Classes de Análise de referência para Clínica Veterinária">
    ${defsArrows}

    <!-- Superclasse Pessoa (y=14..145) -->
    ${classBox(322, 14, 176, 'Pessoa', ['nome', 'cpf', 'data_nasc', 'endereco', 'telefone'], ['editar_pessoa()'], true)}

    <!-- Herança Pessoa -> Cliente / Veterinário (y=146..194) -->
    <path d="M126,194 L126,172 L410,172 L410,147" fill="none" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#tri-hollow)"/>
    <path d="M694,194 L694,172 L410,172" fill="none" stroke="var(--ink)" stroke-width="1.5"/>
    <text x="424" y="164" font-size="10.8" font-family="var(--mono)" fill="var(--accent-ink)">{incompleta, sobreposta}</text>

    <!-- Linha intermediária: Cliente (y=194..325), Animal (y=194..383), Veterinário (y=194..340) -->
    ${classBox(24, 194, 204, 'Cliente', ['cod_cliente', 'tempo_fidelidade'], ['cadastrar_cliente()', 'editar_cliente()', 'pesquisar_cliente()', 'excluir_cliente()'])}

    ${classBox(310, 194, 200, 'Animal', ['nome', 'especie', 'raca', 'sexo', 'peso', 'data_nasc'], ['cadastrar_animal()', 'editar_animal()', 'pesquisar_animal()', 'excluir_animal()'])}

    ${classBox(592, 194, 204, 'Veterinário', ['cod_veterinario', 'num_crmv', 'especialidade'], ['cadastrar_veterinario()', 'editar_veterinario()', 'pesquisar_veterinario()', 'excluir_veterinario()'])}

    <!-- Cliente ◆ possui ▶ Animal -->
    <line x1="230" y1="252" x2="310" y2="252" stroke="var(--ink)" stroke-width="1.6" marker-start="url(#dia-filled)"/>
    <text x="272" y="244" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--ink)">possui ▶</text>
    <text x="242" y="267" font-size="10.5" font-family="var(--mono)" fill="var(--accent-ink)">1</text>
    <text x="304" y="267" text-anchor="end" font-size="10.5" font-family="var(--mono)" fill="var(--accent-ink)">1..*</text>

    <!-- Linha inferior: Conta (y=446..577), Consulta (y=446..606), Exame (y=446..577) -->
    ${classBox(24, 446, 204, 'Conta', ['data_emissao', 'data_vencimento', 'valor', 'status'], ['pagar_conta()', 'ver_status_conta()'])}

    ${classBox(310, 446, 200, 'Consulta', ['data', 'hora', 'sintomas', 'historico'], ['marcar_consulta()', 'realizar_consulta()', 'solicitar_exames()', 'gerar_conta()'], true)}

    ${classBox(592, 446, 204, 'Exame', ['nome', 'descricao', 'resultado'], ['marcar_exame()', 'ver_resultado_exame()', 'desmarcar_exame()'])}

    <!-- Cliente 1 paga ▼ 1..* Conta -->
    <line x1="126" y1="325" x2="126" y2="446" stroke="var(--ink)" stroke-width="1.5"/>
    <text x="134" y="390" font-size="10.5" font-weight="600" fill="var(--ink)">paga ▼</text>
    <text x="118" y="342" text-anchor="end" font-size="10.5" font-family="var(--mono)" fill="var(--accent-ink)">1</text>
    <text x="118" y="438" text-anchor="end" font-size="10.5" font-family="var(--mono)" fill="var(--accent-ink)">1..*</text>

    <!-- Animal 1 realiza ▼ 1..* Consulta -->
    <line x1="410" y1="383" x2="410" y2="446" stroke="var(--ink)" stroke-width="1.5"/>
    <text x="418" y="418" font-size="10.5" font-weight="600" fill="var(--ink)">realiza ▼</text>
    <text x="402" y="398" text-anchor="end" font-size="10.5" font-family="var(--mono)" fill="var(--accent-ink)">1</text>
    <text x="402" y="439" text-anchor="end" font-size="10.5" font-family="var(--mono)" fill="var(--accent-ink)">1..*</text>

    <!-- Veterinário 1 realiza ▶ 1..* Consulta -->
    <path d="M694,340 L694,412 L486,412 L486,446" fill="none" stroke="var(--ink)" stroke-width="1.5"/>
    <text x="596" y="405" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--ink)">◀ realiza</text>
    <text x="702" y="356" font-size="10.5" font-family="var(--mono)" fill="var(--accent-ink)">1</text>
    <text x="494" y="439" font-size="10.5" font-family="var(--mono)" fill="var(--accent-ink)">1..*</text>

    <!-- Consulta 1 ◀ gera 1 Conta -->
    <line x1="310" y1="510" x2="228" y2="510" stroke="var(--ink)" stroke-width="1.5"/>
    <text x="269" y="502" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--ink)">◀ gera</text>
    <text x="302" y="525" text-anchor="end" font-size="10.5" font-family="var(--mono)" fill="var(--accent-ink)">1</text>
    <text x="236" y="525" font-size="10.5" font-family="var(--mono)" fill="var(--accent-ink)">1</text>

    <!-- Consulta 1 solicita ▶ 0..* Exame -->
    <line x1="510" y1="510" x2="592" y2="510" stroke="var(--ink)" stroke-width="1.5"/>
    <text x="551" y="502" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--ink)">solicita ▶</text>
    <text x="518" y="525" font-size="10.5" font-family="var(--mono)" fill="var(--accent-ink)">1</text>
    <text x="586" y="525" text-anchor="end" font-size="10.5" font-family="var(--mono)" fill="var(--accent-ink)">0..*</text>
  </svg>
  <figcaption class="diag-cap">Diagrama de Classes de Análise de referência (6 classes + superclasse Pessoa). Sem modificadores de visibilidade nem tipos de LP; multiplicidades nos dois extremos, composição e restrição {incompleta, sobreposta}.</figcaption>
</figure>`;
  },

  // -------------------------------------------------------------------------
  // 8. Gabarito SVG — Simulado Inédito Q9 (Casos de Uso · Salas de Estudo)
  // -------------------------------------------------------------------------
  salasUseCaseRef() {
    return `
<figure class="diag-box">
  <svg viewBox="0 0 820 396" width="820" height="396" role="img" aria-label="Diagrama de Casos de Uso de referência para Reserva de Salas de Estudo">
    ${defsArrows}
    <rect x="148" y="14" width="504" height="368" rx="4" fill="var(--sheet)" stroke="var(--ink)" stroke-width="1.8"/>
    <text x="400" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Sistema de Reserva de Salas de Estudo (Biblioteca)</text>

    <!-- Atores à esquerda com generalização -->
    ${actor(66, 98, 'Usuário')}
    ${actor(66, 206, 'Pós-Grad.')}
    <line x1="66" y1="176" x2="66" y2="140" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#tri-hollow)"/>
    ${actor(66, 322, 'Chefia')}

    <!-- Atores à direita -->
    ${actor(734, 118, 'Atendente')}
    ${actor(734, 212, 'Cad. Instituc.', true)}

    <!-- Casos de uso (coluna esquerda) -->
    ${uc(274, 76, 84, 20, 'Consultar Disponibilidade')}
    ${uc(274, 152, 76, 22, 'Reservar Sala', true)}
    ${uc(274, 252, 76, 22, 'Realizar Check-in', true)}
    ${uc(274, 330, 86, 22, ['Emitir Relatórios', 'de Ocupação'])}

    <!-- Casos de uso (coluna direita — ordenados sem cruzamento de setas) -->
    ${uc(538, 134, 84, 20, ['Deslocar Reserva', 'de Graduação'])}
    ${uc(538, 196, 84, 20, ['Validar Usuário', 'Institucional'])}
    ${uc(538, 274, 84, 20, ['Cancelar por', 'Ausência (15 min)'])}

    <!-- Relações entre casos de uso (sem cruzamentos!) -->
    <line x1="454" y1="138" x2="350" y2="148" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="4,3" marker-end="url(#arrow-open-accent)"/>
    <text x="404" y="134" text-anchor="middle" font-size="9.5" font-family="var(--mono)" fill="var(--accent-ink)">«extend»</text>

    <line x1="348" y1="160" x2="454" y2="192" stroke="var(--blue)" stroke-width="1.5" stroke-dasharray="4,3" marker-end="url(#arrow-open-blue)"/>
    <text x="406" y="190" text-anchor="middle" font-size="9.5" font-family="var(--mono)" fill="var(--blue)">«include»</text>

    <line x1="454" y1="270" x2="350" y2="256" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="4,3" marker-end="url(#arrow-open-accent)"/>
    <text x="404" y="278" text-anchor="middle" font-size="9.5" font-family="var(--mono)" fill="var(--accent-ink)">«extend»</text>

    <!-- Associações -->
    <line x1="84" y1="92" x2="190" y2="76" stroke="var(--ink)" stroke-width="1.5"/>
    <line x1="84" y1="104" x2="198" y2="150" stroke="var(--ink)" stroke-width="1.5"/>
    <line x1="84" y1="118" x2="198" y2="248" stroke="var(--ink)" stroke-width="1.5"/>
    <line x1="84" y1="326" x2="188" y2="330" stroke="var(--ink)" stroke-width="1.5"/>

    <!-- Atendente -->
    <path d="M716,106 L636,76 L358,76" fill="none" stroke="var(--ink)" stroke-width="1.4"/>
    <path d="M716,126 L674,126 L674,316 L360,316 L332,272" fill="none" stroke="var(--ink)" stroke-width="1.4"/>

    <!-- Cadastro Institucional -->
    <line x1="712" y1="210" x2="622" y2="198" stroke="var(--ink)" stroke-width="1.5"/>
  </svg>
  <figcaption class="diag-cap">Solução candidata de referência para o minimundo da Biblioteca (Salas de Estudo): 7 casos de uso, generalização de ator (Pós-Graduando herda Usuário) e sistema externo como ator.</figcaption>
</figure>`;
  },

  // -------------------------------------------------------------------------
  // 9. Gabarito SVG — Simulado Inédito Q10 (Classes · Salas de Estudo)
  // -------------------------------------------------------------------------
  salasClassesRef() {
    return `
<figure class="diag-box">
  <svg viewBox="0 0 820 356" width="820" height="356" role="img" aria-label="Diagrama de Classes de Análise para Reserva de Salas de Estudo">
    ${defsArrows}

    <!-- Usuario -->
    ${classBox(24, 18, 200, 'Usuario', ['matricula', 'nome', 'categoria', 'suspensoAte'], ['consultarDisponibilidade()', 'verificarElegibilidade()'], true)}

    <!-- Reserva -->
    ${classBox(310, 18, 204, 'Reserva', ['data', 'horaInicio', 'duracaoHoras', 'status', 'qtdOcupantes'], ['criarReserva()', 'confirmarCheckin()', 'cancelarReserva()'], true)}

    <!-- Sala -->
    ${classBox(600, 18, 196, 'Sala', ['numero', 'capacidade', 'possuiProjetor', 'minOcupantes'], ['verificarHorarioLivre()', 'listarOcupacao()'])}

    <!-- Usuario 1 realiza ▶ 0..* Reserva -->
    <line x1="224" y1="74" x2="310" y2="74" stroke="var(--ink)" stroke-width="1.5"/>
    <text x="267" y="67" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--ink)">realiza ▶</text>
    <text x="232" y="88" font-size="10.5" font-family="var(--mono)" fill="var(--accent-ink)">1</text>
    <text x="304" y="88" text-anchor="end" font-size="10.5" font-family="var(--mono)" fill="var(--accent-ink)">0..*</text>

    <!-- Reserva 0..* aloca ▶ 1 Sala -->
    <line x1="514" y1="74" x2="600" y2="74" stroke="var(--ink)" stroke-width="1.5"/>
    <text x="557" y="67" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--ink)">aloca ▶</text>
    <text x="520" y="88" font-size="10.5" font-family="var(--mono)" fill="var(--accent-ink)">0..*</text>
    <text x="592" y="88" text-anchor="end" font-size="10.5" font-family="var(--mono)" fill="var(--accent-ink)">1</text>

    <!-- Penalidade -->
    ${classBox(24, 214, 200, 'Penalidade', ['dataInicio', 'dataFim', 'motivo'], ['aplicarBloqueio()', 'verificarVigencia()'])}

    <!-- Usuario 1 sofre ▼ 0..* Penalidade -->
    <line x1="124" y1="150" x2="124" y2="214" stroke="var(--ink)" stroke-width="1.5"/>
    <text x="132" y="186" font-size="10.5" font-weight="600" fill="var(--ink)">sofre ▼</text>
    <text x="116" y="164" text-anchor="end" font-size="10.5" font-family="var(--mono)" fill="var(--accent-ink)">1</text>
    <text x="116" y="208" text-anchor="end" font-size="10.5" font-family="var(--mono)" fill="var(--accent-ink)">0..*</text>

    <!-- RegistroDemandaNegada -->
    ${classBox(310, 214, 204, 'DemandaReprimida', ['dataHora', 'faixaHorario', 'porteSolicitado'], ['registrarRecusa()'])}

    <!-- Usuario 1 tenta 0..* DemandaReprimida -->
    <line x1="224" y1="126" x2="310" y2="246" stroke="var(--ink)" stroke-width="1.4"/>
    <text x="275" y="180" font-size="10" font-weight="600" fill="var(--ink)">tenta</text>
    <text x="234" y="148" font-size="10.5" font-family="var(--mono)" fill="var(--accent-ink)">1</text>
    <text x="302" y="242" text-anchor="end" font-size="10.5" font-family="var(--mono)" fill="var(--accent-ink)">0..*</text>

    <!-- Checkin / Ocupacao -->
    ${classBox(600, 214, 196, 'Checkin', ['horaConfirmacao', 'qtdPresentes', 'origem'], ['validarPrazo15min()', 'validarMinimoGrupo()'])}

    <!-- Reserva 1 ◆ confirma 0..1 Checkin -->
    <line x1="516" y1="124" x2="600" y2="246" stroke="var(--ink)" stroke-width="1.5" marker-start="url(#dia-filled)"/>
    <text x="566" y="178" font-size="10" font-weight="600" fill="var(--ink)">confirma</text>
    <text x="530" y="138" font-size="10.5" font-family="var(--mono)" fill="var(--accent-ink)">1</text>
    <text x="594" y="242" text-anchor="end" font-size="10.5" font-family="var(--mono)" fill="var(--accent-ink)">0..1</text>
  </svg>
  <figcaption class="diag-cap">Diagrama de Classes de Análise candidato (6 classes enxutas): cobre reservas, limites/penalidades, check-in em 15 min e demanda reprimida para relatórios da Chefia.</figcaption>
</figure>`;
  },
};
