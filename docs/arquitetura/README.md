# Arquitetura e decisões tecnológicas

**Situação em 02/12/2026:** stack (**React + NestJS + TypeScript + Prisma + PostgreSQL + Object Storage**) aprovada no ADR 001 ([PR #23](https://github.com/CaioNatividade/Projeto-8-REDs/pull/23)) e Diagrama C4 de Contêineres integrado ([PR #24](https://github.com/CaioNatividade/Projeto-8-REDs/pull/24)), com revisão cruzada entre `@CaioNatividade` e `@pedro-olavo`.

Quando a equipe evoluir esta frente:

1. Vincular a issue que pede a decisão e os requisitos consultados.
2. Registrar alternativas, escolha, justificativa e consequências usando o [modelo de decisão](../modelos/decisao.md).
3. Manter a fonte editável (`.mmd` ou `.puml`) junto da exportação legível (`.png`/`.jpeg`/`.svg`) do diagrama.
4. Solicitar revisão e atualizar o índice abaixo com a versão revisada.

| Artefato | Issue | Autoria | Revisão | Situação |
| --- | --- | --- | --- | --- |
| [ADR 001 — Escolha da stack](adr-001-escolha-stack.md) | [#5](https://github.com/CaioNatividade/Projeto-8-REDs/issues/5) | `@CaioNatividade` e `@pedro-olavo` (redação assistida por IA) | Aprovado por `@pedro-olavo` ([PR #23](https://github.com/CaioNatividade/Projeto-8-REDs/pull/23)) | Aceita e integrada |
| [Diagrama C4 de Contêineres](diagrama-c4-containers.mmd) ([imagem](diagrama-c4-containers.jpeg)) | [#5](https://github.com/CaioNatividade/Projeto-8-REDs/issues/5) | `@pedro-olavo` | Aprovado por `@CaioNatividade` ([PR #24](https://github.com/CaioNatividade/Projeto-8-REDs/pull/24)) | Integrado |
| [Diagramas e modelagem do Marco 2](modelagem-marco-2/README.md) | [TT01 / #20](https://github.com/CaioNatividade/Projeto-8-REDs/issues/20) | `@isa-csilva` (escopo, referências e finalidade para o back-end) e Codex (elaboração inicial) | Revisão humana pendente | Proposta v0.1 |

Convenção sugerida: decisões numeradas como `adr-001-escolha-stack.md`; diagrama com nome descritivo, fonte editável e visualização acessível. Não preencham uma escolha tecnológica apenas para completar o modelo.

Voltar ao [mapa da documentação](../README.md).
