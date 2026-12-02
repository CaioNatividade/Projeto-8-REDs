# ADR 001 · Escolha da stack tecnológica do Repositório Municipal de REDs

- **Status:** aceita (aprovada por `@pedro-olavo` no [PR #23](https://github.com/CaioNatividade/Projeto-8-REDs/pull/23)).
- **Data:** 02/12/2026.
- **Issue de origem:** [#5 — M1-02: Definir stack, ADR e diagrama de arquitetura](https://github.com/CaioNatividade/Projeto-8-REDs/issues/5).
- **Autores e contribuições:** `@CaioNatividade` (alinhamento do back-end Node.js/TypeScript + Prisma e consolidação do ADR com apoio de IA); `@pedro-olavo` (definição de React no front-end, escolha de NestJS na API e autoria do Diagrama C4 de Contêineres).
- **Revisor e registro da revisão:** `@pedro-olavo` — aprovado no [PR #23](https://github.com/CaioNatividade/Projeto-8-REDs/pull/23) (validação da modelagem detalhada de banco de dados prevista com `@isa-csilva` na `TT01 / #20`).

## Contexto e objetivo

O **Projeto 8 — Repositório Municipal de Recursos Educacionais Digitais (REDs) Alinhados à BNCC** (especificado em `Projeto 8.docx` e resumido em [referências da disciplina](../referencias.md)) precisa oferecer um portal web para docentes, curadores pedagógicos e moderadores da rede municipal.

A escolha da stack precisa atender simultaneamente aos requisitos do produto e às restrições acadêmicas da disciplina:

- **Busca responsiva e rápida (`US01`, `US03`, `US09`):** uso em desktop e celular (persona Tânia), filtros combinados (disciplina, ano, mídia, acessibilidade), autocompletar de habilidades da BNCC e meta de resposta inferior a 2 segundos.
- **Submissão com anexos ou links (`US02`):** envio de PDFs, jogos, vídeos, podcasts ou links externos, exigindo licença (como Creative Commons) e ao menos uma habilidade da BNCC.
- **Fluxos por perfil (`US06`, `US07`, `US08`, `US11`):** permissões distintas para Docente, Curador Pedagógico (análise, solicitação de ajustes, aprovação com Selo de Qualidade Municipal) e Moderador (spam, anexos e links quebrados).
- **Entregas progressivas da disciplina:**
  - **Marco 2 (13/01/2027):** primeiro CRUD executável, migrations, seeds e documentação funcional da API (OpenAPI/Swagger, Postman ou Bruno).
  - **Marco 3 (17/02/2027):** regras avançadas, acessibilidade (WCAG/eMAG), testes automatizados com apoio de IA e pipeline CI/CD para staging/preview.
  - **Marco 4 (17/03/2027):** aplicação funcional publicada em nuvem com custo zero ou reduzido, adequada a um projeto extensionista.
- **Contexto da equipe:** quatro estudantes trabalhando com abordagem **AI-first** e necessidade de boa legibilidade, padronização e revisão cruzada por Pull Requests.

## Alternativas consideradas

| Alternativa | Principais vantagens | Principais custos e limitações |
| --- | --- | --- |
| **A. React + TypeScript (Front) + NestJS + TypeScript + Prisma (Back) + PostgreSQL + Object Storage** *(Escolhida)* | Linguagem única (TypeScript) em toda a aplicação; afinidade de front-end em React já presente na equipe; arquitetura modular no NestJS para separar domínios (catálogo, submissão, curadoria, moderação); geração nativa de documentação OpenAPI/Swagger (`@nestjs/swagger`); migrations e seeds tipados no Prisma; forte ecossistema para testes e apoio AI-first. | Exige manter dois projetos (front-end e API) com configuração de CORS e deploy coordenado; NestJS tem pequena curva inicial com decorators e injeção de dependência. |
| **B. React + TypeScript (Front) + Python + Django / Django REST Framework (Back) + PostgreSQL + Object Storage** | Django Admin acelera telas administrativas internas; ORM e autenticação maduros; comunidade forte em Python. | Divide a equipe em duas linguagens (TypeScript no front e Python no back), reduzindo a facilidade de revisão cruzada e o reaproveitamento de tipos/contratos entre front-end e API. |
| **C. Monólito Full-Stack com Django Templates (Python) + PostgreSQL** | Um único projeto para desenvolver e implantar; menor sobrecarga inicial de configuração. | Menor flexibilidade para interações ricas no cliente (autocompletar de BNCC, filtros dinâmicos responsivos); afasta-se da escolha de React definida para o front-end. |

## Decisão e justificativa

Adotamos a **Alternativa A**, estruturada em quatro contêineres principais (conforme o Diagrama C4 da tarefa `#5`):

1. **Aplicação Web — React + TypeScript:** escolhida pela familiaridade no front-end (`@pedro-olavo`), produtividade com componentes reutilizáveis, boa resposta em dispositivos móveis (persona Tânia) e facilidade para implementar filtros dinâmicos, autocompletar de habilidades da BNCC e práticas de acessibilidade (WCAG/eMAG — persona Fernanda).
2. **API REST — Node.js + NestJS + TypeScript:** unifica a linguagem do projeto em TypeScript, facilitando a colaboração e a revisão de PRs entre os integrantes. O NestJS impõe uma estrutura modular previsível (módulos de *Usuários/Auth*, *Recursos/Catálogo*, *BNCC*, *Curadoria*, *Avaliações* e *Moderação*), facilita validação de entrada (DTOs), gera documentação **OpenAPI/Swagger** diretamente do código (atendendo ao Marco 2) e integra-se bem a testes automatizados com Jest (Marco 3).
3. **Banco de Dados e ORM — PostgreSQL + Prisma ORM:** o PostgreSQL atende aos relacionamentos estruturados do domínio (usuários, recursos, habilidades BNCC, avaliações, histórico de curadoria e moderação) com integridade referencial, suporte a índices e busca textual para apoiar a meta de desempenho de `US01`, além de ampla oferta de hospedagem gratuita/acadêmica. O Prisma oferece schema declarativo, tipagem segura em TypeScript, migrations e seeds versionados (exigência direta do Marco 2).
4. **Armazenamento de Arquivos — Object Storage compatível com S3 (ex.: Cloudflare R2 ou Supabase Storage; storage local em desenvolvimento):** evita armazenar arquivos binários pesados (PDFs, jogos, áudios e vídeos da `US02`) diretamente no banco relacional. O PostgreSQL persiste apenas os metadados e referências dos anexos, enquanto o storage atende ao envio e download dos arquivos.
5. **Autenticação e Autorização:** JWT com controle de acesso baseado em papéis (**RBAC** — Docente, Curador Pedagógico e Moderador), a ser detalhado e implementado na tarefa técnica [TT01 (#20)](https://github.com/CaioNatividade/Projeto-8-REDs/issues/20).

## Consequências e validação

### Impactos positivos
- **Stack unificada em TypeScript:** reduz troca de contexto e facilita que todos revisem código e contratos da API.
- **Alinhamento direto aos marcos futuros:** Swagger/OpenAPI e migrations/seeds (Marco 2), testes automatizados e CI/CD (Marco 3) e deploy em provedores gratuitos/acadêmicos (Marco 4) já nascem previstos na arquitetura.
- **Separação entre metadados e anexos:** melhora desempenho do banco e prepara o terreno para a verificação de anexos e links quebrados (`US11`).

### Riscos, limitações e validações pendentes
- **Coordenação entre front-end e back-end:** exige contrato de API claro desde o início (documentado via OpenAPI) e configuração adequada de CORS.
- **Curva inicial do NestJS:** será mitigada mantendo módulos enxutos, seguindo convenções oficiais e revisando todo código gerado com apoio de IA.
- **Definição do provedor de Object Storage e estratégia de validação de anexos:** pendente de refinamento antes da Sprint 2 (`US11`).
- **Modelagem relacional detalhada e índices:** pendente de validação com `@isa-csilva` na tarefa [TT01 (#20)](https://github.com/CaioNatividade/Projeto-8-REDs/issues/20).
- **Verificação da meta de busca (< 2s):** será medida com massa de testes controlada na tarefa [TT02 (#21)](https://github.com/CaioNatividade/Projeto-8-REDs/issues/21).

## Artefatos e vínculos

- **Issue de origem:** [#5 — M1-02: Definir stack, ADR e diagrama de arquitetura](https://github.com/CaioNatividade/Projeto-8-REDs/issues/5).
- **Índice da pasta:** [docs/arquitetura/README.md](README.md).
- **Diagrama C4 (Contêineres):** [diagrama-c4-containers.mmd](diagrama-c4-containers.mmd) (fonte editável) e [diagrama-c4-containers.jpeg](diagrama-c4-containers.jpeg) (exportação visual), preparados por `@pedro-olavo` e aprovados por `@CaioNatividade` no [PR #24](https://github.com/CaioNatividade/Projeto-8-REDs/pull/24).
- **Tarefas técnicas decorrentes:** [TT01 (#20)](https://github.com/CaioNatividade/Projeto-8-REDs/issues/20) e [TT02 (#21)](https://github.com/CaioNatividade/Projeto-8-REDs/issues/21).

## Apoio de IA, se utilizado

A escolha da stack partiu da equipe (`@pedro-olavo` definiu React e NestJS; `@CaioNatividade` alinhou Node.js/TypeScript + Prisma + PostgreSQL em 01–02/12/2026). A estruturação e redação comparativa deste ADR contou com apoio de assistente de IA a pedido de `@CaioNatividade`, com base nos requisitos oficiais e nas decisões da equipe. A conferência técnica e aprovação humana da equipe no Pull Request permanecem pendentes.

## Histórico

- **01/12/2026:** Alinhamento inicial da stack pela equipe registrado na [issue #5](https://github.com/CaioNatividade/Projeto-8-REDs/issues/5).
- **02/12/2026:** Proposta inicial do ADR 001 criada na branch `docs/5-adr-escolha-stack` (status: `proposta`; revisão humana pendente).
