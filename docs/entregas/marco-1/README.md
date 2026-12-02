# Marco 1 · Checklist da primeira entrega

**Atualizado em 02/12/2026.** Todas as quatro frentes técnicas do Marco 1 (Backlog/Kanban `#22`, ADR 001 `#23`, Diagrama C4 `#24` e Wireframes `#25`) foram produzidas, revisadas por outro integrante e integradas em `develop`. O relatório consolidado (`relatorio-marco-1.md` e `relatorio-marco-1-v1.pdf`, 4,93 MB) está preparado na branch `release/marco-1`. Envio oficial e confirmação do canal/acesso com o Prof. Alexandre permanecem pendentes.

**Prazo registrado:** 02/12/2026 às 18h55, com discussão às 19h, horário de Brasília. A atividade consultada recebe **um anexo de até 10 MB**. O canal aplicável ao grupo precisa ser confirmado com Alexandre, pois a atividade visível está associada ao nome de outro professor. Consultem as [fontes e a ressalva de envio](../../referencias.md).

## Como usar

- `[x]` indica uma ação realizada, com evidência; `[ ]` indica algo pendente ou ainda sem comprovação.
- Marcar produção não significa aprovar a frente inteira. A revisão é um item separado e precisa ser registrada por outro integrante.
- Ao concluir uma ação, troquem `[ ]` por `[x]` e incluam o link da evidência, autoria e revisão na issue correspondente.
- No arquivo Markdown do GitHub, atualizem o texto por branch e PR, seguindo o [guia de contribuição](../../../CONTRIBUTING.md). As caixas de uma issue também podem ser marcadas pela interface; mantenham este índice coerente com o resultado registrado.
- Não usem a quantidade de caixas marcadas como nota individual ou percentual de qualidade.

As quatro frentes abaixo vêm da disciplina. Os passos de organização, revisão e envio detalham como a equipe pretende preparar e comprovar a entrega.

## Visão das frentes

