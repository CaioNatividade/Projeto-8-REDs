# Diagramas do Marco 2

- **Situação** · Proposta v0.1 para revisão da equipe, preparada em 11/12/2026.
- **Origem** · [TT01 (#20) — Autenticação, perfis e modelo de dados](https://github.com/CaioNatividade/Projeto-8-REDs/issues/20).
- **Responsabilidade de modelagem** · Isabelly Costa Silva, conforme a [organização da equipe](../../organizacao.md).
- **Preparação e revisão** · Isabelly Costa Silva definiu o escopo dos três diagramas, indicou o PDF do Projeto 8 e a documentação técnica como referências e orientou a proposta para a implementação do back-end. O Codex apoiou a análise das referências e elaborou a primeira versão dos diagramas. A revisão técnica está pendente, com Caio Natividade como revisor sugerido pelo back-end.

O projeto é o Repositório Municipal de Recursos Educacionais Digitais (REDs) alinhados à BNCC. Os diagramas partem da especificação do Projeto 8 disponibilizada em PDF, em especial o processo To-Be e o PRD (p. 1), US01 e US02 (p. 2) e os cenários das personas (p. 2–4). A arquitetura aceita usa NestJS, Prisma, PostgreSQL e armazenamento de objetos. O recorte segue a [proposta de sprints](../../backlog/sprints.md), com S1–S3 para o núcleo do Marco 2 e S4 para as evoluções assinaladas. [ADR 001](../adr-001-escolha-stack.md) · [Backlog](../../backlog/README.md) · [Referências da disciplina](../../referencias.md)

| Diagrama | Visualização | Fonte editável | Uso na revisão |
| --- | --- | --- | --- |
| Casos de uso | [SVG](diagrama-casos-de-uso.svg) | [PlantUML](diagrama-casos-de-uso.puml) | Conferir o que docente, curador e moderador podem fazer e o que a submissão exige. |
| Classes do domínio | [SVG](diagrama-classes.svg) | [PlantUML](diagrama-classes.puml) | Conferir responsabilidades, estados e multiplicidades. Os métodos indicam comportamentos do domínio. |
| Modelo relacional (DER) | [SVG](modelo-relacional.svg) | [PlantUML](modelo-relacional.puml) | Revisar tabelas, tipos, nulabilidade, chaves e cardinalidades antes de definir o schema Prisma e as migrations. |

## Ordem de implementação proposta

| Sprint | Fluxos | Persistência a revisar com o back-end |
| --- | --- | --- |
| S1 | Autenticação, submissão e consulta controlada (TT01, US02, US04). | Usuários e perfis, licenças, recursos, material e catálogo BNCC. Criar migration inicial e seed fictício para permitir a integração do primeiro fluxo. |
| S2 | Fila de curadoria, aprovação com selo e verificação dos materiais (US06, US07, US11). | Registrar decisões de curadoria e ocorrências de moderação. Aplicar o critério de publicação descrito abaixo. |
| S3 | Autocompletar, busca por habilidade, filtros e verificação do núcleo (US01, US03, TT02). | Consultar vínculos BNCC, combinar filtros e observar os índices com dados representativos. |
| S4 | Avaliação com comentários, ajustes ou rejeição, acessibilidade e acompanhamento do autor (US05, US08, US09, US10). | Ampliar os resultados da curadoria. Acrescentar avaliação, adaptações e eventos de download. |

## Regras para o schema e a API

### Submissão e autoria

- A US02 exige **arquivo ou link, licença e pelo menos uma habilidade BNCC**. Para o primeiro incremento, propõe-se um material por RED, de origem `ARQUIVO` ou `LINK`. O autor vem da identidade autenticada. Cada conta tem um perfil: `DOCENTE`, `CURADOR`, `MODERADOR` ou `ADMIN` (incluído após orientação do professor para gestão de acessos e atribuição de perfis pela Secretaria/administração). O cadastro público cria apenas contas `DOCENTE`; o primeiro `ADMIN` é provisionado via seed/configuração inicial e pode promover ou alterar o perfil de outras contas. A API deve aplicar as permissões do perfil atribuído à conta.
- Usar FKs para autor, licença e habilidades. A PK composta de `recurso_habilidade` evita vínculos repetidos. No fluxo de submissão, validar a seleção de habilidades e gravar **RED, material e vínculos na mesma transação**. As chaves do DER permitem no máximo um material por RED e zero ou mais vínculos. O fluxo transacional da API precisa garantir o mínimo de um material e um vínculo para cada RED submetido.
- Aplicar na migration um `CHECK` que combine a origem com os campos. A origem `LINK` exige URL preenchida e chave nula. A origem `ARQUIVO` exige chave preenchida e URL nula. O binário fica no storage. Um arquivo entra com verificação `PENDENTE`, e um link usa `NAO_APLICAVEL` para a verificação de arquivo.
- Para o cadastro local proposto, gravar e-mail normalizado com unicidade e persistir o hash da senha. Usar códigos únicos para habilidades e licenças. Em `ano_escolar`, aplicar unicidade ao par `(etapa, rotulo)`. O domínio de `tipo_midia` começa com vídeo, jogo, PDF e podcast, conforme o PRD.

### Curadoria, moderação e acesso

- Cada submissão começa com `status_curadoria = PENDENTE` e `bloqueado_moderacao = false`. Somente o curador registra decisão pedagógica. Para aprovar, conferir a elegibilidade do material e, na mesma transação, registrar o resultado `APROVADO` com recurso, curador e data e atualizar o estado do RED. O selo é derivado da aprovação vigente.
- Um RED pode aparecer no catálogo e ter seu material disponibilizado quando **está aprovado, está sem bloqueio de moderação e o material é link ou tem verificação de arquivo `LIBERADO`**. Aplicar o mesmo predicado na listagem, no detalhe e na liberação do material. Um arquivo com verificação `PENDENTE` ou `REPROVADO` fica indisponível ao catálogo. Na S1, a consulta usa dados controlados.
- A moderação registra tipo da ocorrência (spam, link quebrado ou anexo), ação, detalhes, responsável e data. Se a ação mudar a disponibilidade, atualizar o bloqueio do RED junto com o registro da ocorrência. Em S4, acrescentar `AJUSTES_SOLICITADOS` e `REJEITADO` ao fluxo de curadoria, exigindo justificativa, conforme o backlog. A política de reenvio fica para revisão.

### Consultas e índices

- A US01 exige autocompletar e resultado em menos de dois segundos. A proposta inicial usa o prefixo do código normalizado, como `EF06CI`, para sugerir habilidades e o código completo selecionado para buscar recursos. A descrição ajuda a pessoa a escolher a habilidade. Validar o alvo de tempo no fluxo combinado com a TT02 e registrar ambiente, volume e condições da medição.
- A proposta usa os **metadados curriculares das habilidades** para os filtros de disciplina e ano. Uma habilidade pertence a um componente curricular e pode se aplicar a mais de um ano, por meio de `habilidade_ano`. A carga do catálogo deve registrar os anos válidos conforme a fonte escolhida. Na combinação de habilidade, disciplina e ano, aplicar essas condições à **mesma habilidade vinculada**. O tipo de mídia é filtrado no RED. Confirmar com a equipe se o catálogo também precisa guardar o ano de aplicação indicado pelo autor.
- Os índices iniciais propostos para a migration são `recurso_habilidade (habilidade_id, recurso_id)`, `habilidade_ano (ano_id, habilidade_id)` e `recurso (status_curadoria, criado_em)`, além das PKs. Para histórico, usar `decisao_curadoria (recurso_id, registrada_em)` e `ocorrencia_moderacao (recurso_id, registrada_em)`. Conferir o plano de consulta da busca por código e do autocompletar com a massa de testes antes de acrescentar índices.
- Para S4, propõe-se uma avaliação por par RED/docente, com comentário opcional e `CHECK` de 1 a 5 estrelas. Adaptações são cadastradas em relação N:N. `evento_download` permite contar liberações de download de arquivos por RED. A definição de contagem de links e a forma de deduplicação ficam para a US10.

## Cenários para a revisão com o back-end

| Cenário | Resultado esperado |
| --- | --- |
| Criar um RED por arquivo e outro por link, ambos com licença e habilidade válida. | Cada submissão cria um RED pendente, um material coerente com a origem e seus vínculos BNCC. |
| Submeter sem material, licença ou habilidade, ou indicar um código inexistente. | A API rejeita a submissão e nenhum registro parcial fica persistido. |
| Buscar `EF06CI05` com REDs pendentes e publicados de teste. | O autocompletar sugere a habilidade e a busca retorna cada RED elegível uma vez. |
| Procurar um RED por disciplina e ano que aparecem em habilidades diferentes do mesmo recurso. | O filtro combinado exige uma mesma habilidade que satisfaça as duas condições. |
| Tentar aprovar arquivo ainda pendente de verificação e consultar seu material pelo identificador. | A aprovação do arquivo pendente é recusada. O catálogo, o detalhe publicado e o acesso ao material continuam bloqueados. |
| Aprovar um RED elegível e depois bloqueá-lo por moderação. | O primeiro passo registra o curador e torna o RED visível com selo. O segundo preserva a aprovação no histórico e retira o RED do acesso pelo catálogo. |

Para fechar o contrato da S1, revisar na TT01 a origem dos dados BNCC e as escolhas propostas de perfil por conta, material por RED e filtros curriculares. A [TT02 (#21)](https://github.com/CaioNatividade/Projeto-8-REDs/issues/21) reúne a execução real dessas verificações, a documentação da API e as evidências do marco. [Fluxo de contribuição](../../../CONTRIBUTING.md)

## Como atualizar os diagramas

Edite os arquivos `.puml` e gere novamente os SVGs com PlantUML. Execute o comando na raiz do projeto com o JAR disponível localmente.

```sh
java -jar plantuml.jar -charset UTF-8 -tsvg "docs/arquitetura/modelagem-marco-2/*.puml"
```
