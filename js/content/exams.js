// Simulados completos da VF de Análise e Projeto de Sistemas I (IME — 180 min · 10,0 pontos).
// Inclui: (1) Prova VF Oficial de Referência (Clínica Veterinária) e (2) Simulado Inédito (sem decorar "ipsis litteris").

export const EXAMS = {
  vf_oficial: {
    id: 'vf_oficial',
    label: 'VF Oficial (Referência)',
    shortDesc: 'Prova clássica do Prof. Escouper (8 objetivas + Clínica Veterinária)',
    discipline: '09895 – Análise e Projeto de Sistemas I',
    professor: 'Clayton Escouper das Chagas',
    type: 'VF (simulado oficial)',
    durationMin: 180,
    objectiveHeader: 'Em relação aos conceitos associados à UML (Unified Modeling Language), assinale a alternativa a seguir que descreve o respectivo conceito de forma INCORRETA:',
    objectives: [
      {
        num: 1,
        pts: 0.5,
        mod: 'uml',
        answer: 'a',
        options: [
          { key: 'a', text: 'A UML é uma linguagem de modelagem visual e se aplica à modelagem de sistemas desenvolvidos em programação estruturada.' },
          { key: 'b', text: 'Uma das vantagens da UML é que ela é independente de linguagem de programação e de processo de desenvolvimento de software.' },
          { key: 'c', text: 'O nome “Linguagem de Modelagem Unificada” foi dado devido à esta linguagem de modelagem ter sido a união de três modelagens desenvolvidas por três famosos estudiosos de engenharia de software.' },
          { key: 'd', text: 'Após quase 30 anos, a UML está atualmente na versão 2.5.1, já madura e estável, após as mudanças estruturais mais profundas inseridas pela virada para a versão 2.0.' },
        ],
        whyCorrect: 'A alternativa (a) é INCORRETA: conforme a Aula 04a, a UML é uma linguagem de modelagem visual criada especificamente para sistemas Orientados a Objetos — e não para programação estruturada (que usava DFD, Dicionário de Dados e fluxogramas, Aula 03a).',
        others: [
          'b) Correta: independência de linguagem de programação e de processo de desenvolvimento é vantagem explícita na Aula 04a.',
          'c) Correta: resultou da união das metodologias de Booch, Rumbaugh (OMT) e Jacobson (OOSE/Objectory).',
          'd) Correta: a UML 2.5.1 é a especificação atual madura da OMG, consolidada após a grande reformulação da versão 2.0.',
        ],
      },
      {
        num: 2,
        pts: 0.5,
        mod: 'uml',
        answer: 'd',
        options: [
          { key: 'a', text: 'Os diagramas da UML podem ser subdivididos em dois grandes grupos: (i) diagramas estruturais e (ii) diagramas comportamentais.' },
          { key: 'b', text: 'Os diagramas estruturais são os que dão uma visão estática do sistema, uma fotografia de um determinado momento ou todo.' },
          { key: 'c', text: 'Os diagramas comportamentais são aqueles que dão uma visão dinâmica do sistema, podendo mostrar uma evolução dos estados ao longo do tempo.' },
          { key: 'd', text: 'Um dos diagramas estruturais mais importantes é o diagrama de sequência, pois ele mostra a estrutura completa de uma cena ou sequência.' },
        ],
        whyCorrect: 'A alternativa (d) é INCORRETA: o Diagrama de Sequência é um diagrama COMPORTAMENTAL (da subfamília de Interação), pois modela a troca dinâmica de mensagens entre objetos ao longo do tempo — nunca um diagrama estrutural.',
        others: [
          'a) Correta: a UML divide seus diagramas em Estruturais e Comportamentais.',
          'b) Correta: diagramas estruturais (Classes, Objetos, Componentes, Implantação…) dão a visão estática ("fotografia").',
          'c) Correta: diagramas comportamentais (Casos de Uso, Atividades, Estados, Sequência…) mostram a visão dinâmica no tempo.',
        ],
      },
      {
        num: 3,
        pts: 0.5,
        mod: 'cdu',
        answer: 'c',
        options: [
          { key: 'a', text: 'Uma das formas de melhorar a semântica de um elemento de um diagrama é através de estereótipos, que podem ser padronizados ou criados pelo próprio usuário.' },
          { key: 'b', text: 'O modelo de casos de uso é composto pelo diagrama de casos de uso e pela especificação dos casos de uso.' },
          { key: 'c', text: 'O diagrama de casos de uso é composto de casos de uso, atores e relacionamentos. Estes últimos podem ser entre atores, entre atores e casos de uso, entre casos de uso.' },
          { key: 'd', text: 'Um sistema externo ao sistema modelado, mas que interaja com ele, pode ser um ator dentro do diagrama de casos de uso.' },
        ],
        whyCorrect: 'A alternativa (c) é marcada como INCORRETA no gabarito oficial: no slide 2 da Aula 04b, o professor define a composição do Diagrama de Casos de Uso como Casos de Uso, Atores e Relacionamentos apenas "entre atores e casos de uso" e "entre casos de uso" (atores não se associam entre si no sistema; apenas admitem generalização de papéis como recurso posterior de reuso). Além disso, (a), (b) e (d) são afirmações literais e indiscutíveis dos slides.',
        others: [
          'a) Correta (Aula 04a): estereótipos enriquecem a semântica e podem ser predefinidos pela UML ou customizados.',
          'b) Correta (Aula 04b): Modelo de CdU = Diagrama de CdU + Descrição/Especificação dos CdU.',
          'd) Correta (Aula 04b): atores podem ser pessoas, organizações, outros sistemas externos ou equipamentos.',
        ],
      },
      {
        num: 4,
        pts: 0.5,
        mod: 'cdu',
        answer: 'd',
        options: [
          { key: 'a', text: 'Um relacionamento de inclusão, quando aparece no diagrama de casos de uso, indica que na operação incluída é obrigatória sua execução para que o caso de uso origem seja executado.' },
          { key: 'b', text: 'A seta no relacionamento de inclusão é no sentido do caso de uso origem para o caso de uso incluído.' },
          { key: 'c', text: 'O relacionamento de extensão indica situações de opções a partir de um caso de uso origem, de tal forma que as opções podem ocorrer ou não.' },
          { key: 'd', text: 'A seta no relacionamento de extensão é no sentido do caso de uso de origem para o caso de uso estendido.' },
        ],
        whyCorrect: 'A alternativa (d) é INCORRETA: no relacionamento de extensão («extend»), a seta tracejada aponta no sentido CONTRÁRIO — do caso de uso extensor (opcional) PARA o caso de uso base/origem (que está sendo estendido). O caso base é completo por si só.',
        others: [
          'a) Correta: na inclusão («include»), o comportamento incluído é obrigatório; o caso origem não é completo sem ele.',
          'b) Correta: em «include», a seta sai do caso de uso origem (base) para o incluído.',
          'c) Correta: em «extend», o comportamento extensor é opcional/condicional, podendo ocorrer ou não.',
        ],
      },
      {
        num: 5,
        pts: 0.5,
        mod: 'espec',
        answer: 'd',
        options: [
          { key: 'a', text: 'A descrição detalhada de casos de uso ou especificação de casos de uso é um documento textual que contém os casos de uso, os atores e elementos adicionais que ajudam a entender a dinâmica dos casos de uso.' },
          { key: 'b', text: 'Pré-condições são condições obrigatórias a serem passadas (estado igual a verdadeiro) para que o fluxo do caso de uso possa ser iniciado.' },
          { key: 'c', text: 'O fluxo básico ou fluxo principal descreve uma narrativa das interações entre os atores e o sistema para se concretizar a funcionalidade do caso de uso, seria o “caminho feliz” para a referida funcionalidade, ou seja, quando tudo deu certo e o usuário conseguiu completar a funcionalidade.' },
          { key: 'd', text: 'O fluxo alternativo narra um cenário diferente do caminho normal dentro dos passos do caso de uso. Esse desvio de rota, por ser considerado uma exceção, deve ser único para não aumentar a complexidade do sistema.' },
        ],
        whyCorrect: 'A alternativa (d) é INCORRETA: conforme a Aula 05, um caso de uso pode possuir VÁRIOS fluxos alternativos (e não um único!), e um fluxo alternativo nem sempre é uma exceção/erro — pode representar uma opção normal diferente da rota principal.',
        others: [
          'a) Correta (Aula 05): a especificação textual detalha atores, condições, fluxos e regras do caso de uso.',
          'b) Correta (Aula 05): pré-condições são estados verdadeiros obrigatórios para iniciar o caso de uso.',
          'c) Correta (Aula 05): o fluxo básico narra o cenário ideal ("caminho feliz") de conclusão da funcionalidade.',
        ],
      },
      {
        num: 6,
        pts: 0.5,
        mod: 'classes',
        answer: 'c',
        options: [
          { key: 'a', text: 'O Modelo de Classes de Análise identifica o primeiro nível de classes que representam os objetos de negócio do mundo real, ainda por ocasião da fase de Análise do processo de desenvolvimento.' },
          { key: 'b', text: 'Neste modelo, detalhes de implementação ainda não são inseridos, utilizando principalmente termos do domínio do negócio ou do mundo real.' },
          { key: 'c', text: 'Comparativamente, em relação ao projeto de banco de dados, o Modelo de Classes de Análise corresponderia ao modelo físico do banco de dados.' },
          { key: 'd', text: 'Detalhes como o tipo de dados na linguagem de programação específica e os modificadores de acesso (ou diretivas de visibilidade) ainda não são previstos no Modelo de Classes de Análise.' },
        ],
        whyCorrect: 'A alternativa (c) é INCORRETA: conforme a Aula 06 (slide 6), o Modelo de Classes de Análise corresponde ao MODELO CONCEITUAL do banco de dados — e jamais ao modelo físico (que depende de SGBD, tipos SQL e armazenamento).',
        others: [
          'a) Correta: é o 1º dos 3 níveis (Análise → Projeto → Implementação), representando conceitos do mundo real.',
          'b) Correta: permanece livre de detalhes de implementação, usando o vocabulário do domínio.',
          'd) Correta: tipos de LP (String, int) e visibilidade (+, -, #) entram apenas nos níveis posteriores.',
        ],
      },
      {
        num: 7,
        pts: 0.5,
        mod: 'classes',
        answer: 'd',
        options: [
          { key: 'a', text: 'O Diagrama de Classes no nível de análise possui como elementos básicos as classes (com seus atributos e métodos), as associações entre as classes e as indicações de generalizações/especializações.' },
          { key: 'b', text: 'Uma classe é a representação do agrupamento de objetos semelhantes do mundo real no mundo computacional e é composta de seus atributos e métodos.' },
          { key: 'c', text: 'Os atributos representam as características do objeto do mundo real, enquanto as operações ou métodos representam o seu comportamento.' },
          { key: 'd', text: 'Em relação à notação, uma classe é representada por um retângulo (caixa), com três campos obrigatórios, onde no campo superior definimos o nome da classe, no campo central a lista de atributos e no campo inferior a lista de operações.' },
        ],
        whyCorrect: 'A alternativa (d) é INCORRETA: conforme o slide 10 da Aula 06, a caixa da classe tem NO MÁXIMO três compartimentos (não são obrigatórios!). Apenas o nome da classe é obrigatório; atributos e operações podem ser omitidos conforme o nível de abstração.',
        others: [
          'a) Correta (Aula 06): os 3 elementos básicos são classes, associações e generalizações/especializações.',
          'b) Correta (Aulas 03b e 06): classe agrupa objetos semelhantes por seus atributos e operações.',
          'c) Correta (Aulas 03b e 06): atributos = características/estado; operações/métodos = comportamento.',
        ],
      },
      {
        num: 8,
        pts: 0.5,
        mod: 'classes',
        answer: 'a',
        options: [
          { key: 'a', text: 'As classes de um diagrama de classes, após definidas, devem estar todas conectadas pelas associações, mostrando que todas as classes conseguem alcançar todas as classes, o que é importante para a coesão.' },
          { key: 'b', text: 'A associação especial agregação representa uma conexão todo-parte entre as classes envolvidas, sendo a notação um losango vazio no lado da classe todo.' },
          { key: 'c', text: 'A composição tem uma conexão todo-parte mais forte que a agregação, onde o objeto todo não existe sem o objeto parte, o que não acontece na agregação.' },
          { key: 'd', text: 'Herança múltipla ocorre quando uma classe tem mais de uma superclasse e apesar de estar prevista na teoria de OO e UML, somente algumas linguagens de programação como C++ implementam esta representação.' },
        ],
        whyCorrect: 'A alternativa (a) é INCORRETA: classes NÃO devem estar todas conectadas entre si! Só se criam associações que refletem relações reais do domínio; conectar tudo com tudo gera alto acoplamento (o oposto de boa modularização) e não tem relação com coesão.',
        others: [
          'b) Correta (Aula 06): agregação é todo-parte com losango vazio junto ao todo.',
          'c) Correta na redação do professor: destaca que a composição possui vínculo todo-parte existencial mais forte que a agregação.',
          'd) Correta (Aula 06): herança múltipla existe na UML, é desaconselhada e implementada por algumas LPs como C++ (mas não Java/Smalltalk).',
        ],
      },
    ],
    minimundo: {
      title: 'Estudo de Caso · Sistema de Controle de Clínica Veterinária',
      intro: 'Para as questões 9 e 10, considere o seguinte estudo de caso real, baseado no mini-mundo e regras de negócio apresentados a seguir:',
      items: [
        '(i) Um cliente se dirige à clínica veterinária onde marca uma consulta com a secretária levando seu animal. Caso não sejam cadastrados, a secretária deve cadastrá-los.',
        '(ii) Em cada sessão de consulta, o cliente deve informar os sintomas. O animal pode ter que passar por várias sessões, dependendo do diagnóstico.',
        '(iii) Durante a sessão, o veterinário pode solicitar exames a serem trazidos na próxima sessão.',
        '(iv) A cada sessão gera-se um histórico e uma conta a ser paga.',
        '(v) A secretária tem a responsabilidade de manter atualizados os cadastros dos clientes, médico e animais.',
      ],
    },
    modeling: [
      {
        num: 9,
        id: 'vf-q9',
        pts: 3.0,
        mod: 'cdu',
        title: 'Diagrama de Casos de Uso — Clínica Veterinária',
        statement: 'Desenhe um <b>Diagrama de Casos de Uso</b> candidato para o estudo de caso apresentado, com todos os seus atores, casos de uso e associações, bem como informações complementares destes elementos.',
        tip: 'Pense simples, mas de forma completa. Este sistema é inicialmente pequeno e, se a quantidade de casos de uso chegar próxima de dez, pode ser que esteja entrando num detalhamento granular equivocado. A solução do gabarito teve uma quantidade bem menor do que essa de casos de uso.',
        diagram: 'vetUseCaseRef',
        rubric: [
          { id: 'r1', label: 'Delimitei a fronteira do sistema (retângulo nomeado) com todos os atores externos fora dela', pts: 0.5 },
          { id: 'r2', label: 'Identifiquei os atores corretos: Cliente, Secretária, Veterinário (e opcionalmente Sistema de Pagamento)', pts: 0.5 },
          { id: 'r3', label: 'Modelei os casos de uso essenciais com boa granularidade (Marcar consulta, Realizar consulta, Manter/Atualizar cadastros, Realizar pagamento)', pts: 0.75 },
          { id: 'r4', label: 'Usei «extend» com a seta apontando PARA o caso base nas ações condicionais/opcionais (Cadastrar cliente/animal em Marcar consulta; Solicitar exames em Realizar consulta)', pts: 0.75 },
          { id: 'r5', label: 'Tratei corretamente ações obrigatórias da consulta (Informar sintomas, Gerar histórico, Gerar conta — seja via «include» saindo de Realizar consulta ou incorporadas ao seu fluxo) e liguei atores apenas aos CdU corretos', pts: 0.5 },
        ],
        commentary: `
          <div class="sol-step"><div class="sol-step-title">1. Atores e Fronteira</div>A fronteira separa o que é responsabilidade do software dos agentes externos: <b>Cliente</b> (primário à esquerda), <b>Secretária</b>, <b>Veterinário</b> e <b>«sistema» Sistema de Pagamento</b> (à direita).</div>
          <div class="sol-step"><div class="sol-step-title">2. Relacionamentos «extend» (condicionais — seta entra no base!)</div><i>"Caso não sejam cadastrados..."</i> → <code>Cadastrar cliente</code> e <code>Cadastrar animal</code> estendem <code>Marcar consulta</code>. <i>"O veterinário pode solicitar exames..."</i> → <code>Solicitar exames</code> estende <code>Realizar consulta</code>.</div>
          <div class="sol-step"><div class="sol-step-title">3. Ações obrigatórias e Granularidade enxuta</div>Em cada consulta há obrigatoriamente sintomas, histórico e conta — podem ser modelados com <code>«include»</code> saindo de <code>Realizar consulta</code> (como na solução 3/3 acima) ou mantidos dentro do fluxo básico de <code>Realizar consulta</code> para uma versão ainda mais enxuta (5–6 elipses). Já o requisito (v) da Secretária deve ser consolidado em <code>Manter cadastros</code> (ou <code>Atualizar cadastro</code>) em vez de explodir em incluir/alterar/excluir/consultar para cada entidade.</div>
        `,
      },
      {
        num: 10,
        id: 'vf-q10',
        pts: 3.0,
        mod: 'classes',
        title: 'Diagrama de Classes de Análise — Clínica Veterinária',
        statement: 'Para o mesmo estudo de caso descrito acima, desenhe um <b>Diagrama de Classes de Análise</b> candidato, com todas as classes necessárias, seus atributos e operações, bem como os relacionamentos (simples ou especiais, ligações e descritivos) e multiplicidade, além de informações complementares destes elementos.',
        tip: 'Vale o mesmo do caso da questão 9: se a quantidade de classes se aproximar muito de dez, tome cuidado, pode estar errando no nível granular de sua análise.',
        diagram: 'vetClassesRef',
        rubric: [
          { id: 'c1', label: 'Identifiquei as classes nucleares de domínio em quantidade enxuta (~5 a 7): Pessoa (opcional/superclasse), Cliente, Animal, Veterinário, Consulta, Exame e Conta', pts: 0.6 },
          { id: 'c2', label: 'Preenchi atributos e operações no nível de ANÁLISE (sem +, -, # e sem tipos de LP como String/int)', pts: 0.6 },
          { id: 'c3', label: 'Indiquei multiplicidades coerentes nos DOIS extremos de cada associação (ex.: Consulta 1 — 0..* Exame; Consulta 1 — 1 Conta; Animal 1 — 1..* Consulta)', pts: 0.7 },
          { id: 'c4', label: 'Nomeei as associações com verbos e direção de leitura (possui ▶, realiza ▶, solicita ▶, gera ▶, paga ▶) e usei composição/agregação corretamente (ex.: Cliente ◆ possui Animal)', pts: 0.5 },
          { id: 'c5', label: 'Apliquei generalização com superclasse Pessoa e restrições {incompleta, sobreposta} (ou justifiquei corretamente a hierarquia sem confundir papel com subclasse)', pts: 0.6 },
        ],
        commentary: `
          <div class="sol-step"><div class="sol-step-title">1. Por que 6 classes (+ Pessoa)?</div>Aplicando Abbott no minimundo: <code>Cliente</code>, <code>Animal</code>, <code>Veterinário</code>, <code>Consulta</code> (sessão), <code>Exame</code> e <code>Conta</code> são entidades que armazenam dados próprios. <i>Sintomas</i> e <i>histórico</i> cabem como atributos de <code>Consulta</code> (ou histórico pode ser derivado das consultas do animal).</div>
          <div class="sol-step"><div class="sol-step-title">2. Generalização {incompleta, sobreposta}</div><code>Cliente</code> e <code>Veterinário</code> compartilham <code>nome</code>, <code>cpf</code>, <code>data_nasc</code>, <code>endereco</code> e <code>telefone</code> → sobem para a superclasse <code>Pessoa</code>. É <b>incompleta</b> (há outras pessoas, como a secretária) e <b>sobreposta</b> (um veterinário pode também ser cliente levando seu próprio animal).</div>
          <div class="sol-step"><div class="sol-step-title">3. Conferência das multiplicidades-chave</div>• <code>Consulta 1 — 0..* Exame</code>: o veterinário <i>pode</i> solicitar zero ou vários exames.<br>• <code>Consulta 1 — 1 Conta</code>: <i>a cada sessão</i> gera-se uma conta.<br>• <code>Animal 1 — 1..* Consulta</code>: o animal pode passar por várias sessões.<br>• <code>Cliente 1 ◆— 1..* Animal</code>: cada cliente cadastrado na clínica traz ao menos um animal (composição vinculada ao cadastro do cliente).</div>
        `,
      },
    ],
  },

  // =========================================================================
  // SIMULADO 2 — INÉDITO (MESMO ESTILO E SLIDES, SEM DECORAR "IPSIS LITTERIS")
  // =========================================================================
  vf_inedito: {
    id: 'vf_inedito',
    label: 'Simulado Inédito (Sem Decorar)',
    shortDesc: '8 objetivas inéditas dos mesmos slides + Minimundo das Salas de Estudo (Biblioteca)',
    discipline: '09895 – Análise e Projeto de Sistemas I',
    professor: 'Treino Conceitual · Aulas 03a–06',
    type: 'VF (simulado inédito)',
    durationMin: 180,
    objectiveHeader: 'Em relação aos conceitos das Aulas 03a a 06 (OO, UML, Casos de Uso e Classes de Análise), assinale a alternativa que apresenta uma afirmação INCORRETA:',
    objectives: [
      {
        num: 1,
        pts: 0.5,
        mod: 'uml',
        answer: 'b',
        options: [
          { key: 'a', text: 'Na modelagem orientada a objetos, um objeto possui estado interno (valores de seus atributos) e comportamento (métodos), comunicando-se com outros objetos por meio do envio de mensagens.' },
          { key: 'b', text: 'A UML é vinculada diretamente ao Processo Unificado (RUP) e à linguagem Java, exigindo que o sistema seja codificado nessa linguagem para que os diagramas tenham validade formal.' },
          { key: 'c', text: 'A análise estruturada clássica concentra-se em fluxos de dados e utiliza ferramentas como o Diagrama de Fluxo de Dados (DFD) e o Dicionário de Dados.' },
          { key: 'd', text: 'O encapsulamento estabelece que o acesso aos dados de um objeto deve ocorrer somente por meio dos métodos disponibilizados por esse objeto.' },
        ],
        whyCorrect: 'A alternativa (b) é INCORRETA: conforme a Aula 04a, uma das principais vantagens da UML é ser totalmente INDEPENDENTE tanto de linguagem de programação quanto de processo de desenvolvimento.',
        others: [
          'a) Correta (Aula 03b): objeto = estado (atributos) + comportamento (métodos) + comunicação por mensagens.',
          'c) Correta (Aula 03a): análise estruturada foca fluxos de dados usando DFD e Dicionário de Dados.',
          'd) Correta (Aula 03b): definição exata de encapsulamento nos slides.',
        ],
      },
      {
        num: 2,
        pts: 0.5,
        mod: 'uml',
        answer: 'c',
        options: [
          { key: 'a', text: 'A Visão de Casos de Uso descreve o sistema sob uma perspectiva externa e é criada inicialmente para direcionar o desenvolvimento das demais visões.' },
          { key: 'b', text: 'Os diagramas de Classes, Objetos, Componentes e Implantação oferecem uma perspectiva estática (estrutural) do sistema.' },
          { key: 'c', text: 'O Diagrama de Transição de Estados e o Diagrama de Atividades pertencem ao grupo dos diagramas estruturais, pois representam a estrutura fixa das tabelas do sistema.' },
          { key: 'd', text: 'A UML oferece mecanismos gerais de extensão aplicáveis a seus diagramas, tais como estereótipos, notas explicativas, etiquetas e restrições.' },
        ],
        whyCorrect: 'A alternativa (c) é INCORRETA: tanto o Diagrama de Transição de Estados quanto o Diagrama de Atividades são diagramas COMPORTAMENTAIS (visão dinâmica — mostram evolução de estados e fluxos ao longo do tempo).',
        others: [
          'a) Correta (Aula 04a): Visão de Casos de Uso é externa e guia as demais visões.',
          'b) Correta (Aula 04a): todos os quatro citados são diagramas estruturais.',
          'd) Correta (Aula 04a): os 4 mecanismos gerais da UML são estereótipos, notas explicativas, etiquetas e restrições.',
        ],
      },
      {
        num: 3,
        pts: 0.5,
        mod: 'cdu',
        answer: 'a',
        options: [
          { key: 'a', text: 'Um ator no diagrama de casos de uso corresponde necessariamente a um usuário humano específico, não podendo representar equipamentos nem outros sistemas externos.' },
          { key: 'b', text: 'Um caso de uso essencial (abstrato) descreve interações sem mencionar detalhes de tecnologia; pela “regra prática dos 100 anos”, sua narrativa permaneceria válida tanto há 100 anos quanto daqui a 100 anos.' },
          { key: 'c', text: 'Um cenário corresponde a uma instância (uma realização específica) de um caso de uso, podendo existir diversos cenários para um mesmo caso de uso.' },
          { key: 'd', text: 'Em um caso de uso com múltiplos atores, o ator primário é aquele que inicia a sequência de interações, enquanto o secundário supervisiona, opera ou auxilia na realização da funcionalidade.' },
        ],
        whyCorrect: 'A alternativa (a) é INCORRETA: na Aula 04b, um ator representa um papel (não um indivíduo específico) e pode ser pessoa, organização, outro sistema externo ou equipamento.',
        others: [
          'b) Correta (Aula 04b): definição de caso de uso essencial e da Regra Prática dos 100 Anos.',
          'c) Correta (Aula 04b): cenário = instância de um caso de uso.',
          'd) Correta (Aula 04b): distinção entre ator primário e ator secundário.',
        ],
      },
      {
        num: 4,
        pts: 0.5,
        mod: 'cdu',
        answer: 'c',
        options: [
          { key: 'a', text: 'No relacionamento de inclusão («include»), o caso de uso base não é completo por si só, pois depende obrigatoriamente da execução do caso de uso incluído.' },
          { key: 'b', text: 'No relacionamento de extensão («extend»), o caso de uso base (estendido) é completo por si só, e o comportamento do caso de uso extensor só ocorre sob determinada condição ou escolha do ator.' },
          { key: 'c', text: 'Na generalização entre casos de uso ou entre atores, a linha sólida com seta triangular vazia aponta do elemento mais geral para o elemento mais especializado.' },
          { key: 'd', text: 'O relacionamento de inclusão permite reutilizar uma sequência comum de interações compartilhada por dois ou mais casos de uso, evitando descrições duplicadas.' },
        ],
        whyCorrect: 'A alternativa (c) é INCORRETA: na generalização, a seta triangular vazia aponta sempre do elemento ESPECIALIZADO (herdeiro) PARA o elemento MAIS GERAL (base)!',
        others: [
          'a) Correta (Aula 04b): quem inclui não é completo sem o incluído.',
          'b) Correta (Aula 04b): quem é estendido é completo por si só.',
          'd) Correta (Aula 04b): finalidade de reuso da inclusão (analogia com sub-rotina).',
        ],
      },
      {
        num: 5,
        pts: 0.5,
        mod: 'espec',
        answer: 'b',
        options: [
          { key: 'a', text: 'Pré-condições devem ser descritas em termos do estado do sistema (por exemplo, “Cliente foi autenticado”), e não referenciando diretamente a execução de outro caso de uso.' },
          { key: 'b', text: 'Para tornar a especificação de casos de uso mais precisa na fase de análise, recomenda-se detalhar nos passos do fluxo básico os elementos concretos de interface, como botões clicados, listboxes e janelas popup.' },
          { key: 'c', text: 'Cada fluxo que encerra o caso de uso (fluxo básico e fluxos alternativos terminais) deve possuir pós-condições que descrevam o estado resultante esperado.' },
          { key: 'd', text: 'Na especificação textual do caso de uso base, uma inclusão é referenciada diretamente no fluxo básico, enquanto uma extensão é registrada na seção específica de Extensões com sua condição.' },
        ],
        whyCorrect: 'A alternativa (b) é INCORRETA: a Aula 05 traz diretriz explícita PROIBINDO termos concretos de interface (clicar, botão, listbox, checkbox, janela, menu) na descrição de casos de uso — deve-se descrever a intenção da interação.',
        others: [
          'a) Correta (Aula 05): pré-condição expressa estado do sistema.',
          'c) Correta (Aula 05): fluxos terminais devem declarar pós-condições específicas.',
          'd) Correta (Aula 05): «include» entra no fluxo básico; «extend» entra na seção Extensões.',
        ],
      },
      {
        num: 6,
        pts: 0.5,
        mod: 'classes',
        answer: 'a',
        options: [
          { key: 'a', text: 'O Modelo de Classes de Análise já deve conter classes de interface gráfica, classes de controle e assinaturas completas com tipos primitivos da linguagem de programação escolhida.' },
          { key: 'b', text: 'Os aspectos estáticos (estrutura de classes) e dinâmicos (troca de mensagens) de um sistema OO são complementares: a troca de mensagens entre objetos pressupõe alguma referência estrutural entre suas classes.' },
          { key: 'c', text: 'Na técnica de Análise Textual de Abbott / Análise de Casos de Uso, os substantivos extraídos do texto são filtrados (removendo sinônimos e plurais) e classificados como classes candidatas, atributos ou termos irrelevantes.' },
          { key: 'd', text: 'O Modelo de Classes da UML combina o Diagrama de Classes (gráfico) com a Descrição Textual das classes e evolui em três níveis: Análise, Projeto e Implementação.' },
        ],
        whyCorrect: 'A alternativa (a) é INCORRETA: classes de interface/controle e tipos de linguagem de programação pertencem aos níveis de PROJETO e IMPLEMENTAÇÃO — nunca ao Modelo de Classes de Análise (Aula 06).',
        others: [
          'b) Correta (Aula 06): aspectos estático e dinâmico não são independentes.',
          'c) Correta (Aula 06): procedimento exato da Análise de Casos de Uso / Abbott.',
          'd) Correta (Aula 06): Modelo de Classes = Diagrama + Descrição Textual nos 3 níveis.',
        ],
      },
      {
        num: 7,
        pts: 0.5,
        mod: 'classes',
        answer: 'd',
        options: [
          { key: 'a', text: 'Uma associação entre duas classes possui duas multiplicidades, uma em cada extremidade, indicando os limites inferior e superior de objetos ligados a um objeto da outra classe.' },
          { key: 'b', text: 'Quando o limite mínimo de uma multiplicidade é igual a 1 (como em 1 ou 1..*), a participação é obrigatória; quando o mínimo é 0 (como em 0..1 ou 0..*), a participação é opcional.' },
          { key: 'c', text: 'Uma associação reflexiva não significa que um objeto se relaciona consigo mesmo, mas sim que objetos distintos de uma mesma classe se associam entre si, sendo importante usar papéis para evitar ambiguidades.' },
          { key: 'd', text: 'Uma classe associativa só pode ser empregada em associações com conectividade um-para-um, sendo proibida em associações muitos-para-muitos.' },
        ],
        whyCorrect: 'A alternativa (d) é INCORRETA: conforme a Aula 06, uma classe associativa pode estar ligada a associações de QUALQUER tipo de conectividade (inclusive N:M, como no exemplo clássico Pessoa *—* Empresa + Emprego).',
        others: [
          'a) Correta (Aula 06): definição de multiplicidade nas duas extremidades.',
          'b) Correta (Aula 06): mínimo 1 = obrigatória; mínimo 0 = opcional.',
          'c) Correta (Aula 06): definição e uso de papéis em associações reflexivas.',
        ],
      },
      {
        num: 8,
        pts: 0.5,
        mod: 'classes',
        answer: 'b',
        options: [
          { key: 'a', text: 'Na agregação, os objetos parte podem ser criados e destruídos independentemente do objeto todo e podem ser compartilhados por múltiplos todos; na composição, cada parte pertence a um único todo e tem seu ciclo de vida atrelado a ele.' },
          { key: 'b', text: 'Sempre que uma classe assume um papel contextual em uma associação (como uma Pessoa que atua como “morador” de um Edifício), a boa prática da UML recomenda criar uma nova subclasse específica em vez de usar o rótulo de papel na associação.' },
          { key: 'c', text: 'A restrição {incompleta, sobreposta} em uma generalização indica que podem existir outros subtipos não representados no diagrama e que um mesmo objeto pode pertencer simultaneamente a mais de uma subclasse.' },
          { key: 'd', text: 'Uma hierarquia de generalização é transitiva (subclasses herdam de todos os ancestrais) e assimétrica (não pode formar ciclos), recomendando-se evitar profundidades superiores a três níveis.' },
        ],
        whyCorrect: 'A alternativa (b) é INCORRETA: no slide "Papel × Subclasse" da Aula 06, a recomendação é exatamente o OPOSTO — o modelador deve EVITAR criar subclasses em situações que podem ser resolvidas com papéis na associação (ex.: Pessoa — morador — Edifício).',
        others: [
          'a) Correta (Aula 06): distinção fundamental entre agregação e composição.',
          'c) Correta (Aula 06): significado das restrições de completude e disjunção.',
          'd) Correta (Aula 06): transitividade, assimetria e limite prático de profundidade.',
        ],
      },
    ],
    minimundo: {
      title: 'Estudo de Caso · Sistema de Reserva de Salas de Estudo da Biblioteca',
      intro: 'Baseado no exercício em sala da disciplina (minimundo das 18 salas de estudo da Biblioteca):',
      items: [
        '(i) Usuários (alunos de graduação, alunos de pós-graduação e professores) consultam a disponibilidade e reservam salas de estudo (de 4, 6 ou 10 lugares, estas últimas com projetor) em blocos de 1 hora, com até 7 dias de antecedência, respeitando o limite de 4 h/dia e 8 h/semana.',
        '(ii) O sistema valida os usuários consultando o Cadastro Institucional já existente (serviço web externo).',
        '(iii) O grupo deve confirmar presença (check-in) em até 15 minutos após o início da reserva, com auxílio ou conferência do atendente quando necessário; salas de 6 e 10 lugares exigem no mínimo 3 e 5 ocupantes no check-in.',
        '(iv) Passado o prazo de 15 minutos sem check-in, a reserva é cancelada automaticamente; ao acumular 3 ausências em 30 dias, o usuário sofre suspensão de 7 dias.',
        '(v) Alunos de pós-graduação têm prioridade nas salas com projetor, podendo deslocar reservas de graduação até 24 horas antes. A Chefia da Biblioteca emite relatórios de taxa de ocupação e de demanda reprimida (pedidos recusados).',
      ],
    },
    modeling: [
      {
        num: 9,
        id: 'in-q9',
        pts: 3.0,
        mod: 'cdu',
        title: 'Diagrama de Casos de Uso — Reserva de Salas de Estudo',
        statement: 'Desenhe um <b>Diagrama de Casos de Uso</b> candidato para o Sistema de Reserva de Salas de Estudo da Biblioteca, contendo fronteira, atores (incluindo sistemas externos e eventual generalização), casos de uso e relacionamentos.',
        tip: 'Mantenha o diagrama enxuto (6 a 8 casos de uso). Use generalização de ator apenas quando houver funcionalidade exclusiva de um subtipo (ex.: prioridade do Pós-Graduando).',
        diagram: 'salasUseCaseRef',
        rubric: [
          { id: 'sr1', label: 'Delimitei a fronteira do sistema com nome claro e posicionei todos os atores fora dela', pts: 0.5 },
          { id: 'sr2', label: 'Identifiquei Usuário (com especialização Pós-Graduando se aplicável), Atendente, Chefia e o ator externo «sistema» Cadastro Institucional', pts: 0.6 },
          { id: 'sr3', label: 'Modelei os casos de uso centrais sem explodir: Consultar Disponibilidade, Reservar Sala, Realizar Check-in e Emitir Relatórios de Ocupação', pts: 0.7 },
          { id: 'sr4', label: 'Apliquei «include» (seta Base → Incluído) para validação obrigatória no Cadastro Institucional', pts: 0.6 },
          { id: 'sr5', label: 'Apliquei «extend» (seta Extensor → Base) para comportamentos condicionais (ex.: Deslocar Reserva de Graduação / Cancelar por Ausência em 15 min)', pts: 0.6 },
        ],
        commentary: `
          <div class="sol-step"><div class="sol-step-title">1. Generalização entre atores bem aplicada</div><code>Pós-Graduando</code> faz tudo o que <code>Usuário</code> faz e ainda tem prioridade/deslocamento nas salas com projetor → boa oportunidade de usar seta sólida com triângulo vazio apontando de <code>Pós-Graduando</code> para <code>Usuário</code>.</div>
          <div class="sol-step"><div class="sol-step-title">2. Ator externo de sistema</div>O enunciado cita explicitamente o <b>Cadastro Institucional</b> acessível por serviço web: ele entra como ator externo à direita, ligado ao caso de uso incluído <code>Validar Usuário Institucional</code>.</div>
          <div class="sol-step"><div class="sol-step-title">3. Condicionais com «extend»</div>Deslocamento de reserva de graduação (até 24h antes) e cancelamento automático após 15 min de ausência são desvios condicionais → setas tracejadas apontando para <code>Reservar Sala</code> e <code>Realizar Check-in</code>.</div>
        `,
      },
      {
        num: 10,
        id: 'in-q10',
        pts: 3.0,
        mod: 'classes',
        title: 'Diagrama de Classes de Análise — Reserva de Salas de Estudo',
        statement: 'Desenhe o <b>Diagrama de Classes de Análise</b> candidato para o mesmo minimundo da Biblioteca, com classes, atributos e operações de análise, associações nomeadas com direção de leitura e multiplicidades.',
        tip: 'Foque nos substantivos que realmente precisam persistir (Usuário, Sala, Reserva, Check-in, Penalidade, Demanda Reprimida) — evite classes técnicas de tela ou banco.',
        diagram: 'salasClassesRef',
        rubric: [
          { id: 'sc1', label: 'Identifiquei 4 a 6 classes nucleares de negócio (ex.: Usuario, Sala, Reserva, Checkin, Penalidade, DemandaReprimida)', pts: 0.6 },
          { id: 'sc2', label: 'Mantive o nível de ANÁLISE puro (atributos/operações de negócio, sem +, -, # nem tipos de LP)', pts: 0.6 },
          { id: 'sc3', label: 'Modelei multiplicidades corretas nos dois extremos (Usuario 1 — 0..* Reserva; Reserva 0..* — 1 Sala; Reserva 1 — 0..1 Checkin)', pts: 0.7 },
          { id: 'sc4', label: 'Nomeei as associações com direção de leitura e usei composição onde há dependência existencial (Reserva ◆ Checkin)', pts: 0.6 },
          { id: 'sc5', label: 'Garanti rastreabilidade das regras do minimundo (capacidade/projetor na Sala, limite/penalidade, mínimo de presentes no Check-in, demanda reprimida)', pts: 0.5 },
        ],
        commentary: `
          <div class="sol-step"><div class="sol-step-title">1. Por que 6 classes (e não 12)?</div><code>Usuario</code>, <code>Sala</code>, <code>Reserva</code>, <code>Checkin</code>, <code>Penalidade</code> e <code>DemandaReprimida</code> cobrem 100% das regras (reservas em blocos de 1h, prioridade por categoria do usuário, check-in em 15 min com mínimo de ocupantes, bloqueio de 7 dias e relatório de pedidos recusados).</div>
          <div class="sol-step"><div class="sol-step-title">2. Papel/Atributo × Subclasse</div>Como graduação, pós-graduação e professor diferem aqui apenas na regra de prioridade (e não em conjuntos distintos de atributos/associações), um atributo <code>categoria</code> em <code>Usuario</code> mantém o modelo mais limpo (ou uma generalização <code>{completa, disjunta}</code> se desejar explicitar).</div>
          <div class="sol-step"><div class="sol-step-title">3. Composição Reserva ◆ Checkin (1 para 0..1)</div>Um <code>Checkin</code> só existe vinculado à sua <code>Reserva</code>, e uma reserva pode ter 0 (se o grupo não comparecer em 15 min) ou 1 check-in confirmado.</div>
        `,
      },
    ],
  },
};
