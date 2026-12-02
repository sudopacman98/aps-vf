// Resumos conceituais focados na VF de Análise e Projeto de Sistemas I (IME — Aulas 03a, 03b, 04a, 04b, 05 e 06).
import { DIAGRAMS } from './diagrams.js';

export const MODULE_ORDER = ['uml', 'cdu', 'espec', 'classes', 'pratica'];

export const MODULE_META = {
  uml: {
    n: 'I',
    title: 'Paradigmas, OO & UML',
    slides: 'Aulas 03a, 03b e 04a',
    sub: 'Modelagem estruturada × OO, conceitos de OO, origem/versão da UML, diagramas estruturais × comportamentais e estereótipos',
    vfTags: ['VF Q1', 'VF Q2', 'VF Q3a'],
    sections: [
      { id: 'u-paradigmas', title: 'Modelagem e Paradigmas (Estruturado × OO)' },
      { id: 'u-oo', title: 'Pilares da Orientação a Objetos' },
      { id: 'u-uml', title: 'O que é a UML, Origem e Versão 2.5.1' },
      { id: 'u-diagramas', title: 'Diagramas Estruturais × Comportamentais e 5 Visões' },
      { id: 'u-mecanismos', title: 'Estereótipos, Notas, Etiquetas e Restrições' },
    ],
  },
  cdu: {
    n: 'II',
    title: 'Diagrama de Casos de Uso',
    slides: 'Aula 04b',
    sub: 'Modelo × Diagrama de CdU, atores (inclusive sistemas externos), caso de uso essencial × real, include × extend × generalização',
    vfTags: ['VF Q3', 'VF Q4', 'VF Q9'],
    sections: [
      { id: 'c-modelo', title: 'Modelo de CdU × Diagrama de CdU' },
      { id: 'c-cdu', title: 'Caso de Uso, Abstração (Regra dos 100 Anos) e Cenário' },
      { id: 'c-atores', title: 'Atores: Papéis, Tipos e Primário × Secundário' },
      { id: 'c-relacoes', title: 'Relacionamentos: Associação, Generalização, Include e Extend' },
      { id: 'c-granularidade', title: 'Granularidade na Prática (Manter X × Explosão)' },
    ],
  },
  espec: {
    n: 'III',
    title: 'Descrição de Casos de Uso',
    slides: 'Aula 05',
    sub: 'Estrutura da especificação textual, pré-condições, fluxo básico, múltiplos fluxos alternativos/exceção, pós-condições e diretrizes',
    vfTags: ['VF Q3b', 'VF Q5'],
    sections: [
      { id: 'e-estrutura', title: 'Anatomia da Especificação Textual' },
      { id: 'e-prepos', title: 'Pré-condições e Pós-condições' },
      { id: 'e-basico', title: 'Fluxo Básico (Caminho Feliz) e Diretrizes de Redação' },
      { id: 'e-alt', title: 'Fluxos Alternativos e Fluxos de Exceção' },
      { id: 'e-inc-ext', title: 'Como Inclusão, Extensão e Regras de Negócio aparecem no texto' },
    ],
  },
  classes: {
    n: 'IV',
    title: 'Classes de Análise',
    slides: 'Aula 06',
    sub: 'Níveis Análise/Projeto/Implementação, correspondência com BD conceitual, notação da caixa, multiplicidade, agregação × composição e herança',
    vfTags: ['VF Q6', 'VF Q7', 'VF Q8', 'VF Q10'],
    sections: [
      { id: 'cl-niveis', title: 'Modelo de Classes de Análise × Projeto × Implementação' },
      { id: 'cl-notacao', title: 'Notação de Classe (1, 2 ou 3 compartimentos)' },
      { id: 'cl-assoc', title: 'Associações, Multiplicidade, Conectividade e Participação' },
      { id: 'cl-especiais', title: 'Agregação × Composição, Classe Associativa, Ternária e Reflexiva' },
      { id: 'cl-heranca', title: 'Generalização, Restrições, Herança Múltipla e Papel × Subclasse' },
    ],
  },
  pratica: {
    n: 'V',
    title: 'Roteiro de Modelagem',
    slides: 'Aulas 04b, 05 e 06 aplicadas',
    sub: 'Método passo a passo para ler qualquer minimundo na prova e desenhar Casos de Uso (Q9) e Classes de Análise (Q10) sem decorar',
    vfTags: ['VF Q9 (3,0 pts)', 'VF Q10 (3,0 pts)'],
    sections: [
      { id: 'p-cdu', title: 'Passo a Passo: Do Minimundo ao Diagrama de Casos de Uso' },
      { id: 'p-abbott', title: 'Passo a Passo: Análise de Abbott até o Diagrama de Classes' },
      { id: 'p-escola', title: 'Exemplo Aplicado dos Slides: Escola de Ofícios ABC' },
      { id: 'p-checklist', title: 'Checklist de Verificação Antes de Entregar a Prova' },
    ],
  },
};

