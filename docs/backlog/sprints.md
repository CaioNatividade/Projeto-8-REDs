# Proposta de sprints

**Planejamento inicial de 29/11/2026; não validado pela equipe.** Esta distribuição prepara o entregável de planejamento do Marco 1. Os períodos são uma proposta ajustável, não datas combinadas com os colegas.

[Backlog e critérios](README.md) · [Quadro Kanban](https://github.com/users/CaioNatividade/projects/1) · [Referências da disciplina](../referencias.md)

## Distribuição inicial

| Sprint proposta | Período proposto | Objetivo | Itens | SP propostos |
| --- | --- | --- | --- | --- |
| S0 — Discovery e preparação do Marco 1 | 29/11 a 02/12/2026 | Preparar backlog/quadro, ADR/diagrama, wireframes e relatório. As tarefas #1 e #2 também entram na conferência, sem estimativa nova atribuída pelo agente. | [M1-01](https://github.com/CaioNatividade/Projeto-8-REDs/issues/4), [M1-02](https://github.com/CaioNatividade/Projeto-8-REDs/issues/5), [M1-03](https://github.com/CaioNatividade/Projeto-8-REDs/issues/6), [M1-04](https://github.com/CaioNatividade/Projeto-8-REDs/issues/7), [M1-05](https://github.com/CaioNatividade/Projeto-8-REDs/issues/8) | 25 |
| S1 — Núcleo do catálogo | 03/12 a 16/12/2026 | Preparar acesso, dados, submissão e consulta em ambiente de desenvolvimento com dados controlados. O acesso público a recursos ainda depende de S2. | [TT01](https://github.com/CaioNatividade/Projeto-8-REDs/issues/20), [US02](https://github.com/CaioNatividade/Projeto-8-REDs/issues/10), [US04](https://github.com/CaioNatividade/Projeto-8-REDs/issues/12) | 16 |
| S2 — Curadoria e verificação dos materiais | 17/12 a 30/12/2026 | Refinar US11 e preparar verificação de materiais, análise da curadoria e aprovação com selo antes de disponibilizar recursos. | [US11](https://github.com/CaioNatividade/Projeto-8-REDs/issues/19), [US06](https://github.com/CaioNatividade/Projeto-8-REDs/issues/14), [US07](https://github.com/CaioNatividade/Projeto-8-REDs/issues/15) | 16 |
| S3 — Busca e consolidação do núcleo | 31/12/2026 a 13/01/2027 | Preparar busca por BNCC e filtros; verificar critérios e reunir documentação/evidências do núcleo para o Marco 2. | [US01](https://github.com/CaioNatividade/Projeto-8-REDs/issues/9), [US03](https://github.com/CaioNatividade/Projeto-8-REDs/issues/11), [TT02](https://github.com/CaioNatividade/Projeto-8-REDs/issues/21) | 13 |
| S4 — Inclusão, colaboração e acompanhamento | 14/01 a 27/01/2027 | Evoluir avaliações, ajustes da curadoria, metadados de acessibilidade e acompanhamento do autor. A acessibilidade da interface é considerada desde S1. | [US05](https://github.com/CaioNatividade/Projeto-8-REDs/issues/13), [US08](https://github.com/CaioNatividade/Projeto-8-REDs/issues/16), [US09](https://github.com/CaioNatividade/Projeto-8-REDs/issues/17), [US10](https://github.com/CaioNatividade/Projeto-8-REDs/issues/18) | 16 |

S0 é um ciclo curto de preparação. S1 a S4 usam janelas propostas de duas semanas. A soma dos pontos permite comparar recortes; os pontos de documentação de S0 e os de implementação não são uma base de velocidade conhecida.

O guia consultado registra o Marco 2 para 13/01/2027. A proposta usa S1–S3 para preparar seu núcleo e S4 para evoluções. O período de festas pode reduzir a disponibilidade e precisa ser discutido antes de o grupo assumir qualquer compromisso. As fases posteriores devem ser refinadas conforme o trabalho real.

## Dependências e ordem dentro das sprints

- **S0:** definir as frentes e o backlog orienta o ADR e os wireframes; o relatório consolida as versões efetivamente produzidas. Confirmar o canal de envio com Alexandre continua pendente.
- **S1:** TT01 fundamenta US02. US04 pode ser construída e verificada com dados de teste, preservando o bloqueio da disponibilização pública até S2.
- **S2:** decompor US11 em tarefas menores e definir a verificação dos anexos. US06 permite a análise; US07 depende das verificações e da análise para disponibilizar o material.
- **S3:** usar o catálogo aprovado para verificar US01 e US03. TT02 reúne critérios, condições de teste, API e evidências do núcleo realmente implementado.
- **S4:** US05 alimenta as avaliações consultadas em US10; US08, US09 e US10 precisam ter suas políticas e limites refinados.

Datas, dependências e recortes podem ser ajustados pela equipe. Não tratem o registro no campo Sprint como aceite automático do planejamento.

## O que falta para aceitar o plano

- [ ] Conferir disponibilidade de cada integrante e definir responsáveis e revisores.
- [ ] Discutir prioridade e tamanho das histórias com a equipe.
- [ ] Refinar e dividir US02/US11 se não couberem na capacidade acordada.
- [ ] Revisar estimativas, datas e dependências e registrar participantes e motivos.
- [ ] Registrar revisão da proposta e atualizar as issues e os campos do quadro.

Nenhuma sprint de implementação começou por esta publicação. As histórias permanecem em Backlog até serem selecionadas pelo grupo.
