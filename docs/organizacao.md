# Organização da equipe

O quadro do GitHub Projects será o ponto de entrada das tarefas; o repositório guarda os arquivos e o histórico. As atualizações para Alexandre apontam para resultados verificáveis. O [guia de contribuição](../CONTRIBUTING.md) explica como participar e o [checklist do Marco 1](entregas/marco-1/README.md) acompanha a preparação da entrega.

## Acessos e equipe

| Recurso | Situação |
| --- | --- |
| Repositório GitHub | [CaioNatividade/Projeto-8-REDs](https://github.com/CaioNatividade/Projeto-8-REDs), privado; `main` e `develop` publicadas |
| Quadro GitHub Projects | [Quadro Kanban (Project #1)](https://github.com/users/CaioNatividade/projects/1), vinculado ao repositório |
| Marco 1 no GitHub (milestone) | [Marco 1](https://github.com/CaioNatividade/Projeto-8-REDs/milestone/1) |
| Protótipo compartilhado | Em produção na [issue #6](https://github.com/CaioNatividade/Projeto-8-REDs/issues/6) |

| Integrante | Conta GitHub | Responsabilidades e revisões (alinhamento de 01/12/2026) |
| --- | --- | --- |
| Caio Juan da Natividade Santos | [@CaioNatividade](https://github.com/CaioNatividade) (ativo) | Organização (`#1`, `#2`), Backlog e Kanban (`#4`), back-end no ADR (`#5`), canal de envio (`#8`) e revisão de PRs |
| Isabelly Costa Silva | [@isa-csilva](https://github.com/isa-csilva) (convite pendente) | Banco de dados nas próximas etapas; tarefas do Marco 1 a confirmar com ela |
| Pedro Olavo Negreiro Rodrigues | [@pedro-olavo](https://github.com/pedro-olavo) (ativo) | Front-end (React), Arquitetura/ADR e diagrama (`#5`) e revisão dos wireframes (`#6`) |
| Rafaela da Silva Lima | [@afaerla](https://github.com/afaerla) (ativa) | Wireframes (`#6`), consolidação do relatório (`#7`) e revisão do PR de backlog (`#4`) |

Os nomes vêm da [referência da equipe](referencias.md). Nenhuma tarefa, autoria de artefato ou revisão é atribuída automaticamente por constar nesta tabela.

## Quadro e campos

Criem o quadro conforme a [configuração do GitHub](configuracao-github.md), com estas visões:

- **Kanban por status:** Backlog, A fazer, Em andamento, Em revisão e Concluído.
- **Tabela por responsável:** responsável, revisor, status, sprint, milestone, Story Points e prazo.
- **Visão do Marco 1:** tarefas do marco com links para suas evidências.

| Status | Quando usar |
| --- | --- |
| Backlog | Necessidade registrada, ainda não selecionada |
| A fazer | Tarefa combinada, com responsável e critério de conclusão |
| Em andamento | Trabalho iniciado; registrar bloqueios e próxima ação na issue |
| Em revisão | Resultado disponível e revisão solicitada |
| Concluído | Critérios atendidos, revisão registrada e evidências vinculadas |

Story Points representam esforço e incerteza relativos, estimados pela equipe; não são horas nem nota individual. Usem uma escala simples, como 1, 2, 3, 5 e 8, e dividam tarefas grandes. Não preencham estimativas fictícias para completar o quadro.

## Tarefas iniciais a abrir no GitHub

A estrutura do [checklist da primeira entrega](entregas/marco-1/README.md) e do roteiro do relatório é acompanhada na [issue #2](https://github.com/CaioNatividade/Projeto-8-REDs/issues/2). Marquem os avanços com evidência e mantenham a revisão separada da produção.

Esta lista é uma pauta de organização. A issue da publicação inicial já existe; criem as demais com o modelo **Tarefa da equipe** e substituam a coluna de vínculo pelos links reais. Definam responsáveis e revisores com o grupo.

| Tarefa | Critério de conclusão | Evidência esperada | Issue |
| --- | --- | --- | --- |
| Publicar a base e configurar os acessos | Repositório, branches, quadro e acesso dos quatro integrantes e de Alexandre conferidos | URL e checklist de configuração com revisão | [#1 — publicação feita; convites enviados; acesso de Alexandre e revisão pendentes](https://github.com/CaioNatividade/Projeto-8-REDs/issues/1) |
| Organizar backlog e sprints | Histórias rastreáveis ao documento oficial, distribuídas em sprints e estimadas | Quadro com tarefas e estimativas revisadas | [#4 — M1-01 (Caio; revisão @afaerla)](https://github.com/CaioNatividade/Projeto-8-REDs/issues/4) |
| Preparar arquitetura e ADR | Stack justificada e diagrama de infraestrutura ou C4 simplificado revisados | ADR e diagrama com fontes editáveis | [#5 — M1-02 (@pedro-olavo e @CaioNatividade)](https://github.com/CaioNatividade/Projeto-8-REDs/issues/5) |
| Preparar wireframes | Fluxos baseados nas personas e cenários do Projeto 8, com revisão | Link da versão e exportações selecionadas | [#6 — M1-03 (@afaerla; revisão @pedro-olavo / @CaioNatividade)](https://github.com/CaioNatividade/Projeto-8-REDs/issues/6) |
| Consolidar e conferir o Marco 1 | Quatro entregáveis conferidos, autoria/evidências reunidas e arquivo de envio revisado | Índice do marco e versão aprovada do relatório | [#7 — M1-04 (@afaerla; revisão @CaioNatividade)](https://github.com/CaioNatividade/Projeto-8-REDs/issues/7) |
| Confirmar canal de envio e apresentar o andamento | Orientação de Alexandre registrada, acessos conferidos e envio comprovado quando realizado | Registro da orientação e comprovante de envio | [#8 — M1-05 (@CaioNatividade)](https://github.com/CaioNatividade/Projeto-8-REDs/issues/8) |

As tarefas de arquitetura, backlog e protótipo serão executadas nos pedidos e nas issues correspondentes. Este documento organiza o trabalho; não substitui os entregáveis.

## Rotina do grupo

No início de cada ciclo, escolham o que entra em **A fazer**, combinem responsáveis e revisores e registrem a duração da sprint. Ao trabalhar, atualizem a issue quando houver resultado, bloqueio ou mudança de plano. Evitem esperar pela reunião para expor um impedimento.

Nas reuniões, confiram o que mudou, abram evidências e registrem apenas decisões e encaminhamentos usando o [modelo de reunião](modelos/registro-reuniao.md). Decisões que afetam uma tarefa devem aparecer também na issue correspondente.

Um integrante pode consolidar o resumo para Alexandre em rodízio; os demais conferem os trechos referentes às próprias contribuições. A comunicação deve refletir o [progresso real](acompanhamento.md).

## Próximas decisões da equipe

- Confirmar contas, responsável pela configuração do GitHub e acesso do orientador.
- Distribuir as tarefas iniciais e revisões.
- Combinar a sprint de preparação e estimar seu trabalho.
- Confirmar com Alexandre o canal de envio do Marco 1, sem perder de vista o prazo registrado nas [referências](referencias.md).