export const THEORY = {
  // =========================================================================
  // CAPÍTULO I — PARADIGMAS, OO E FUNDAMENTOS DE UML (Aulas 03a, 03b, 04a)
  // =========================================================================
  uml: `
<div class="toc-bar">
  <a href="#/uml/resumo" onclick="document.getElementById('u-paradigmas')?.scrollIntoView({behavior:'smooth'});return false;">Paradigmas</a>
  <a href="#/uml/resumo" onclick="document.getElementById('u-oo')?.scrollIntoView({behavior:'smooth'});return false;">Conceitos de OO</a>
  <a href="#/uml/resumo" onclick="document.getElementById('u-uml')?.scrollIntoView({behavior:'smooth'});return false;">UML &amp; Versão 2.5.1</a>
  <a href="#/uml/resumo" onclick="document.getElementById('u-diagramas')?.scrollIntoView({behavior:'smooth'});return false;">Estruturais × Comportamentais</a>
  <a href="#/uml/resumo" onclick="document.getElementById('u-mecanismos')?.scrollIntoView({behavior:'smooth'});return false;">Estereótipos &amp; Mecanismos</a>
</div>

<h2 id="u-paradigmas">1. Modelagem e Evolução dos Paradigmas (Aula 03a)</h2>
<p>Um <b>modelo</b> é uma simplificação da realidade construída para visualizar o sistema, especificar estrutura e comportamento, discutir alterações de requisitos com baixo custo e documentar decisões de engenharia. A modelagem evoluiu em três grandes paradigmas nos slides da disciplina:</p>

<div class="tbl-wrap"><table class="tbl">
  <tr><th>Paradigma</th><th>Foco Principal</th><th>Ferramentas / Técnicas Típicas</th></tr>
  <tr><td><b>Modelagem Estruturada</b> (1960/70)</td><td>Fluxos de dados e funções/processos; propõe separar modelo lógico e físico.</td><td><b>DFD</b> (Diagrama de Fluxo de Dados), Dicionário de Dados (DD), Português Estruturado, Tabelas e Árvores de Decisão.</td></tr>
  <tr><td><b>Modelagem Essencial</b> (1970/80)</td><td>Encontrar a essência do sistema sob hipótese de <i>tecnologia perfeita</i> (processador e container perfeitos); particionamento por eventos e modelagem de dados.</td><td>Modelo de Contexto/Escopo + Detalhamento por Eventos.</td></tr>
  <tr><td><b>Modelagem Orientada a Objetos</b> (1980/…)</td><td>Maior alinhamento com o mundo real: o domínio é visto como um conjunto de <b>objetos</b> com características, comportamentos e troca de mensagens.</td><td><b>UML</b> (Casos de Uso, Diagrama de Classes, Sequência, Estados, Atividades…).</td></tr>
</table></div>

<div class="pegadinha"><strong>✦ Por que isso importa na prova (VF Q1):</strong> A UML nasceu especificamente para modelar sistemas <b>Orientados a Objetos</b> — e <b>NÃO</b> sistemas desenvolvidos em programação estruturada (que historicamente usavam DFD, fluxogramas e dicionário de dados). Se uma questão disser que a UML se aplica à programação estruturada, essa afirmação é <b>falsa</b>.</div>

<h2 id="u-oo">2. Pilares da Orientação a Objetos (Aula 03b)</h2>
<p>A modelagem conceitual apoia-se em dois mecanismos — <b>Abstração</b> (capturar o essencial conforme o interesse do observador, descartando detalhes irrelevantes) e <b>Representação</b> — e em duas operações de abstração: <b>Classificação/Instanciação</b> (agrupar em categorias e criar instâncias) e <b>Generalização/Especialização</b> (abstrair superclasses a partir de subclasses).</p>

<div class="tbl-wrap"><table class="tbl">
  <tr><th>Conceito OO</th><th>Definição Essencial (para reconhecer sem decorar)</th><th>Exemplo dos Slides</th></tr>
  <tr><td><b>Objeto</b></td><td>Entidade dinâmica (instância) com limites nítidos, <b>estado interno</b> (valores das variáveis/atributos) e <b>comportamento</b> (métodos). Pode ser concreto (carro, livro) ou abstrato (conta corrente, venda).</td><td><code>leão : Animal</code> (instância com peso, altura e cor próprios).</td></tr>
  <tr><td><b>Classe</b></td><td><b>Molde / guia</b> para criação de objetos semelhantes. Define a estrutura dos <b>atributos</b> (características) e a implementação dos <b>métodos/operações</b> (comportamentos). Uma classe pode ter vários ou nenhum atributo/operação.</td><td><code>ContaBancária</code> (atributos: número, saldo; operações: creditar(), debitar()).</td></tr>
  <tr><td><b>Mensagem</b></td><td>Pedido de execução de um método enviado de um objeto A para um objeto B. Composta por 3 partes: <i>objeto destino</i>, <i>nome do método</i> e <i>parâmetros</i>.</td><td><code>contaX.creditar(valor)</code></td></tr>
  <tr><td><b>Ocultamento &amp; Encapsulamento</b></td><td>Esconder detalhes internos na parte privada e expor apenas a interface. <b>Encapsulamento</b>: acesso aos dados de um objeto ocorre <i>somente</i> por meio de seus métodos.</td><td>Atributo <code>-saldo</code> acessado apenas via <code>+consultarSaldo()</code>.</td></tr>
  <tr><td><b>Herança</b></td><td>Mecanismo para criar <b>subclasses</b> (mais especializadas) a partir de <b>superclasses</b> (mais genéricas), herdando atributos, operações e relacionamentos; pode adicionar ou redefinir operações.</td><td><code>Pessoa</code> → <code>Cliente</code>, <code>Empregado</code> → <code>Vendedor</code>.</td></tr>
  <tr><td><b>Polimorfismo</b></td><td>Capacidade de objetos de subclasses distintas responderem de formas diferentes a uma mesma mensagem (via herança + redefinição de métodos).</td><td><code>FiguraGeométrica.desenha()</code> age diferente em <code>Círculo</code> e <code>Quadrado</code>.</td></tr>
</table></div>

<h2 id="u-uml">3. O que é a UML, Origem e Evolução (Aula 04a)</h2>
<ul>
  <li><b>Definição:</b> <i>Unified Modeling Language</i> (Linguagem de Modelagem Unificada) — linguagem de modelagem <b>visual</b> para modelar sistemas <b>orientados a objetos</b>.</li>
  <li><b>Por que "Unificada"?</b> Resultou da união das três principais metodologias OO dos anos 1990 (os "Três Amigos"): <b>Grady Booch</b> (método Booch), <b>James Rumbaugh</b> (OMT) e <b>Ivar Jacobson</b> (OOSE / Objectory, criador dos Casos de Uso).</li>
  <li><b>Grande vantagem arquitetural:</b> a UML é <b>independente de linguagem de programação</b> (serve para Java, C++, Python, C#…) e <b>independente de processo de desenvolvimento</b> (funciona com RUP, Cascata, Incremental ou Ágil).</li>
  <li><b>Evolução e maturidade:</b> após mudanças estruturais profundas na virada para a <b>UML 2.0</b> (que consolidou 13–14 tipos de diagramas organizados em dois grandes grupos), a especificação atual mantida pela OMG é a <b>UML 2.5.1</b>, madura e estável.</li>
</ul>

<h2 id="u-diagramas">4. Diagramas Estruturais × Comportamentais e as 5 Visões</h2>
<p>Para raciocinar sobre qualquer diagrama UML na prova, guarde a pergunta-chave: <b>"este diagrama mostra uma fotografia estática de peças e ligações, ou mostra algo acontecendo ao longo do tempo?"</b></p>
${DIAGRAMS.umlTaxonomy()}

<div class="two-col">
  <div class="mini-card">
    <h4>Visão Estática (Estruturais)</h4>
    <p>Mostram a organização estrutural do sistema — uma <b>fotografia</b> de um instante ou do todo, sem representar a passagem do tempo. Exemplos: <b>Classes</b>, Objetos, Componentes, Implantação, Pacotes, Estrutura Composta.</p>
  </div>
  <div class="mini-card">
    <h4>Visão Dinâmica (Comportamentais)</h4>
    <p>Mostram como o sistema <b>evolui e interage ao longo do tempo</b>. Exemplos: <b>Casos de Uso</b>, Atividades, Máquina/Transição de Estados e os <b>Diagramas de Interação</b> (<b>Sequência</b> e Colaboração/Comunicação).</p>
  </div>
</div>

<div class="pegadinha"><strong>✦ Pegadinha clássica (VF Q2):</strong> Não caia na armadilha lexical da palavra "estrutura" na frase <i>"diagrama de sequência mostra a estrutura de uma cena"</i>! O <b>Diagrama de Sequência</b> pertence aos diagramas de <b>Interação</b>, que são <b>COMPORTAMENTAIS</b> (mostram mensagens trocadas na linha do tempo). O diagrama estrutural central da disciplina é o <b>Diagrama de Classes</b>.</div>

<h3>As 5 Visões de um Sistema pela UML (Aula 04a)</h3>
<div class="tbl-wrap"><table class="tbl">
  <tr><th>Visão</th><th>Foco</th><th>Diagrama Principal</th></tr>
  <tr><td><b>Visão de Casos de Uso</b></td><td>Ponto de vista <b>externo</b> (interações entre sistema e agentes externos). Criada primeiro; direciona todas as outras visões.</td><td>Casos de Uso (+ Interação, Estados, Atividades)</td></tr>
  <tr><td><b>Visão de Projeto</b></td><td>Suporte estrutural e comportamental às funcionalidades visíveis.</td><td><b>Classes</b>, Objetos, Interação, Estados, Atividades</td></tr>
  <tr><td><b>Visão de Implementação</b></td><td>Agrupamento de módulos (componentes e subsistemas) e controle de versões.</td><td>Componentes</td></tr>
  <tr><td><b>Visão de Implantação</b></td><td>Distribuição física do sistema em nós/hardware e suas conexões.</td><td>Implantação</td></tr>
  <tr><td><b>Visão de Processo</b></td><td>Concorrência (paralelismo), sincronização e desempenho.</td><td>Classes, Objetos, Interação, Estados, Atividades</td></tr>
</table></div>

<h2 id="u-mecanismos">5. Mecanismos Gerais de Extensão da UML (Aula 04a)</h2>
<p>A UML possui quatro mecanismos gerais que podem ser aplicados em qualquer diagrama para enriquecer ou restringir sua semântica:</p>
<div class="tbl-wrap"><table class="tbl">
  <tr><th>Mecanismo</th><th>Para que serve</th><th>Notação / Tipos</th></tr>
  <tr><td><b>Estereótipos</b></td><td>Estendem/enriquecem a <b>semântica</b> de um elemento. Podem ser <b>padronizados</b> pela UML (ex.: <code>«include»</code>, <code>«extend»</code>) ou <b>criados pelo próprio usuário</b> (ex.: <code>«fronteira»</code>, <code>«sistema»</code>).</td><td>Dois tipos: <b>gráfico</b> (ícone representativo) ou <b>de rótulo</b> (<code>«nome»</code> / <code>&lt;&lt;nome&gt;&gt;</code>).</td></tr>
  <tr><td><b>Notas explicativas</b></td><td>Comentam ou esclarecem partes de um diagrama em texto livre ou expressão formal (OCL).</td><td>Retângulo com canto dobrado ligado por linha tracejada.</td></tr>
  <tr><td><b>Etiquetas (Tagged Values)</b></td><td>Adicionam novas propriedades além das predefinidas aos elementos.</td><td><code>{ tag = valor }</code>, <code>{ tag1 = v1, tag2 = v2 }</code> ou <code>{ tag }</code>.</td></tr>
  <tr><td><b>Restrições</b></td><td>Alteram ou restringem a semântica natural sobre valores/elementos (ex.: <code>{incompleta, sobreposta}</code> ou expressões em OCL).</td><td>Expressão entre chaves <code>{ ... }</code> junto ao elemento ou relação.</td></tr>
</table></div>
`,

  // =========================================================================
  // CAPÍTULO II — MODELO E DIAGRAMA DE CASOS DE USO (Aula 04b)
  // =========================================================================
  cdu: `
<div class="toc-bar">
  <a href="#/cdu/resumo" onclick="document.getElementById('c-modelo')?.scrollIntoView({behavior:'smooth'});return false;">Modelo × Diagrama</a>
  <a href="#/cdu/resumo" onclick="document.getElementById('c-cdu')?.scrollIntoView({behavior:'smooth'});return false;">Caso de Uso &amp; Abstração</a>
  <a href="#/cdu/resumo" onclick="document.getElementById('c-atores')?.scrollIntoView({behavior:'smooth'});return false;">Atores</a>
  <a href="#/cdu/resumo" onclick="document.getElementById('c-relacoes')?.scrollIntoView({behavior:'smooth'});return false;">Include × Extend × Gen.</a>
  <a href="#/cdu/resumo" onclick="document.getElementById('c-granularidade')?.scrollIntoView({behavior:'smooth'});return false;">Granularidade</a>
</div>

<h2 id="c-modelo">1. Modelo de Casos de Uso × Diagrama de Casos de Uso</h2>
<p>Idealizada por <b>Ivar Jacobson</b> na década de 1970 (método Objectory) e incorporada à UML, a técnica de Casos de Uso modela os <b>requisitos funcionais</b> sob a <b>perspectiva externa</b> do sistema (caixa-preta: <i>quem faz o quê</i> com o sistema, sem mostrar como o sistema trabalha por dentro).</p>

<div class="formula">
  <b>Modelo de Casos de Uso</b> &nbsp;=&nbsp; <b>Diagrama de Casos de Uso</b> (visão gráfica) &nbsp;+&nbsp; <b>Descrição / Especificação dos Casos de Uso</b> (visão textual)
</div>

<p>Não confunda o todo com a parte: o diagrama mostra o mapa de funcionalidades e atores, mas sozinho não explica passo a passo o que acontece; por isso o <b>modelo</b> reúne o diagrama e as especificações textuais.</p>

<div class="pegadinha"><strong>✦ Pegadinha de prova (VF Q3c × Slide 2 da Aula 04b):</strong> Leia com atenção o que diz o slide inicial da Aula 04b sobre a composição do Diagrama de Casos de Uso:<br>
• <i>Casos de uso</i><br>
• <i>Atores</i><br>
• <i>Relacionamentos</i>: <b>Entre atores e casos de uso</b> e <b>Entre casos de uso</b>.<br>
Na prova do professor, uma alternativa que afirma genericamente que os relacionamentos do diagrama podem ser <i>"entre atores, entre atores e casos de uso, entre casos de uso"</i> foi considerada <b>INCORRETA</b>! Por quê? Porque atores <b>não se associam entre si</b> dentro do sistema (interações entre pessoas fora do sistema não entram no diagrama; a única relação especial prevista entre atores posteriormente é a <i>generalização</i> de papéis, apenas para reuso). Nas objetivas, se as outras 3 alternativas (estereótipos, composição do modelo e sistema externo como ator) forem verdadeiras, esta é a pegadinha!</div>

<h2 id="c-cdu">2. Caso de Uso, Grau de Abstração e Cenário</h2>
<ul>
  <li><b>Caso de Uso:</b> especificação de uma <b>sequência completa</b> (relato fim a fim) de interações entre o sistema e um ou mais agentes externos, produzindo um resultado de valor observável. Graficamente: uma <b>elipse</b> com nome (verbo no infinitivo + objeto, ex.: <i>Marcar consulta</i>).</li>
  <li><b>Nível de detalhamento:</b> pode ser <i>alto nível</i> (resumo sem detalhes) ou <i>detalhado</i> (fluxo completo de interações).</li>
  <li><b>Grau de abstração:</b>
    <ul>
      <li><b>Essencial (abstrato):</b> não menciona tecnologia de implementação.</li>
      <li><b>Real (concreto):</b> cita detalhes tecnológicos (biometria, tela web, leitor de cartão…).</li>
      <li><b>Regra Prática dos 100 Anos:</b> se a narrativa do caso de uso fizesse sentido há 100 anos e continuar fazendo daqui a 100 anos, ele é <b>essencial</b>.</li>
    </ul>
  </li>
  <li><b>Cenário:</b> é uma <b>instância</b> (uma realização específica) de um caso de uso. Um único caso de uso gera vários cenários possíveis (um cenário de sucesso, um cenário de saldo insuficiente, um cenário de desistência…).</li>
</ul>

<h2 id="c-atores">3. Atores: Papéis e Tipos</h2>
<p>Um <b>ator</b> é qualquer <b>elemento externo</b> que interage (troca informações) com o sistema. Atores ficam sempre <b>fora</b> da fronteira do sistema (retângulo).</p>
<ul>
  <li><b>Ator representa um PAPEL, não uma pessoa específica:</b> o mesmo indivíduo pode ser <i>Cliente</i> (quando saca dinheiro) e <i>Funcionário</i> (quando faz manutenção do caixa). Nomeie pelo papel, nunca pelo nome próprio.</li>
  <li><b>Quem pode ser ator?</b> (4 categorias dos slides):
    <ol>
      <li><b>Pessoas</b> (Cliente, Secretária, Veterinário, Gerente);</li>
      <li><b>Organizações</b> (Empresa Fornecedora, Receita Federal, Administradora de Cartões);</li>
      <li><b>Outros sistemas externos</b> (Sistema de Pagamento, Sistema de Cobrança, Cadastro Institucional) — <i>cobrado diretamente na VF Q3d e na Q9!</i>;</li>
      <li><b>Equipamentos / hardware externo</b> (Leitor de Código de Barras, Sensor).</li>
    </ol>
  </li>
  <li><b>Ator Primário × Secundário:</b>
    <ul>
      <li><b>Primário:</b> inicia a sequência de interações do caso de uso (costuma ser desenhado à <b>esquerda</b>).</li>
      <li><b>Secundário:</b> auxilia, supervisiona, opera ou é acionado pelo sistema para concluir o caso de uso (costuma ser desenhado à <b>direita</b> — ex.: <i>Sistema de Pagamento</i>).</li>
    </ul>
  </li>
</ul>

<h2 id="c-relacoes">4. Relacionamentos: Associação, Generalização, Inclusão e Extensão</h2>
<p>Este é o ponto que mais garante acerto tanto na objetiva (<b>Q4</b>) quanto no desenho prático (<b>Q9</b>). Em vez de decorar a seta no susto, entenda a <b>dependência lógica</b>: quem aponta depende ou conhece quem recebe a seta!</p>
${DIAGRAMS.useCaseRelations()}

<div class="tbl-wrap"><table class="tbl">
  <tr><th>Relacionamento</th><th>Entre quem?</th><th>Notação e Sentido da Seta</th><th>Quando usar / Regra de Completude</th></tr>
  <tr><td><b>Associação</b></td><td>Ator — Caso de Uso</td><td>Linha contínua simples (sem seta)</td><td>Indica comunicação/troca de dados entre o ator e a funcionalidade.</td></tr>
  <tr><td><b>Inclusão</b><br><code>«include»</code></td><td>Caso de Uso → Caso de Uso</td><td>Linha tracejada + seta aberta:<br><b>Base (origem) → Incluído</b></td><td>O incluído é <b>OBRIGATÓRIO</b> (sempre executa). O caso base <b>NÃO é completo por si só</b>. Analogia: chamada de sub-rotina comum.</td></tr>
  <tr><td><b>Extensão</b><br><code>«extend»</code></td><td>Caso de Uso → Caso de Uso</td><td>Linha tracejada + seta aberta:<br><b>Extensor (opcional) → Base (estendido)</b></td><td>O extensor é <b>OPCIONAL / CONDICIONAL</b> (só ocorre sob condição ou escolha do ator). O caso base <b>É COMPLETO por si só</b> e não depende do extensor!</td></tr>
  <tr><td><b>Generalização</b></td><td>Ator → Ator<br>ou CdU → CdU</td><td>Linha sólida + triângulo vazio:<br><b>Herdeiro → Mais Geral</b></td><td>Reuso por herança: o ator/CdU especializado herda tudo do geral e pode acrescentar ou especializar comportamentos.</td></tr>
</table></div>

<div class="pegadinha"><strong>✦ Macete infalível para NUNCA errar a seta (VF Q4):</strong><br>
• Em <code>«include»</code>: <i>"Base <b>precisa</b> do Incluído"</i> → Base aponta para o Incluído (<code>Base --«include»--&gt; Incluído</code>).<br>
• Em <code>«extend»</code>: <i>"Base vive sozinho; é o Extensor quem <b>se enxerta</b> no Base quando a condição acontece"</i> → Extensor aponta para o Base (<code>Extensor --«extend»--&gt; Base</code>).<br>
Na VF Q4d, dizer que a seta da extensão vai <i>"do caso de uso de origem para o estendido"</i> está invertido!</div>

<h2 id="c-granularidade">5. Granularidade: Pense Simples, mas Completo</h2>
<p>Nos slides (Minimundo <i>Escola de Ofícios</i>) e na própria dica da Questão 9 da VF, o professor insiste em um erro muito comum de alunos: <b>explodir o diagrama em casos de uso minúsculos</b>.</p>
<ul>
  <li><b>Agrupe operações de cadastro (CRUD):</b> incluir, alterar, excluir e consultar dados de uma entidade viram <b>um único caso de uso</b> <code>Manter &lt;Entidade&gt;</code> (ou <code>Manter Cadastros</code> / <code>Atualizar Cadastro</code>), e os quatro caminhos ficam nos <i>fluxos alternativos</i> da especificação!</li>
  <li><b>Passos de um mesmo fluxo não precisam virar elipses separadas</b>, a menos que: (a) sejam reutilizados por mais de um caso de uso (<code>«include»</code>), (b) representem uma parte obrigatória bem destacada, ou (c) sejam opcionais/condicionais que podem ou não ocorrer (<code>«extend»</code>, como <i>Solicitar Exames</i> ou <i>Cadastrar Cliente</i> caso ainda não tenha cadastro).</li>
</ul>
`,

  // =========================================================================
  // CAPÍTULO III — DESCRIÇÃO DETALHADA DE CASOS DE USO (Aula 05)
  // =========================================================================
  espec: `
<div class="toc-bar">
  <a href="#/espec/resumo" onclick="document.getElementById('e-estrutura')?.scrollIntoView({behavior:'smooth'});return false;">Estrutura</a>
  <a href="#/espec/resumo" onclick="document.getElementById('e-prepos')?.scrollIntoView({behavior:'smooth'});return false;">Pré &amp; Pós-condições</a>
  <a href="#/espec/resumo" onclick="document.getElementById('e-basico')?.scrollIntoView({behavior:'smooth'});return false;">Fluxo Básico</a>
  <a href="#/espec/resumo" onclick="document.getElementById('e-alt')?.scrollIntoView({behavior:'smooth'});return false;">Alternativos &amp; Exceções</a>
  <a href="#/espec/resumo" onclick="document.getElementById('e-inc-ext')?.scrollIntoView({behavior:'smooth'});return false;">Include/Extend no Texto</a>
</div>

<h2 id="e-estrutura">1. Anatomia da Especificação Textual de Caso de Uso</h2>
<p>A <b>Descrição Detalhada</b> (ou <b>Especificação</b>) de Casos de Uso é o documento textual que complementa o diagrama, detalhando os atores, condições, fluxos de interação e regras para tornar clara a dinâmica de cada funcionalidade.</p>
${DIAGRAMS.useCaseSpecFlow()}

<div class="tbl-wrap"><table class="tbl">
  <tr><th>Seção</th><th>Papel na Especificação</th></tr>
  <tr><td><b>Nome e Identificador</b></td><td>Nome único (ex.: <i>Manter Usuário da Biblioteca</i>) + código para rastreabilidade (<code>UC-01</code>, <code>CSU01</code>).</td></tr>
  <tr><td><b>Sumário</b></td><td>Resumo breve da funcionalidade (no máximo duas frases).</td></tr>
  <tr><td><b>Ator Primário / Secundários</b></td><td>Quem dispara o caso de uso e quem participa como suporte/externo.</td></tr>
  <tr><td><b>Pré-condições</b></td><td>Estado obrigatório verdadeiro para iniciar o caso de uso.</td></tr>
  <tr><td><b>Fluxo Básico (Principal)</b></td><td>Narrativa do cenário ideal ("caminho feliz").</td></tr>
  <tr><td><b>Fluxos Alternativos e de Exceção</b></td><td>Desvios válidos da rota normal e tratamento de erros/operações inválidas.</td></tr>
  <tr><td><b>Pós-condições</b></td><td>Estado do sistema alcançado ao final de cada fluxo que encerra o caso de uso.</td></tr>
  <tr><td><b>Informações Complementares / Regras de Negócio / Extensões / Outros Requisitos</b></td><td>Definições de dados (evitando prolixidade nos passos), referência cruzada às regras (<code>R3</code>, <code>R8</code>), pontos de extensão (<code>«extend»</code>) e RNFs aplicáveis.</td></tr>
</table></div>

<h2 id="e-prepos">2. Pré-condições e Pós-condições</h2>
<div class="two-col">
  <div class="mini-card">
    <h4>Pré-condições (Entrada)</h4>
    <ul>
      <li>Condições obrigatórias cujo estado deve ser <b>verdadeiro</b> para que o fluxo possa ser iniciado.</li>
      <li>Devem ser expressas em termos do <b>estado do sistema</b>, e <b>não</b> da execução de outro caso de uso:<br>
        ✓ <i>"Cliente foi autenticado pelo sistema."</i><br>
        ✗ <i>"Caso de uso Abrir Caixa foi executado."</i></li>
      <li>Nem todo caso de uso precisa ter pré-condição; se uma vale para quase todos, vai para a <i>especificação suplementar</i>.</li>
    </ul>
  </div>
  <div class="mini-card">
    <h4>Pós-condições (Saída)</h4>
    <ul>
      <li>Respondem <i>"quais são os resultados/estados esperados?"</i> (enquanto os fluxos respondem <i>"como gerá-los?"</i>).</li>
      <li>Cada fluxo que <b>termina</b> o caso de uso (básico e alternativos terminais) deve ter pós-condição específica.</li>
      <li>Um fluxo de exceção que <b>retorna</b> ao fluxo básico termina pelas pós-condições do fluxo básico (não exige pós-condição própria).</li>
    </ul>
  </div>
</div>

<h2 id="e-basico">3. Fluxo Básico (Principal) e Diretrizes de Redação</h2>
<p>O <b>fluxo básico</b> (ou fluxo principal) descreve a narrativa de interações entre atores e sistema no <b>"caminho feliz"</b> — quando tudo ocorre normalmente e o objetivo é concluído com sucesso. Estrutura padrão: <i>"Este caso de uso começa quando…"</i> → passos numerados (entradas do ator, respostas externas, atualizações internas de memória, validações do sistema) → <i>"…e o caso de uso termina."</i></p>

<h3>Diretrizes essenciais dos slides (como redigir bem)</h3>
<ul>
  <li><b>Voz ativa e tempo presente</b>, indicando explicitamente <b>quem</b> age (<i>"Cliente informa produto e quantidade"</i>, nunca <i>"Obter produto"</i>).</li>
  <li><b>Foco na intenção, nunca em elementos concretos de interface (UI):</b> proibido citar <i>clicar, botão, listbox, checkbox, janela popup, menu</i>!<br>
  ✗ <i>"Usuário digita nome, seleciona cidade no listbox e clica OK."</i> → ✓ <i>"Usuário informa nome e endereço."</i></li>
  <li><b>Explícito quanto às informações trocadas</b>, mas sem poluir o fluxo com tabelas de banco, algoritmos internos ou regras extensas (use <i>Informações Complementares</i>, <i>Glossário</i> e referências a <i>Regras de Negócio</i>).</li>
  <li><b>Não quebrar (explodir)</b> o caso de uso em casos de uso menores sem necessidade.</li>
</ul>

<h2 id="e-alt">4. Fluxos Alternativos e Fluxos de Exceção</h2>
<p>Um <b>fluxo alternativo</b> narra um cenário diferente do caminho normal — um desvio de rota a partir de um passo (ou faixa de passos) do fluxo básico ou até de outro fluxo alternativo. Já o <b>fluxo de exceção</b> trata algo inesperado ou inválido (ex.: erro na quantidade, dados inválidos).</p>
<ul>
  <li><b>Todo fluxo alternativo deve especificar 4 itens:</b> (1) <b>Título</b> estilo <i>manchete de jornal</i> (ex.: <code>CLIENTE DESISTE DA COMPRA</code>); (2) <b>Ponto de início + condição de desvio</b>; (3) <b>Sequência de interações</b>; (4) <b>Desfecho</b> (volta ao ponto de referência / outro passo, ou encerra o caso de uso).</li>
  <li><b>Quantos fluxos alternativos um caso de uso pode ter?</b> <b>QUANTOS FOREM NECESSÁRIOS (vários!)</b>. O próprio exemplo da Aula 05 (<code>UC-01 Manter Usuário da Biblioteca</code>) possui <b>4 fluxos alternativos</b> (Incluir, Excluir, Alterar e Consultar) ligados ao passo 3 do fluxo principal!</li>
</ul>

<div class="pegadinha"><strong>✦ Pegadinha de prova (VF Q5d):</strong> Se uma afirmação disser que o fluxo alternativo, <i>"por ser exceção, deve ser único para não aumentar a complexidade"</i>, ela é <b>duplamente falsa</b>! Primeiro porque um caso de uso pode (e costuma) ter <b>vários</b> fluxos alternativos; segundo porque um fluxo alternativo pode representar uma variação normal/válida do negócio (como escolher forma de pagamento ou optar por alterar em vez de incluir), e não apenas uma exceção.</div>

<h2 id="e-inc-ext">5. Inclusão, Extensão e Regras de Negócio na Especificação</h2>
<div class="tbl-wrap"><table class="tbl">
  <tr><th>Elemento</th><th>Onde entra na Especificação Textual do Caso Base</th></tr>
  <tr><td><b>Inclusão (<code>«include»</code>)</b></td><td>Referenciada <b>diretamente no Fluxo Básico</b> no passo em que ocorre (ex.: <code>X. Incluir Baixa no Estoque</code>), porque é obrigatória. O caso incluído tem sua própria especificação normal.</td></tr>
  <tr><td><b>Extensão (<code>«extend»</code>)</b></td><td>Referenciada na seção <b>Extensões</b> (fora do fluxo básico, pois o caso base é completo por si só!), indicando o passo e a condição (ex.: <i>"No passo X, se valor &gt; R$ 5.000, execute Autorizar Saque"</i>).</td></tr>
  <tr><td><b>Regras de Negócio</b></td><td>Referência cruzada no passo (ex.: <code>(R3)</code>, <code>(R8)</code>) apontando para a seção <i>Regras de Negócio</i> ou repositório externo de regras (validações, restrições, cálculos).</td></tr>
</table></div>
`,

  // =========================================================================
  // CAPÍTULO IV — MODELO E DIAGRAMA DE CLASSES DE ANÁLISE (Aula 06)
  // =========================================================================
  classes: `
<div class="toc-bar">
  <a href="#/classes/resumo" onclick="document.getElementById('cl-niveis')?.scrollIntoView({behavior:'smooth'});return false;">Níveis &amp; BD Conceitual</a>
  <a href="#/classes/resumo" onclick="document.getElementById('cl-notacao')?.scrollIntoView({behavior:'smooth'});return false;">Notação da Classe</a>
  <a href="#/classes/resumo" onclick="document.getElementById('cl-assoc')?.scrollIntoView({behavior:'smooth'});return false;">Associações &amp; Multiplicidade</a>
  <a href="#/classes/resumo" onclick="document.getElementById('cl-especiais')?.scrollIntoView({behavior:'smooth'});return false;">Agregação × Composição</a>
  <a href="#/classes/resumo" onclick="document.getElementById('cl-heranca')?.scrollIntoView({behavior:'smooth'});return false;">Generalização &amp; Herança</a>
</div>

<h2 id="cl-niveis">1. Perspectiva Interna e os 3 Níveis do Modelo de Classes</h2>
<p>Enquanto Casos de Uso mostram a perspectiva <b>externa</b>, o <b>Modelo de Classes</b> (Diagrama de Classes + Descrição Textual) modela a perspectiva <b>interna estrutural estática</b> do sistema OO: quais classes existem e como se relacionam para sustentar as funcionalidades. A UML evolui esse modelo em <b>três níveis sucessivos</b>:</p>

<div class="tbl-wrap"><table class="tbl">
  <tr><th>Nível</th><th>Foco</th><th>O que contém / O que NÃO contém</th></tr>
  <tr class="hl"><td><b>1. Análise</b> (foco da VF!)</td><td><b>Domínio do negócio / mundo real</b> (ideias, coisas e conceitos).</td><td>Apenas classes de negócio, atributos conceituais, operações de alto nível e associações. <b>NÃO</b> contém tipos de linguagem de programação (<code>String</code>, <code>int</code>) nem modificadores de acesso/visibilidade (<code>+</code>, <code>-</code>, <code>#</code>).</td></tr>
  <tr><td><b>2. Projeto (Especificação)</b></td><td>Arquitetura e software.</td><td>Acrescenta classes de interface com agentes externos, classes de controle, tipos abstratos, assinaturas e visibilidade.</td></tr>
  <tr><td><b>3. Implementação</b></td><td>Código-fonte concreto.</td><td>Classes específicas da linguagem escolhida (Java, C++, Python…), tipos concretos e bibliotecas.</td></tr>
</table></div>

<div class="pegadinha"><strong>✦ Pegadinha de prova (VF Q6c):</strong> Em comparação com projeto de banco de dados, a qual nível corresponde o <b>Modelo de Classes de Análise</b>? Ao <b>MODELO CONCEITUAL</b> do banco de dados (organização lógica/conceitual das informações que persistirão) — e <b>NUNCA ao modelo físico</b> (que depende de SGBD, tipos SQL, chaves físicas e armazenamento)!</div>

<h2 id="cl-notacao">2. Elementos Básicos e Notação de Classe</h2>
<p>Os <b>três elementos básicos</b> do Diagrama de Classes de Análise são: (1) <b>Classes</b> (com seus atributos = características/informações armazenadas e operações/métodos = ações/comportamento), (2) <b>Associações</b> entre classes e (3) <b>Generalizações / Especializações</b>.</p>
${DIAGRAMS.classNotation()}

<div class="pegadinha"><strong>✦ Pegadinha de prova (VF Q7d):</strong> A caixa da classe tem <b>NO MÁXIMO</b> três compartimentos — eles <b>NÃO são todos obrigatórios</b>! Apenas o compartimento superior (<b>Nome da Classe</b>) é obrigatório; as listas de atributos e de operações podem ser exibidas ou omitidas conforme o nível de abstração desejado (e uma classe pode até não ter atributos ou não ter operações).</div>

<h2 id="cl-assoc">3. Associações, Multiplicidade, Conectividade e Participação</h2>
<p>Uma <b>associação</b> (linha contínua entre classes) representa ligações possíveis entre <b>objetos</b> das classes durante a execução do sistema.</p>

<div class="pegadinha"><strong>✦ Pegadinha de prova (VF Q8a):</strong> As classes de um diagrama <b>NÃO precisam estar todas conectadas a todas as outras</b>! Você só traça associações que correspondam a relações reais do domínio (do minimundo). Forçar ligações artificiais para "toda classe alcançar toda classe" não aumenta coesão — pelo contrário, gera <b>alto acoplamento</b> e polui o modelo. (<i>Coesão</i> é interna à classe: cada classe cuidar bem da sua própria responsabilidade.)</div>

<ul>
  <li><b>Multiplicidade:</b> define os limites <i>inferior..superior</i> de objetos de uma classe ligados a <b>um</b> objeto da outra. Toda associação possui <b>duas multiplicidades</b> (uma em cada extremo).</li>
  <li><b>Notações padrão:</b> <code>1</code> (ou <code>1..1</code> = apenas um), <code>0..1</code> (zero ou um), <code>0..*</code> ou <code>*</code> (zero ou muitos), <code>1..*</code> (um ou muitos), <code>li..ls</code> (intervalo específico, ex.: <code>2..6</code>).</li>
  <li><b>Conectividade:</b> tipo resultante das multiplicidades máximas nos dois extremos — <b>1:1</b> (<code>0..1</code>/<code>1</code> com <code>0..1</code>/<code>1</code>), <b>1:N</b> (<code>0..1</code>/<code>1</code> com <code>*</code>/<code>1..*</code>/<code>0..*</code>) ou <b>N:M</b> (muitos dos dois lados).</li>
  <li><b>Participação:</b> olha o limite <b>mínimo</b> da multiplicidade:
    <ul>
      <li>Mínimo <b>= 1</b> (ou &gt; 0) → <b>Participação obrigatória</b>;</li>
      <li>Mínimo <b>= 0</b> → <b>Participação opcional</b>.</li>
    </ul>
  </li>
  <li><b>Recursos de clareza semântica (3 recursos UML):</b> <b>Nome da associação</b> (verbo, ex.: <i>realiza</i>, <i>possui</i>, <i>gera</i>), <b>Direção de leitura</b> (triângulo preenchido <code>▶</code> ou <code>◀</code> indicando em que sentido ler o verbo) e <b>Papéis</b> (rótulos nas extremidades, ex.: <i>contratante</i> / <i>contratado</i>).</li>
</ul>

<h2 id="cl-especiais">4. Agregação × Composição e Associações Especiais</h2>
${DIAGRAMS.classRelations()}

<div class="tbl-wrap"><table class="tbl">
  <tr><th>Tipo</th><th>Notação</th><th>Semântica / Ciclo de Vida</th><th>Exemplo dos Slides</th></tr>
  <tr><td><b>Agregação</b></td><td>Losango <b>vazio</b> (◇) junto ao <b>todo</b></td><td>Relação <b>todo-parte fraca</b>. Partes são criadas e destruídas <b>independentemente</b> do todo e podem ser compartilhadas por vários todos. Destruir o todo não destrói a parte.</td><td><code>Equipe ◇— Jogador</code><br><code>Associação ◇— Afiliada</code></td></tr>
  <tr><td><b>Composição</b></td><td>Losango <b>preenchido</b> (◆) junto ao <b>todo</b></td><td>Relação <b>todo-parte forte</b>. Cada parte pertence a um <b>único todo</b>; partes são criadas/destruídas com o todo (dependência existencial forte).</td><td><code>Pedido ◆— ItemPedido</code><br><code>Capítulo ◆— Seção ◆— Parágrafo</code></td></tr>
  <tr><td><b>Classe Associativa</b></td><td>Classe ligada por linha tracejada à linha da associação</td><td>Usada quando é preciso armazenar atributos/operações sobre a <b>própria ligação</b> entre duas classes.</td><td><code>Pessoa *—* Empresa</code> + classe associativa <code>Emprego</code> (salário, dataContratação).</td></tr>
  <tr><td><b>Associação n-ária (Ternária)</b></td><td>Losango central conectando n linhas</td><td>Associa simultaneamente objetos de 3 (ou mais) classes.</td><td>Professor + Disciplina + Turma.</td></tr>
  <tr><td><b>Associação Reflexiva</b></td><td>Linha ligando a classe a ela mesma</td><td>Indica que <b>objetos distintos da mesma classe</b> se relacionam entre si (use <b>papéis</b> para eliminar ambiguidade!).</td><td><code>Empregado</code> (<code>supervisor 1</code> — <code>supervisionado *</code>).</td></tr>
</table></div>

<h2 id="cl-heranca">5. Generalização, Restrições, Herança Múltipla e Papel × Subclasse</h2>
<ul>
  <li><b>Generalização × Associação:</b> associação relaciona <b>objetos</b> ("Gerentes chefiam Departamentos"); generalização relaciona <b>classes</b> ("Gerentes <i>são tipos especiais de</i> Funcionários"). Notação: linha sólida com <b>triângulo vazio</b> apontando para a <b>superclasse</b>.</li>
  <li><b>O que é herdado?</b> Atributos, operações <b>e associações</b> da superclasse. Propriedades hierárquicas: <b>transitividade</b> (herda de todos os ancestrais) e <b>assimetria</b> (proibido formar ciclos). Evite hierarquias profundas (&gt; 3 níveis).</li>
  <li><b>Restrições predefinidas sobre Generalização (entre chaves <code>{ ... }</code>):</b>
    <ul>
      <li><b>Completude:</b> <code>completa</code> (não existem outros subtipos além dos mostrados, ex.: <i>Indivíduo → Homem / Mulher</i>) × <code>incompleta</code> (podem existir outros subtipos não modelados, ex.: <i>Pessoa → Cliente / Veterinário</i> — há secretárias, fornecedores…).</li>
      <li><b>Disjunção:</b> <code>disjunta</code> (um objeto pertence a no máximo uma subclasse, ex.: <i>Círculo / Quadrado</i>) × <code>sobreposta</code> (um mesmo objeto pode acumular mais de uma subclasse ao mesmo tempo, ex.: <i>Nadador / Corredor</i>, ou um <i>Veterinário</i> que também é <i>Cliente</i> da clínica!).</li>
    </ul>
  </li>
  <li><b>Herança Múltipla:</b> ocorre quando uma subclasse possui <b>mais de uma superclasse</b> (ex.: <code>CarroAnfíbio</code> herda de <code>Carro</code> e <code>Barco</code>). Está prevista na teoria de OO e na UML, mas <b>deve ser evitada</b> (dificulta entendimento) e <b>apenas algumas linguagens como C++</b> a implementam diretamente (Java e Smalltalk não suportam herança múltipla de classes).</li>
  <li><b>Papel × Subclasse (dica de ouro da Aula 06):</b> não crie subclasse para algo que é apenas um <b>papel temporário ou contextual em uma associação</b>! Exemplo dos slides: em vez de criar subclasse <code>Morador</code> herdando de <code>Pessoa</code> só para ligá-la a <code>Edifício</code>, ligue <code>Pessoa</code> diretamente a <code>Edifício</code> com o papel <code>morador</code>. Só crie subclasse quando houver atributos, comportamentos ou relacionamentos próprios relevantes.</li>
</ul>
`,

  // =========================================================================
  // CAPÍTULO V — ROTEIRO PRÁTICO DE MODELAGEM (Q9 e Q10 sem decorar)
  // =========================================================================
  pratica: `
<div class="toc-bar">
  <a href="#/pratica/resumo" onclick="document.getElementById('p-cdu')?.scrollIntoView({behavior:'smooth'});return false;">Roteiro Q9 (Casos de Uso)</a>
  <a href="#/pratica/resumo" onclick="document.getElementById('p-abbott')?.scrollIntoView({behavior:'smooth'});return false;">Roteiro Q10 (Classes)</a>
  <a href="#/pratica/resumo" onclick="document.getElementById('p-escola')?.scrollIntoView({behavior:'smooth'});return false;">Exemplo: Escola de Ofícios</a>
  <a href="#/pratica/resumo" onclick="document.getElementById('p-checklist')?.scrollIntoView({behavior:'smooth'});return false;">Checklist de Prova</a>
</div>

<h2 id="p-cdu">1. Roteiro em 5 Passos: Do Minimundo ao Diagrama de Casos de Uso (Q9)</h2>
<p>Para desenhar um Diagrama de Casos de Uso nota máxima a partir de <b>qualquer</b> minimundo, sem precisar memorizar o desenho:</p>
<ol>
  <li><b>Desenhe a fronteira do sistema:</b> um retângulo grande com o nome do sistema no topo. Tudo que o sistema <i>faz</i> fica dentro; quem <i>interage</i> fica fora.</li>
  <li><b>Liste todos os atores externos (sublinhando papéis e sistemas no enunciado):</b>
    <ul>
      <li>Pessoas/cargos citados (ex.: Cliente, Secretária, Veterinário, Atendente, Chefia);</li>
      <li>Sistemas externos implícitos ou explícitos (ex.: se há pagamento, existe um <code>«sistema» Sistema de Pagamento</code>; se usa login corporativo, um <code>«sistema» Cadastro Institucional</code>).</li>
      <li>Posicione atores primários (que iniciam as ações principais) à <b>esquerda</b> e secundários/sistemas à <b>direita</b>.</li>
    </ul>
  </li>
  <li><b>Extraia os casos de uso pelos verbos de valor (respeitando a granularidade!):</b>
    <ul>
      <li>Cada grande serviço observável vira uma elipse com verbo no infinitivo (ex.: <i>Marcar consulta</i>, <i>Realizar consulta</i>, <i>Realizar pagamento</i>).</li>
      <li>Operações repetitivas de cadastro ("incluir, alterar, excluir, consultar" ou "manter atualizados") devem ser consolidadas em <b>Manter / Atualizar Cadastro</b> para não explodir o diagrama (lembre da dica da VF: chegar perto de 10 casos de uso num sistema pequeno costuma indicar excesso de granularidade!).</li>
    </ul>
  </li>
  <li><b>Identifique <code>«include»</code> (sempre acontece) e <code>«extend»</code> (só acontece às vezes):</b>
    <ul>
      <li>Leia os conectores do texto! Expressões como <i>"<b>a cada sessão</b> gera-se…", "<b>deve</b> informar…"</i> apontam para parte obrigatória → ou fica dentro do fluxo do caso base, ou vira <code>«include»</code> (<b>seta saindo do Base → Incluído</b>).</li>
      <li>Expressões como <i>"<b>caso não sejam</b> cadastrados…", "<b>pode</b> solicitar exames…"</i> apontam para comportamento condicional/opcional → <code>«extend»</code> (<b>seta entrando no Base ← Extensor</b>)!</li>
    </ul>
  </li>
  <li><b>Ligue cada ator apenas aos casos de uso com os quais ele interage diretamente:</b> linhas simples sem seta (nunca ligue ator a ator com linha simples; só use seta de triângulo vazio se um ator herdar todos os casos de uso de outro).</li>
</ol>

<h2 id="p-abbott">2. Roteiro em 5 Passos: Do Minimundo ao Diagrama de Classes de Análise (Q10)</h2>
<p>Os slides da Aula 06 recomendam duas técnicas complementares para sair do zero: <b>Análise Textual de Abbott</b> e <b>Análise de Casos de Uso</b>.</p>
<ol>
  <li><b>Identifique os substantivos do minimundo (Técnica de Abbott):</b>
    <ul>
      <li>Destaque todos os substantivos e locuções nominais do texto e elimine sinônimos e plurais (ex.: "sessão de consulta" e "seção" = <code>Consulta</code>; "médico" e "veterinário" = <code>Veterinário</code>).</li>
      <li>Classifique cada termo restante em uma de três gavetas:
        <br>• <b>Classe de fato</b> (entidade com dados próprios que precisa persistir: <code>Cliente</code>, <code>Animal</code>, <code>Veterinário</code>, <code>Consulta</code>, <code>Exame</code>, <code>Conta</code>);
        <br>• <b>Atributo</b> de uma classe (ex.: <i>sintomas</i>, <i>diagnóstico</i>, <i>histórico</i>, <i>data</i>, <i>valor</i>);
        <br>• <b>Irrelevante / fora do escopo</b> (ex.: <i>clínica</i> quando há só uma clínica no sistema, ou <i>secretária</i> se não precisamos guardar dados cadastrais sobre ela além do papel de usuária — ou então ela pode ser outra especialização de <code>Pessoa</code>!).</li>
    </ul>
  </li>
  <li><b>Preencha atributos e operações no nível de ANÁLISE:</b>
    <ul>
      <li>Coloque atributos de negócio que fazem sentido no mundo real (ex.: <code>cpf</code>, <code>nome</code>, <code>num_crmv</code>, <code>especie</code>, <code>data</code>, <code>valor</code>).</li>
      <li>Coloque operações que correspondam aos verbos dos casos de uso (ex.: <code>marcar_consulta()</code>, <code>solicitar_exames()</code>, <code>pagar_conta()</code>).</li>
      <li><b>PROIBIDO no nível de Análise:</b> modificadores de acesso (<code>+</code>, <code>-</code>, <code>#</code>) e tipos de linguagem (<code>String</code>, <code>int</code>, <code>Date</code>).</li>
    </ul>
  </li>
  <li><b>Ligue apenas as classes que se relacionam no negócio e coloque as multiplicidades nos DOIS lados:</b>
    <ul>
      <li>Leia nos dois sentidos para conferir! Exemplo: <i>"1 Consulta solicita quantos Exames?"</i> → <code>0..*</code> (pois o veterinário <b>pode</b> solicitar — opcional!). <i>"1 Exame é solicitado por quantas Consultas?"</i> → <code>1</code>.</li>
      <li>Escreva o <b>verbo</b> da associação e o <b>triângulo de direção de leitura</b> (<code>▶</code> ou <code>◀</code>).</li>
    </ul>
  </li>
  <li><b>Avalie relações todo-parte (Agregação ◇ × Composição ◆):</b>
    <ul>
      <li>Só use losango se houver genuína relação todo-parte (ex.: <code>Cliente 1 ◆— 1..* Animal</code> quando o animal só existe cadastrado vinculado ao dono na clínica, ou <code>Pedido 1 ◆— 1..* ItemPedido</code>). Na dúvida, uma associação simples bem multiplicada é sempre mais segura que um losango errado.</li>
    </ul>
  </li>
  <li><b>Procure uma generalização genuína (evitando herança artificial):</b>
    <ul>
      <li>Duas ou mais classes compartilham vários atributos idênticos (<code>nome</code>, <code>cpf</code>, <code>endereco</code>, <code>telefone</code>)? Extraia a superclasse (ex.: <code>Pessoa</code>) com seta de triângulo vazio apontando para cima!</li>
      <li>Adicione sempre as <b>restrições entre chaves</b>: por exemplo, <code>{incompleta, sobreposta}</code> (incompleta porque existem outras pessoas além de cliente e veterinário; sobreposta porque um veterinário pode levar seu próprio pet e também ser cliente!).</li>
    </ul>
  </li>
</ol>

<h2 id="p-escola">3. Exemplo Aplicado dos Slides: Minimundo Escola de Ofícios ABC</h2>
<p>Nos slides das Aulas 02, 04b e 06, o professor usa a <b>Escola de Ofícios ABC</b> para ilustrar exatamente como transformar requisitos em modelos enxutos:</p>
<div class="tbl-wrap"><table class="tbl">
  <tr><th>Do Minimundo / Requisitos</th><th>Decisão no Diagrama de Casos de Uso</th><th>Decisão no Diagrama de Classes de Análise</th></tr>
  <tr><td>Direção inclui, altera, exclui e consulta Professores e Cursos; Secretaria faz o mesmo para Alunos.</td><td>3 casos de uso consolidados: <code>Manter Professor</code>, <code>Manter Curso</code> e <code>Manter Aluno</code> (não 12 casos separados!).</td><td>Classes <code>Professor</code>, <code>Curso</code> e <code>Aluno</code> (com possível superclasse <code>Pessoa</code> para dados cadastrais comuns).</td></tr>
  <tr><td>Direção e Coordenação consultam os mesmos 3 relatórios gerenciais, além de terem tarefas próprias.</td><td><b>Generalização entre atores:</b> <code>Direção</code> e <code>Coordenação</code> herdam de um ator genérico <code>Gestor</code>, evitando duplicar 6 linhas de associação!</td><td><i>Direção/Coordenação</i> são atores do sistema, não precisam virar classes se o sistema não armazena dados sobre eles.</td></tr>
  <tr><td>Toda matrícula emite comprovante; mas o comprovante também pode ser reemitido opcionalmente em Manter Aluno.</td><td><code>Matricular Aluno --«include»--&gt; Gerar Comprovante</code> (obrigatório); <code>Gerar Comprovante --«extend»--&gt; Manter Aluno</code> (opcional).</td><td>Classes <code>Turma</code> (oferta com horário, nível, vagas) e <code>Matrícula</code> ligando <code>Aluno</code> a <code>Turma</code>.</td></tr>
</table></div>

<h2 id="p-checklist">4. Checklist de Verificação Antes de Entregar Q9 e Q10</h2>
<div class="two-col">
  <div class="mini-card">
    <h4>Checklist · Q9 (Casos de Uso)</h4>
    <ul>
      <li>✓ Retângulo de fronteira com nome do sistema?</li>
      <li>✓ Todos os atores fora da fronteira (incluindo sistemas externos)?</li>
      <li>✓ Verbos no infinitivo dentro das elipses?</li>
      <li>✓ Quantidade enxuta (sem explodir CRUD)?</li>
      <li>✓ <code>«include»</code> aponta do Base → Incluído?</li>
      <li>✓ <code>«extend»</code> aponta do Extensor → Base?</li>
      <li>✓ Nenhuma associação direta entre dois atores?</li>
    </ul>
  </div>
  <div class="mini-card">
    <h4>Checklist · Q10 (Classes de Análise)</h4>
    <ul>
      <li>✓ Quantidade enxuta (~5 a 7 classes de domínio)?</li>
      <li>✓ Atributos e operações coerentes no domínio?</li>
      <li>✓ <b>Zero</b> visibilidade (<code>+</code>/<code>-</code>) e <b>zero</b> tipos de LP?</li>
      <li>✓ Multiplicidades nos <b>dois extremos</b> de cada associação?</li>
      <li>✓ Nome (verbo) + direção de leitura (<code>▶</code>) nas associações?</li>
      <li>✓ Losango de composição/agregação no lado do <b>todo</b>?</li>
      <li>✓ Generalização com triângulo vazio na superclasse + <code>{completa/incompleta, disjunta/sobreposta}</code>?</li>
    </ul>
  </div>
</div>

<div class="callout ok-box">
  <b>Próximo passo:</b> Agora que você domina os conceitos sem precisar decorar frases literais, vá ao <a href="#/simulado"><b>Simulado VF</b></a> e teste-se nos dois modos — primeiro no <b>Simulado Inédito (sem decorar)</b> para validar seu raciocínio em outro minimundo, e depois na <b>VF Oficial (Clínica Veterinária)</b> cronometrada em 180 minutos!
</div>
`,
};
