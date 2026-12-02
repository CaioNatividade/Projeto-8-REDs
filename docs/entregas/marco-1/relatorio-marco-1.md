# Relatório do Marco 1 · Projeto 8 (Repositório Municipal de REDs)

- **Instituição:** Universidade Federal do Vale do São Francisco (UNIVASF) — Curso de Análise e Desenvolvimento de Sistemas (ADS)
- **Disciplina:** Desenvolvimento de Projeto Extensionista · Semestre 2026.2
- **Projeto:** Projeto 8 — Repositório Municipal de Recursos Educacionais Digitais (REDs) Alinhados à BNCC *(arquivo oficial `Projeto 8.docx`)*
- **Orientador:** Prof. Dr. Alexandre Braga Gomes
- **Equipe:** Caio Juan da Natividade Santos (`@CaioNatividade`), Isabelly Costa Silva (`@isa-csilva`), Pedro Olavo Negreiro Rodrigues (`@pedro-olavo`) e Rafaela da Silva Lima (`@afaerla`)
- **Versão e data:** `v1` · 02/12/2026 (Módulo 1 — Discovery, Arquitetura, Backlog e Setup)

---

## 1. Identificação e contexto

O **Repositório Municipal de Recursos Educacionais Digitais (REDs) Alinhados à BNCC** resolve a dispersão de materiais didáticos na rede municipal de ensino, onde professores mantêm planos de aula, jogos, vídeos, PDFs e podcasts em pendrives e drives pessoais, levando à retrabalho constante entre escolas.

O portal proposto atende três perfis principais — **Docentes** (busca, submissão e avaliação de materiais), **Curadores Pedagógicos** (análise curricular e concessão do Selo de Qualidade Municipal) e **Moderadores** (verificação de anexos, spam e links quebrados) — incentivando o compartilhamento sob licenças abertas Creative Commons.

Este relatório consolida os quatro entregáveis do **Marco 1** (planejamento, governança GitFlow, arquitetura/ADR e wireframes), conforme as [referências da disciplina](../../referencias.md). **Nenhuma funcionalidade do sistema foi codificada nesta etapa** — o desenvolvimento do núcleo executável inicia na Sprint 1 (Marco 2, previsto para 13/01/2027).

---

## 2. Organização do trabalho, Kanban e backlog (`M1-01`)

