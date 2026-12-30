# Documentação e Coleção da API (Postman / Bruno)

- **Status:** Ativo (Marco 2 — versão inicial dos endpoints entregues)
- **Autoria:** Rafaela da Silva Lima (`@afaerla`)
- **Issue de origem:** [#21](https://github.com/CaioNatividade/Projeto-8-REDs/issues/21) (`TT02`)
- **Revisão:** Pendente

Esta pasta reúne a coleção pronta da API REST do **Projeto 8** para testes rápidos no **Postman** ou no **Bruno**, complementando o Swagger OpenAPI disponível em `http://localhost:3000/api/docs` quando o backend está em execução.

## Arquivos disponíveis

| Arquivo | Finalidade |
| --- | --- |
| [`projeto-8-reds.postman_collection.json`](projeto-8-reds.postman_collection.json) | Coleção Postman v2.1 com os 30 endpoints/cenários do núcleo (8 grupos) e scripts automáticos para salvar `accessToken`, `usuarioId`, `licencaId` e `recursoId`. |
| [`projeto-8-reds.local.postman_environment.json`](projeto-8-reds.local.postman_environment.json) | Variáveis de ambiente prontas para execução local (`baseUrl = http://localhost:3000`, `accessToken`, `usuarioId`, `licencaId`, `recursoId`). |

## Como importar

### No Postman
1. Clique em **Import** e selecione `projeto-8-reds.postman_collection.json` e `projeto-8-reds.local.postman_environment.json`.
2. Selecione o ambiente **Projeto 8 · Local (Docker)** no canto superior direito.

### No Bruno
1. Clique em **Import Collection** -> **Postman Collection** e selecione `projeto-8-reds.postman_collection.json`.
2. Ajuste ou importe o ambiente apontando `baseUrl` para `http://localhost:3000`.

## Roteiro rápido de teste (API local)

Com o PostgreSQL e o backend rodando (`backend/README.md`):

1. **Saúde:** execute `GET /health` e confirme `status: "ok"` e `banco: "conectado"`.
2. **Autenticação:** execute `POST /auth/login` (**Login Admin Demo**, `admin.demo@rede.local` / `Demo@2026`). O script da coleção salva automaticamente o `accessToken` para as rotas protegidas.
3. **Perfil autenticado:** execute `GET /auth/me` e confirme os dados do `ADMIN`.
4. **RBAC / Usuários:** execute `GET /usuarios`, copie um `id` para `usuarioId` (ou use o id salvo após `POST /auth/cadastro`) e teste `PATCH /usuarios/{{usuarioId}}/perfil`. Depois teste fazer login como **Docente Demo** (`docente.demo@rede.local`) e chamar `GET /usuarios` para confirmar `403 Forbidden`.
5. **BNCC e Catálogo:** execute `GET /bncc/habilidades?q=EF06`, `GET /bncc/componentes`, `GET /bncc/anos` e `GET /recursos?habilidade=EF06HI07` (deve retornar `"Jogo de Cartas: Egito Antigo"`).

## Resumo dos endpoints cobertos

| Grupo | Método e rota | Autenticação | Observação |
| --- | --- | --- | --- |
| Saúde | `GET /health` | Público | Verifica API e PostgreSQL |
| Autenticação | `POST /auth/cadastro` | Público | Cria conta com perfil `DOCENTE` |
| Autenticação | `POST /auth/login` | Público | Emite token JWT (`accessToken`) |
| Autenticação | `GET /auth/me` | Bearer JWT | Retorna dados do usuário logado |
| Usuários (Admin) | `GET /usuarios` | Bearer (`ADMIN`) | Lista usuários e perfis |
| Usuários (Admin) | `PATCH /usuarios/:id/perfil` | Bearer (`ADMIN`) | Altera perfil (bloqueia remover último `ADMIN`) |
| BNCC | `GET /bncc/habilidades` | Público | Autocompletar por `q`, `componente` e filtros estendidos |
| BNCC | `GET /bncc/habilidades/:codigo` | Público | Detalhe por código oficial *(base BNCC vigente)* |
| BNCC | `GET /bncc/componentes` | Público | Lista componentes curriculares |
| BNCC | `GET /bncc/areas` | Público | Lista áreas do conhecimento *(base BNCC vigente)* |
| BNCC | `GET /bncc/campos-experiencia` | Público | Lista campos de experiência da EI *(base BNCC vigente)* |
| BNCC | `GET /bncc/anos` | Público | Lista anos escolares e faixas etárias |
| Recursos | `GET /recursos` | Público | Catálogo de REDs aprovados (`habilidade`, `disciplina`, `ano`, `midia`) |
| Recursos | `GET /recursos/meus` | Bearer JWT | Lista recursos submetidos pelo usuário logado |
| Recursos | `GET /recursos/:id` | Público / Bearer | Detalhe público (se aprovado) ou completo (autor/curador/moderador/admin) |
| Recursos | `POST /recursos` | Bearer JWT | Submete novo RED (`LINK` ou `ARQUIVO`), licença e habilidades BNCC (`US02`) |
| Recursos | `PATCH /recursos/:id` | Bearer (autor/`ADMIN`) | Atualiza metadados, material ou habilidades do recurso |
| Recursos | `DELETE /recursos/:id` | Bearer (autor/`ADMIN`) | Exclui recurso |
| Licenças | `GET /licencas` | Público | Lista licenças Creative Commons disponíveis |
| Curadoria | `GET /curadoria/pendencias` | Bearer (`CURADOR`/`ADMIN`) | Fila de recursos pendentes (`US06`) |
| Curadoria | `POST /curadoria/recursos/:id/decisoes` | Bearer (`CURADOR`/`ADMIN`) | Aprova com selo, solicita ajustes ou rejeita (`US07`, `US08`) |
| Moderação | `GET /moderacao/recursos` | Bearer (`MODERADOR`/`ADMIN`) | Lista recursos com filtros `pendentesVerificacao` e `bloqueados` (`US11`) |
| Moderação | `PATCH /moderacao/recursos/:id/verificacao` | Bearer (`MODERADOR`/`ADMIN`) | Libera ou reprova anexo (`ARQUIVO`) |
| Moderação | `POST /moderacao/recursos/:id/ocorrencias` | Bearer (`MODERADOR`/`ADMIN`) | Registra ocorrência e bloqueia/desbloqueia recurso |

> **Nota de evolução:** esta coleção cobre todos os endpoints do núcleo do Marco 2 (saúde, autenticação, usuários, BNCC, licenças, CRUD de recursos, curadoria e moderação).
