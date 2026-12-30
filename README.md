# Projeto 8 · Repositório Municipal de REDs

Projeto da disciplina **Desenvolvimento de Projeto Extensionista**, da UNIVASF, orientado pelo **Prof. Dr. Alexandre Braga Gomes**. A proposta é um repositório municipal para docentes encontrarem, compartilharem e avaliarem Recursos Educacionais Digitais (REDs) alinhados à BNCC, com curadoria pedagógica.

**Fase atual: Marco 1 consolidado (`marco-1-v1`) — preparação para a Sprint 1 (Marco 2).** Todos os quatro entregáveis de discovery, backlog/Kanban, arquitetura (ADR + Diagrama C4) e wireframes foram produzidos, revisados por colegas em Pull Requests e consolidados no [Relatório do Marco 1](docs/entregas/marco-1/relatorio-marco-1.md) ([PDF](docs/entregas/marco-1/relatorio-marco-1-v1.pdf)).

[Repositório no GitHub](https://github.com/CaioNatividade/Projeto-8-REDs) · [Quadro Kanban (Project #1)](https://github.com/users/CaioNatividade/projects/1) · [Marco 1](https://github.com/CaioNatividade/Projeto-8-REDs/milestone/1) · [Protótipo Figma (público)](https://www.figma.com/design/IusaNKvJM3lputvuiM0oOz/reds-wireframes?node-id=0-1&t=z1qr1x93oTKmx7VT-1)

O repositório é **privado**, na conta CaioNatividade. Os quatro integrantes (`@CaioNatividade`, `@afaerla`, `@pedro-olavo` e `@isa-csilva`) já são colaboradores ativos; o acesso do professor Alexandre depende apenas da confirmação da conta dele.

## Para quem está chegando

| Quero…                                       | Onde começar                                            |
| -------------------------------------------- | ------------------------------------------------------- |
| Contribuir pela primeira vez                 | [Guia de contribuição](CONTRIBUTING.md)                 |
| Ver tarefas, responsáveis e andamento        | [Organização da equipe](docs/organizacao.md)            |
| Saber onde guardar cada arquivo              | [Mapa da documentação](docs/README.md)                  |
| Conferir o que falta para a primeira entrega | [Checklist do Marco 1](docs/entregas/marco-1/README.md) |
| Acompanhar o trabalho como professor         | [Guia de acompanhamento](docs/acompanhamento.md)        |
| Configurar o espaço compartilhado no GitHub  | [Configuração do GitHub](docs/configuracao-github.md)   |

## O que estamos construindo

O projeto parte de materiais hoje dispersos em drives e arquivos pessoais. O portal deverá reunir busca por disciplina, ano, habilidade da BNCC e mídia; submissão de recursos com licença e alinhamento curricular; avaliações; e curadoria pedagógica. A interpretação detalhada e a priorização serão registradas no backlog, com referência ao documento oficial.

O **Marco 1** reúne quatro frentes: backlog e sprints com Story Points; repositório com GitFlow; arquitetura com decisão tecnológica e diagrama; e wireframes baseados nas personas e cenários. Consulte as [referências da disciplina](docs/referencias.md) antes de produzir esses itens.

## Situação verificável

| Item                                            | Situação em 02/12/2026                           |
| ----------------------------------------------- | ------------------------------------------------ |
| Estrutura, guias e GitFlow | Publicados e demonstrados em 4 PRs revisados por colegas (`#22`, `#23`, `#24`, `#25`) |
| Repositório remoto e acessos | `main` e `develop` sincronizadas; os 4 integrantes são colaboradores ativos; acesso de Alexandre pendente |
| Quadro Kanban, backlog e sprints | [Project #1](https://github.com/users/CaioNatividade/projects/1) com 20 issues, [backlog](docs/backlog/README.md) e [sprints](docs/backlog/sprints.md) integrados ([PR #22](https://github.com/CaioNatividade/Projeto-8-REDs/pull/22)) |
| Arquitetura, ADR e Diagrama C4 | [ADR 001](docs/arquitetura/adr-001-escolha-stack.md) ([PR #23](https://github.com/CaioNatividade/Projeto-8-REDs/pull/23)) e [Diagrama C4](docs/arquitetura/diagrama-c4-containers.mmd) ([PR #24](https://github.com/CaioNatividade/Projeto-8-REDs/pull/24)) aprovados e integrados |
| Wireframes (baixa/média fidelidade) | 18 telas (v2) e fluxos no [Figma público](https://www.figma.com/design/IusaNKvJM3lputvuiM0oOz/reds-wireframes?node-id=0-1&t=z1qr1x93oTKmx7VT-1) e em [docs/prototipo/](docs/prototipo/README.md) ([PR #25](https://github.com/CaioNatividade/Projeto-8-REDs/pull/25)) |
| Relatório e envio do Marco 1 | [Relatório Markdown](docs/entregas/marco-1/relatorio-marco-1.md) e [PDF v1 (4,93 MB)](docs/entregas/marco-1/relatorio-marco-1-v1.pdf) prontos na release `marco-1-v1`; confirmação de canal/envio pendente |

Ao avançar nas tarefas, atualizem esta tabela e acrescentem seus links na [organização](docs/organizacao.md). Guias e propostas publicados não significam que as revisões ou a entrega já aconteceram.

## Equipe e registro de contribuição

Caio Juan da Natividade Santos (`@CaioNatividade`), Isabelly Costa Silva (`@isa-csilva`), Pedro Olavo Negreiro Rodrigues (`@pedro-olavo`) e Rafaela da Silva Lima (`@afaerla`). Veja a distribuição atual das tarefas em [docs/organizacao.md](docs/organizacao.md).

Cada mudança deve explicar **o que foi feito, por que foi feito, quem contribuiu e como conferir o resultado**. Issues registram tarefas e decisões; pull requests (PRs) registram mudanças e revisão; documentos e versões de protótipos guardam os resultados. A participação é demonstrada por trabalho relevante e evidências, sem usar contagem de commits como medida isolada.

## Estrutura

- [backend/](backend/README.md): API em NestJS, Prisma e PostgreSQL.
- [frontend/](frontend/README.md): aplicação web em React.
- [docs/](docs/README.md): organização, referências e mapa dos documentos.
- [docs/arquitetura/](docs/arquitetura/README.md): decisões tecnológicas e diagramas, quando produzidos.
- [docs/prototipo/](docs/prototipo/README.md): links de versões e exportações dos wireframes.
- [docs/evidencias/](docs/evidencias/README.md): registros de resultados e verificações vinculados às tarefas.
- [docs/reunioes/](docs/reunioes/README.md): decisões e encaminhamentos das reuniões.
- [docs/entregas/](docs/entregas/README.md): organização das versões de cada marco e comprovantes de envio.
- [.github/](.github/): modelos de issues e pull requests.

As instruções de execução ficam no README de cada aplicação. Os originais do Moodle ficam fora deste repositório. As [orientações para agentes](AGENTS.md) complementam o fluxo da equipe.