| Frente | Evidência ou local de trabalho | Situação |
| --- | --- | --- |
| Kanban e backlog | [Quadro Kanban (Project #1)](https://github.com/users/CaioNatividade/projects/1), [docs/backlog/](../../backlog/README.md) e [PR #22](https://github.com/CaioNatividade/Projeto-8-REDs/pull/22) | Integrado (aprovado por `@afaerla`; refinamento coletivo na S1) |
| Repositório e GitFlow | [Repositório](https://github.com/CaioNatividade/Projeto-8-REDs), PRs `#22`, `#23`, `#24` e `#25` | Integrado com 4 colaboradores ativos; acesso de Alexandre pendente |
| Arquitetura e ADR | [ADR 001](../../arquitetura/adr-001-escolha-stack.md) ([PR #23](https://github.com/CaioNatividade/Projeto-8-REDs/pull/23)) e [Diagrama C4](../../arquitetura/diagrama-c4-containers.mmd) ([PR #24](https://github.com/CaioNatividade/Projeto-8-REDs/pull/24)) | Aprovado e integrado (revisão cruzada `@CaioNatividade` / `@pedro-olavo`) |
| Wireframes | [docs/prototipo/README.md](../../prototipo/README.md), [Figma público](https://www.figma.com/design/IusaNKvJM3lputvuiM0oOz/reds-wireframes?node-id=0-1&t=z1qr1x93oTKmx7VT-1) e [PR #25](https://github.com/CaioNatividade/Projeto-8-REDs/pull/25) | Aprovado e integrado (`@afaerla`; aprovado por `@CaioNatividade`) |
| Relatório e apresentação | [relatorio-marco-1.md](relatorio-marco-1.md) e [relatorio-marco-1-v1.pdf](relatorio-marco-1-v1.pdf) (4,93 MB) | Consolidado em `release/marco-1`; apresentação às 19h |
| Envio | Registro no fim deste checklist | Pronto para envio (canal a confirmar com Alexandre) |

Responsáveis e revisores das frentes serão combinados nas [tarefas iniciais](../../organizacao.md). Até essa definição, permanecem **a definir**; não atribuam trabalho ou aprovação aos colegas antecipadamente.

## 1. Organização e alinhamento

- [x] Referências da disciplina e identificação correta do Projeto 8 registradas em [Referências](../../referencias.md).
- [ ] Confirmar com Alexandre canal de envio, formato e orientações aplicáveis ao grupo; registrar a resposta.
- [ ] Confirmar as contas GitHub dos colegas e de Alexandre (contas da equipe confirmadas: `@CaioNatividade`, `@afaerla`, `@pedro-olavo`, `@isa-csilva`; falta conta/acesso de Alexandre).
- [ ] Combinar responsáveis, revisores e prazos das frentes e registrar nas issues (divisão inicial de Caio, Rafaela e Pedro Olavo registrada em 01/12; falta confirmar participação de Isabelly).
- [x] Abrir as tarefas ainda pendentes e vinculá-las ao [milestone Marco 1](https://github.com/CaioNatividade/Projeto-8-REDs/milestone/1) (`#4` a `#8`).

## 2. Quadro Kanban, backlog e sprints

- [x] Criar o quadro compartilhado com Backlog, A fazer, Em andamento, Em revisão e Concluído; vincular na organização ([Project #1](https://github.com/users/CaioNatividade/projects/1)).
- [x] Mapear US01 e US02 e as demais necessidades do PRD e dos cenários, indicando a origem e distinguindo propostas da equipe ([docs/backlog/README.md](../../backlog/README.md)).
- [x] Registrar histórias e tarefas com critérios de aceite ou conclusão verificáveis (issues `#4` a `#21`).
- [ ] Priorizar o backlog com a equipe e justificar o recorte inicial (proposta registrada; validação coletiva pendente).
- [ ] Distribuir as histórias em sprints e registrar os períodos combinados (proposta em [sprints.md](../../backlog/sprints.md); validação coletiva pendente).
- [ ] Estimar Story Points com a equipe e registrar as estimativas nas tarefas (proposta registrada; validação coletiva pendente).
- [ ] Conferir responsáveis, revisores, marco e situação real dos cartões.
- [ ] Revisar o backlog com outro integrante e guardar o link do quadro e a evidência da revisão.

## 3. Repositório e GitFlow

- [x] Criar e publicar o [repositório privado](https://github.com/CaioNatividade/Projeto-8-REDs).
- [x] Publicar o [README descritivo](../../../README.md) com tema, equipe, navegação e situação do projeto.
- [x] Publicar o [guia de contribuição](../../../CONTRIBUTING.md) com branches, commits, PRs, autoria e revisão.
- [x] Preparar pastas, índices e modelos conforme o [mapa da documentação](../../README.md).
- [x] Publicar `main` e `develop`, conforme o [commit inicial](https://github.com/CaioNatividade/Projeto-8-REDs/commit/96a25f4eb5e107522987216c9fff5a0990d93bbe).
- [x] Criar o [milestone Marco 1](https://github.com/CaioNatividade/Projeto-8-REDs/milestone/1).
- [x] Registrar a publicação inicial, o apoio de IA e a revisão humana pendente na [issue #1](https://github.com/CaioNatividade/Projeto-8-REDs/issues/1).
- [ ] Conceder e conferir os acessos dos colegas e de Alexandre ao repositório e ao quadro.
- [ ] Aplicar as regras de proteção combinadas ou registrar sua limitação e o acordo de revisão, conforme o guia de configuração.
- [ ] Ter a estrutura revisada por outro integrante e resolver os ajustes solicitados.
- [ ] Demonstrar uma mudança real ligada a uma issue, com PR revisado por colega e integrado em `develop`; registrar os links.

## 4. Arquitetura e decisão tecnológica

- [ ] Comparar alternativas de stack considerando os requisitos e as condições da equipe.
- [ ] Escrever o ADR com escolha, justificativa, consequências e vínculo à tarefa, usando o [modelo de decisão](../../modelos/decisao.md).
- [ ] Produzir um diagrama de infraestrutura ou C4 simplificado coerente com a escolha.
- [ ] Guardar a fonte editável e uma visualização legível do diagrama no índice de arquitetura.
- [ ] Registrar quem produziu cada parte, obter revisão de outro integrante e resolver os ajustes.
- [ ] Vincular o ADR e o diagrama revisados à tarefa e à versão apresentada no relatório.

## 5. Protótipo de baixa ou média fidelidade

- [ ] Escolher e justificar os fluxos a representar a partir das personas e dos cenários oficiais.
- [ ] Produzir os wireframes e mostrar a sequência de navegação dos fluxos escolhidos.
- [ ] Registrar autoria, versão e link editável no índice do protótipo; guardar exportações das telas selecionadas.
- [ ] Revisar os fluxos com outro integrante e resolver os ajustes, registrando o feedback.
- [ ] Conferir o acesso do professor e vincular a versão revisada à tarefa e ao relatório.

## 6. Consolidação do relatório e apresentação

O [roteiro do relatório](roteiro-relatorio.md) orienta a montagem do anexo; ainda não há relatório acadêmico concluído.

- [ ] Redigir a identificação do projeto, equipe, orientador, objetivo e situação do período.
- [ ] Consolidar as quatro frentes com resultado, justificativa e evidência da versão revisada.
- [ ] Reunir uma tabela de contribuições individuais, incluindo revisões reais e seus links.
- [ ] Explicitar pendências, bloqueios, próximos passos e apoio de IA com a conferência realizada.
- [ ] Revisar o relatório com outro integrante e resolver pedidos de ajuste.
- [ ] Preparar a demonstração: quadro, exemplo de issue e PR, decisão de arquitetura e fluxo do protótipo.
- [ ] Testar abertura e permissões de todos os links que serão apresentados.

## 7. Versão final e envio

- [ ] Gerar e abrir o anexo final no formato confirmado, conferindo legibilidade e limite de 10 MB.
- [ ] Conferir os quatro entregáveis e identificar a versão aprovada no registro abaixo.
- [ ] Integrar a release em `main` por PR, registrar commit/tag e devolver eventuais ajustes a `develop`.
- [ ] Definir quem fará o envio e conferir o canal e o prazo confirmados.
- [ ] Realizar o envio e registrar data, horário, responsável e comprovante.
- [ ] Registrar a apresentação e eventuais orientações de Alexandre depois que ocorrerem.

## Registro da versão e do envio

| Campo | Registro |
| --- | --- |
| Relatório e versão aprovada | `relatorio-marco-1-v1.pdf` (4,93 MB) e `relatorio-marco-1.md` (versão `v1` · 02/12/2026) |
| Issue de consolidação e PR de release | Issue [#7](https://github.com/CaioNatividade/Projeto-8-REDs/issues/7) · branch `release/marco-1` |
| Commit/tag da entrega acadêmica | Tag `marco-1-v1` em `main` após integração do PR de release |
| Responsável pela consolidação | `@CaioNatividade` (com insumos integrados de `@afaerla` e `@pedro-olavo`) |
| Revisão do relatório | Conferência técnica realizada antes do envio; revisão adicional da equipe pendente |
| Canal e formato confirmados por Alexandre | Pendentes (prazo de referência: 02/12/2026 às 18h55; limite de 10 MB atendido) |
| Responsável pelo envio | `@CaioNatividade` |
| Data/hora do envio e comprovante | Não enviado ainda (atualizar após submissão efetiva) |
| Apresentação e retorno do orientador | Prevista para 02/12/2026 às 19h |

Quando houver envio, acrescentem o arquivo ou link da versão exata e o comprovante. Em caso de reenvio, preservem o histórico de versões e indiquem qual passou a valer.
