# Projeto 8 · Repositório Municipal de REDs

Projeto da disciplina **Desenvolvimento de Projeto Extensionista**, da UNIVASF, orientado pelo **Prof. Dr. Alexandre Braga Gomes**. A proposta é um repositório municipal para docentes encontrarem, compartilharem e avaliarem Recursos Educacionais Digitais (REDs) alinhados à BNCC, com curadoria pedagógica.

**Fase atual: organização da equipe e preparação do Marco 1.** Esta base contém guias e modelos de trabalho. Ainda não há aplicação, stack aprovada, arquitetura ou protótipo concluídos.

[Repositório no GitHub](https://github.com/CaioNatividade/Projeto-8-REDs) · [Quadro Kanban (Project #1)](https://github.com/users/CaioNatividade/projects/1) · [Marco 1](https://github.com/CaioNatividade/Projeto-8-REDs/milestone/1) · [Publicação e revisão — issue #1](https://github.com/CaioNatividade/Projeto-8-REDs/issues/1)

O repositório é **privado**, na conta CaioNatividade. `@CaioNatividade`, `@afaerla` e `@pedro-olavo` já têm acesso ativo; `@isa-csilva` está com convite enviado (pendente de aceite) e o acesso do professor Alexandre ainda precisa ser confirmado.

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

| Item                                            | Situação em 01/12/2026                           |
| ----------------------------------------------- | ------------------------------------------------ |
| Estrutura, guias e modelos | Publicados; revisão da equipe pendente |
| Repositório remoto e branches | Criados em CaioNatividade (`main` e `develop`); `@CaioNatividade`, `@afaerla` e `@pedro-olavo` ativos; convite enviado para `@isa-csilva`; acesso de Alexandre pendente |
| Quadro compartilhado, tarefas e responsáveis | [Quadro Kanban (Project #1)](https://github.com/users/CaioNatividade/projects/1) criado e vinculado; 20 issues abertas (`#1`, `#2` e `#4`–`#21`); divisão do Marco 1 alinhada em 01/12 |
| Backlog estimado e sprints | Proposta em [docs/backlog/](docs/backlog/README.md) e [sprints.md](docs/backlog/sprints.md) (PR da issue `#4` em revisão) |
| ADR, diagrama e protótipo | Stack preliminar escolhida (React + Node.js/TypeScript + Prisma + PostgreSQL); ADR (`#5`) e wireframes (`#6`) em produção |
| Relatório e envio do Marco 1 | Roteiro pronto; consolidação (`#7`) e confirmação de canal com Alexandre (`#8`) pendentes |

Ao avançar nas tarefas, atualizem esta tabela e acrescentem seus links na [organização](docs/organizacao.md). Guias e propostas publicados não significam que as revisões ou a entrega já aconteceram.

## Equipe e registro de contribuição

Caio Juan da Natividade Santos (`@CaioNatividade`), Isabelly Costa Silva (`@isa-csilva`), Pedro Olavo Negreiro Rodrigues (`@pedro-olavo`) e Rafaela da Silva Lima (`@afaerla`). Veja a distribuição atual das tarefas em [docs/organizacao.md](docs/organizacao.md).

Cada mudança deve explicar **o que foi feito, por que foi feito, quem contribuiu e como conferir o resultado**. Issues registram tarefas e decisões; pull requests (PRs) registram mudanças e revisão; documentos e versões de protótipos guardam os resultados. A participação é demonstrada por trabalho relevante e evidências, sem usar contagem de commits como medida isolada.

## Estrutura

- [docs/](docs/README.md): organização, referências e mapa dos documentos.
- [docs/arquitetura/](docs/arquitetura/README.md): decisões tecnológicas e diagramas, quando produzidos.
- [docs/prototipo/](docs/prototipo/README.md): links de versões e exportações dos wireframes.
- [docs/evidencias/](docs/evidencias/README.md): registros de resultados e verificações vinculados às tarefas.
- [docs/reunioes/](docs/reunioes/README.md): decisões e encaminhamentos das reuniões.
- [docs/entregas/](docs/entregas/README.md): organização das versões de cada marco e comprovantes de envio.
- [.github/](.github/): modelos de issues e pull requests.

O código e suas instruções de execução serão adicionados após a decisão de arquitetura. Os originais do Moodle ficam fora deste repositório. As [orientações para agentes](AGENTS.md) complementam o fluxo da equipe.