### O que foi feito e por quê
Foram estruturados o [Quadro Kanban no GitHub Projects (#1)](https://github.com/users/CaioNatividade/projects/1), o [backlog rastreável](../../backlog/README.md) e a [proposta de sprints](../../backlog/sprints.md), somando **20 issues abertas** vinculadas ao quadro (`#1`, `#2` e `#4`–`#21`):
- **Histórias oficiais (`US01` e `US02`, issues `#9` e `#10`):** preservam literalmente os critérios de aceite de `Projeto 8.docx` (busca com autocompletar de BNCC `< 2s` e submissão com arquivo/link, licença e habilidade da BNCC).
- **Desdobramentos propostos (`US03`–`US11`, issues `#11`–`#19`):** derivados do PRD, processos e cenários das cinco personas (filtros, consulta, avaliações, curadoria, selo, ajustes/rejeição, acessibilidade AEE, perfil do autor e moderação).
- **Tarefas técnicas (`TT01`–`TT02`, issues `#20`–`#21`):** base de autenticação/modelo de dados e verificação/documentação OpenAPI do núcleo para o Marco 2.
- **Tarefas de entrega (`M1-01`–`M1-05`, issues `#4`–`#8`):** agrupadas no milestone [Marco 1](https://github.com/CaioNatividade/Projeto-8-REDs/milestone/1).

### Distribuição proposta em sprints e Story Points (escala relativa `2, 3, 5, 8`)

| Sprint | Período proposto | Objetivo | Itens | SP propostos |
| --- | --- | --- | --- | --- |
| **S0 — Discovery e Marco 1** | 29/11 a 02/12/2026 | Backlog/Kanban, ADR/diagrama, wireframes e relatório | `M1-01` (`#4`), `M1-02` (`#5`), `M1-03` (`#6`), `M1-04` (`#7`), `M1-05` (`#8`) | 25 |
| **S1 — Núcleo do catálogo** | 03/12 a 16/12/2026 | Autenticação, modelo de dados, submissão e consulta interna | `TT01` (`#20`), `US02` (`#10`), `US04` (`#12`) | 16 |
| **S2 — Curadoria e verificação** | 17/12 a 30/12/2026 | Verificação de anexos/moderação, fila de curadoria e selo | `US11` (`#19`), `US06` (`#14`), `US07` (`#15`) | 16 |
| **S3 — Busca e consolidação** | 31/12/2026 a 13/01/2027 | Busca BNCC (`< 2s`), filtros, testes e OpenAPI (Marco 2) | `US01` (`#9`), `US03` (`#11`), `TT02` (`#21`) | 13 |
| **S4 — Inclusão e colaboração** | 14/01 a 27/01/2027 | Avaliações, ajustes da curadoria, acessibilidade e perfil | `US05` (`#13`), `US08` (`#16`), `US09` (`#17`), `US10` (`#18`) | 16 |

### Quem contribuiu, como conferir e o que falta
- **Participação:** `@CaioNatividade` organizou o backlog, as issues e o quadro Kanban com apoio de IA; `@afaerla` revisou e aprovou o [PR #22](https://github.com/CaioNatividade/Projeto-8-REDs/pull/22).
- **Evidências:** [Project #1](https://github.com/users/CaioNatividade/projects/1), [docs/backlog/README.md](../../backlog/README.md), [docs/backlog/sprints.md](../../backlog/sprints.md), [evidência de 29/11](../../evidencias/2026-11-29-backlog-kanban.md) e [PR #22](https://github.com/CaioNatividade/Projeto-8-REDs/pull/22).
- **Pendências:** validar coletivamente os Story Points, datas de sprints e dividir `US02`/`US11` antes de iniciar a implementação em S1.

---

## 3. Repositório e fluxo de contribuição (`#1`, `#2`)

### O que foi feito e por quê
O repositório privado [CaioNatividade/Projeto-8-REDs](https://github.com/CaioNatividade/Projeto-8-REDs) foi estruturado com **GitFlow** (`branch de tarefa → develop → release/marco-1 → main`), [README descritivo](../../../README.md), [guia de contribuição](../../../CONTRIBUTING.md), [organização da equipe](../../organizacao.md), modelos de issue (`tarefa.md`, `sugestao.md`) e modelo de Pull Request com campos obrigatórios de autoria, evidência e apoio de IA.

O commit inicial (`96a25f4`) em `main` e a criação de `develop` foram registrados como exceção de inicialização na [issue #1](https://github.com/CaioNatividade/Projeto-8-REDs/issues/1). A partir daí, o fluxo real de **Issue → Branch → Pull Request → Revisão por colega → Merge em `develop`** foi demonstrado em produção:
- [PR #22](https://github.com/CaioNatividade/Projeto-8-REDs/pull/22) (`docs/4-backlog-kanban` → `develop`): aberto por `@CaioNatividade`, aprovado por `@afaerla`.
- [PR #23](https://github.com/CaioNatividade/Projeto-8-REDs/pull/23) (`docs/5-adr-escolha-stack` → `develop`): aberto por `@CaioNatividade`, aprovado por `@pedro-olavo`.
- [PR #24](https://github.com/CaioNatividade/Projeto-8-REDs/pull/24) (`docs/5-arquitetura-c4` → `develop`): aberto por `@pedro-olavo`, aprovado por `@CaioNatividade`.
- [PR #25](https://github.com/CaioNatividade/Projeto-8-REDs/pull/25) (`docs/6-prototipo-wireframes` → `develop`): aberto por `@afaerla`, aprovado por `@CaioNatividade`.

### Acessos e pendências
- Os quatro integrantes (`@CaioNatividade`, `@afaerla`, `@pedro-olavo` e `@isa-csilva`) já são colaboradores ativos do repositório.
- **Pendências:** confirmar a conta GitHub do Prof. Alexandre para conceder acesso ao repositório privado e ao Project `#1`, e configurar regras de proteção de branches (ou registrar limitação do plano gratuito privado).

---

## 4. Arquitetura e decisão tecnológica (`M1-02` / `#5`)

### Alternativas avaliadas e decisão
A equipe comparou três opções no [ADR 001](../../arquitetura/adr-001-escolha-stack.md): (A) **React + TypeScript + NestJS + TypeScript + Prisma + PostgreSQL + Object Storage**; (B) React + Python/Django (DRF) + PostgreSQL; e (C) Monólito Django Templates + PostgreSQL.

Foi adotada a **Alternativa A**, pelos seguintes motivos:
- **Unificação em TypeScript** no front-end (React) e no back-end (NestJS), facilitando revisão cruzada de PRs e produtividade em fluxo AI-first.
- **Alinhamento aos marcos futuros:** NestJS oferece arquitetura modular por domínio e geração nativa de **OpenAPI/Swagger** (Marco 2) + testes Jest (Marco 3); Prisma versiona migrations e seeds com tipagem segura; PostgreSQL atende relacionamentos, integridade e índices para a busca rápida (`US01 < 2s`).
- **Separação entre metadados e arquivos:** anexos da `US02` (PDFs, jogos, áudios, vídeos) ficam em **Object Storage compatível com S3/R2** (storage local em desenvolvimento), mantendo o PostgreSQL leve.
- **Segurança por perfis:** JWT + RBAC para Docente, Curador Pedagógico e Moderador (`TT01 / #20`).

### Diagrama C4 de Contêineres
Fonte editável em [diagrama-c4-containers.mmd](../../arquitetura/diagrama-c4-containers.mmd) e exportação em [diagrama-c4-containers.jpeg](../../arquitetura/diagrama-c4-containers.jpeg):

![Diagrama C4 de Contêineres — Repositório Municipal de REDs](../../arquitetura/diagrama-c4-containers.jpeg)

### Participação, conferência e pendências
- **Participação:** `@pedro-olavo` escolheu React e NestJS, produziu o Diagrama C4 ([PR #24](https://github.com/CaioNatividade/Projeto-8-REDs/pull/24)) e revisou o ADR ([PR #23](https://github.com/CaioNatividade/Projeto-8-REDs/pull/23)); `@CaioNatividade` alinhou Node.js/TypeScript + Prisma, consolidou o ADR 001 ([PR #23](https://github.com/CaioNatividade/Projeto-8-REDs/pull/23)) e revisou o Diagrama C4 ([PR #24](https://github.com/CaioNatividade/Projeto-8-REDs/pull/24)).
- **Pendências:** validar modelagem relacional e índices do PostgreSQL com `@isa-csilva` na `TT01` (`#20`) e definir provedor específico de Object Storage antes da Sprint 2 (`US11`).

---

## 5. Protótipo, fluxos e cenários (`M1-03` / `#6`)

### O que foi feito e por quê
Foram produzidos **18 wireframes de baixa/média fidelidade (`v2`)** no Figma com paridade completa entre **9 telas Desktop (`D1`–`D9`)** e **9 telas Mobile responsivo em 390 px (`M1`–`M9`)**, conectados por **15 setas visuais de navegação** e alinhados às **5 personas oficiais** de `Projeto 8.docx`:

| Persona oficial | Cenário atendido | Histórias | Desktop | Mobile (390 px) |
| --- | --- | --- | --- | --- |
| **Tânia Regina Mota** | Docente dos anos iniciais; busca rápida no celular por disciplina, ano, mídia e BNCC com download em 1 clique | `US01`, `US03`, `US04` | `D1`, `D9` | `M1`, `M2`, `M3` |
| **Fernanda Lima** | Professora de AEE; filtros de acessibilidade (fonte/contraste ampliado, linguagem simples, prancha de CAA) e comentários | `US09`, `US05` | `D1`, `D9` | `M2`, `M3` |
| **Gabriel Toledo** | Professor autor; envio com arquivo/link, BNCC e Creative Commons, estados de upload e acompanhamento no perfil | `US02`, `US10` | `D2`, `D3`, `D8` | `M6`, `M7` |
| **Valéria Campos** | Curadora pedagógica; fila de pendências, visualizador interno, checklist pedagógico, selo municipal, ajustes ou rejeição | `US06`, `US07`, `US08` | `D4` | `M8` |
| **Henrique Soares** | Estagiário de tecnologia educacional (moderador); links quebrados, denúncias de spam e verificação de anexos | `US11` | `D5` | `M9` |
| **Acesso e perfis** | Login e cadastro com seleção de perfil (Docente, Curador pedagógico e Moderador) | `TT01` | `D6`, `D7` | `M4`, `M5` |

- **Link público do protótipo (testado sem login):** [Figma — `reds-wireframes` (v2 · Página 2 / Fluxos completos)](https://www.figma.com/design/IusaNKvJM3lputvuiM0oOz/reds-wireframes?node-id=0-1&t=z1qr1x93oTKmx7VT-1)
- **Participação e revisão:** produzido e exportado por `@afaerla` ([PR #25](https://github.com/CaioNatividade/Projeto-8-REDs/pull/25)); revisado e aprovado por `@CaioNatividade` com verificação de acesso público sem login.

### Fluxo Desktop (`D1`–`D9`)
![Fluxo completo Desktop](../../prototipo/fluxo-desktop.png)

### Fluxo Mobile 390 px (`M1`–`M9`)
![Fluxo completo Mobile](../../prototipo/fluxo-mobile.png)

---

## 6. Contribuições individuais e uso transparente de IA

| Integrante | Contribuição concreta no Marco 1 | Issues | Evidência / PR | Revisão realizada ou recebida |
| --- | --- | --- | --- | --- |
| **Caio Juan da Natividade Santos** (`@CaioNatividade`) | Publicação inicial do repositório e GitFlow, estruturação do checklist/roteiro, backlog/Kanban (Project `#1`), definição do back-end e consolidação do ADR 001, revisão de PRs e consolidação da release do Marco 1 | `#1`, `#2`, `#4`, `#5`, `#7`, `#8` | Commit `96a25f4`, [PR #3](https://github.com/CaioNatividade/Projeto-8-REDs/pull/3), [PR #22](https://github.com/CaioNatividade/Projeto-8-REDs/pull/22), [PR #23](https://github.com/CaioNatividade/Projeto-8-REDs/pull/23) | Revisou e aprovou [PR #24](https://github.com/CaioNatividade/Projeto-8-REDs/pull/24) e [PR #25](https://github.com/CaioNatividade/Projeto-8-REDs/pull/25); recebeu aprovação de `@afaerla` (#22) e `@pedro-olavo` (#23) |
| **Rafaela da Silva Lima** (`@afaerla`) | Produção dos 18 wireframes (`D1`–`D9` e `M1`–`M9`) e fluxos visuais no Figma (`v2`), exportações em alta resolução e atualização do índice do protótipo | `#4`, `#6` | [PR #25](https://github.com/CaioNatividade/Projeto-8-REDs/pull/25), [docs/prototipo/README.md](../../prototipo/README.md), Figma `v2` | Revisou e aprovou [PR #22](https://github.com/CaioNatividade/Projeto-8-REDs/pull/22); recebeu aprovação de `@CaioNatividade` (#25) |
| **Pedro Olavo Negreiro Rodrigues** (`@pedro-olavo`) | Definição de React no front-end e NestJS na API, criação e refinamento do Diagrama C4 de Contêineres (`.mmd` e `.jpeg`) | `#5` | [PR #24](https://github.com/CaioNatividade/Projeto-8-REDs/pull/24), [diagrama-c4-containers.mmd](../../arquitetura/diagrama-c4-containers.mmd) | Revisou e aprovou [PR #23](https://github.com/CaioNatividade/Projeto-8-REDs/pull/23); recebeu aprovação de `@CaioNatividade` (#24) |
| **Isabelly Costa Silva** (`@isa-csilva`) | Ingressou como colaboradora ativa no repositório; sem artefato ou revisão registrada nesta etapa do Marco 1 (atuação prevista na modelagem de banco de dados na Sprint 1 — `TT01 / #20`) | — | Colaboradora ativa no repositório | Pendente de participação a partir da Sprint 1 |

### Transparência sobre apoio de IA (abordagem AI-first)
A disciplina incentiva a abordagem **AI-first** com revisão humana. Neste Marco 1, assistentes de IA (Codex, Antigravity e Claude) auxiliaram na estruturação dos guias de governança, organização inicial das 20 issues/backlog, refinamento do código Mermaid do Diagrama C4, redação estruturada do ADR 001 e consolidação deste relatório. **Todas as decisões técnicas (stack, personas, fluxos e divisão de tarefas) foram tomadas pela equipe**, e os entregáveis principais (`#22`, `#23`, `#24` e `#25`) passaram por revisão humana cruzada em Pull Requests no GitHub.

---

## 7. Pendências e próxima etapa (Sprint 1 — 03/12 a 16/12/2026)

- **Alinhamento com o Prof. Alexandre (`#8`):** confirmar o canal oficial de envio do Marco 1 (a atividade visível no Moodle traz o nome do Prof. José Amancio) e obter sua conta GitHub para liberar acesso ao repositório privado e ao Project `#1`.
- **Refinamento do backlog:** validar coletivamente Story Points, datas de sprints e decompor `US02`/`US11` antes de codificar.
- **Início da Sprint 1 (rumo ao Marco 2 em 13/01/2027):** iniciar `TT01 (#20)` (setup React + NestJS + Prisma + PostgreSQL, autenticação/RBAC e modelagem de dados com `@isa-csilva`), `US02 (#10)` (submissão) e `US04 (#12)` (consulta interna).

---

## 8. Referências e links dos artefatos

- **Repositório GitHub:** https://github.com/CaioNatividade/Projeto-8-REDs
- **Quadro Kanban (GitHub Projects #1):** https://github.com/users/CaioNatividade/projects/1
- **Milestone Marco 1:** https://github.com/CaioNatividade/Projeto-8-REDs/milestone/1
- **ADR 001 (Escolha da Stack):** `docs/arquitetura/adr-001-escolha-stack.md` ([PR #23](https://github.com/CaioNatividade/Projeto-8-REDs/pull/23))
- **Diagrama C4 (Fonte + Imagem):** `docs/arquitetura/diagrama-c4-containers.mmd` e `.jpeg` ([PR #24](https://github.com/CaioNatividade/Projeto-8-REDs/pull/24))
- **Protótipo no Figma (acesso público sem login):** https://www.figma.com/design/IusaNKvJM3lputvuiM0oOz/reds-wireframes?node-id=0-1&t=z1qr1x93oTKmx7VT-1 ([PR #25](https://github.com/CaioNatividade/Projeto-8-REDs/pull/25))
- **Fontes da disciplina e especificação oficial (`Projeto 8.docx`):** [docs/referencias.md](../../referencias.md)
