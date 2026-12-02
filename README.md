# APS I VF · IME

Site de estudos estático (pronto para GitHub Pages) focado na **Verificação Final (VF) de Análise e Projeto de Sistemas I** do Instituto Militar de Engenharia (IME — Prof. Clayton Escouper das Chagas), baseado estritamente nos slides das **Aulas 03a a 06**.

## Estrutura de Resumos e Simulado

| Cap. | Módulo | Slides de Referência | Foco na VF |
|---|---|---|---|
| **I** | **Paradigmas, OO & UML** | Aulas 03a, 03b e 04a | Modelagem estruturada × OO, conceitos de OO, origem/versão 2.5.1 da UML, diagramas estruturais × comportamentais, estereótipos (Q1, Q2, Q3a) |
| **II** | **Diagrama de Casos de Uso** | Aula 04b | Modelo × Diagrama, atores (incluindo sistemas externos), regra dos 100 anos, `«include»` × `«extend»` × generalização e granularidade (Q3, Q4, Q9) |
| **III** | **Descrição de Casos de Uso** | Aula 05 | Estrutura textual, pré/pós-condições, fluxo básico sem termos de UI, múltiplos fluxos alternativos/exceção (Q3b, Q5) |
| **IV** | **Classes de Análise** | Aula 06 | Análise × Projeto × Implementação, correspondência com BD conceitual, notação de 1 a 3 compartimentos, multiplicidade, agregação × composição e herança (Q6, Q7, Q8, Q10) |
| **V** | **Roteiro de Modelagem** | Aulas 04b, 05 e 06 | Método passo a passo (Análise Textual de Abbott + checklists) para resolver qualquer questão estilo Q9 e Q10 sem decorar |

Além dos 5 capítulos de resumo: **Simulado VF cronometrado de 180 min** em dois modos (**VF Oficial — Clínica Veterinária** e **Simulado Inédito — Salas de Estudo**, para testar compreensão real sem decorar), **Busca rápida `Ctrl+K`**, **Timer Pomodoro**, **Player de Música** e **Tema Claro/Escuro** com progresso salvo em `localStorage`.

## Como rodar localmente

O site é 100% estático (HTML + CSS + ES Modules), sem etapa de build. Como usa ES Modules, abra via servidor HTTP local:

```bash
python3 -m http.server 8768
```

Depois abra `http://localhost:8768` no navegador.

## Publicação via Git (GitHub Pages)

O repositório já inclui `.nojekyll` na raiz e utiliza apenas caminhos relativos. Basta enviar para um repositório GitHub e habilitar **Settings → Pages → Deploy from a branch (`main` / `/root`)**.

## Testes automatizados

```bash
node tests/test-content.mjs
```
