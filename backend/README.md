# Backend · Projeto 8 (Repositório Municipal de REDs)

API REST em **NestJS + TypeScript + Prisma ORM + PostgreSQL**, alinhada ao [ADR 001](../docs/arquitetura/adr-001-escolha-stack.md) e ao [modelo relacional do Marco 2](../docs/arquitetura/modelagem-marco-2/modelo-relacional.puml) (issue [#20](https://github.com/CaioNatividade/Projeto-8-REDs/issues/20)).

## Pré-requisitos

- Node.js 22+ e npm
- Docker Desktop (para subir o PostgreSQL local)

## Como executar localmente

1. Na raiz do repositório, suba o PostgreSQL:

```sh
docker compose up -d
```

2. Entre na pasta `backend/`, copie o `.env.example` para `.env` (se ainda não existir) e instale as dependências:

```sh
cd backend
cp .env.example .env
npm install
```

3. Gere o Prisma Client, execute as migrations e popule o banco (licenças, base oficial vigente da BNCC com 1.721 habilidades, usuários demo e recurso de exemplo):

```sh
npx prisma generate
npx prisma migrate dev
npx prisma db seed
```

4. Inicie a API em modo desenvolvimento:

```sh
npm run start:dev
```

## Endpoints iniciais e Swagger

- **Swagger UI:** `http://localhost:3000/api/docs`
- **Healthcheck:** `GET /health`
- **Autenticação:** `POST /auth/cadastro` (perfil `DOCENTE`), `POST /auth/login`, `GET /auth/me`
- **Administração (`ADMIN`):** `GET /usuarios`, `PATCH /usuarios/:id/perfil`
- **BNCC (autocompletar e filtros):**
  - `GET /bncc/habilidades` (filtros: `q`, `componente`, `etapa`, `documento`, `area`, `campoExperiencia`, `ano`, `limite`)
  - `GET /bncc/habilidades/:codigo`
  - `GET /bncc/componentes` (opcional: `?todos=true`)
  - `GET /bncc/areas` (opcional: `?etapa=ENSINO_MEDIO`)
  - `GET /bncc/campos-experiencia`
  - `GET /bncc/anos` (opcional: `?etapa=ENSINO_FUNDAMENTAL`)
- **Catálogo público (aprovados e liberados):** `GET /recursos`

## Base de dados da BNCC

- **Arquivo de seed:** `backend/prisma/data/bncc-oficial-vigente.json` (**1.721 aprendizagens vigentes**: 1.580 da BNCC 2018 + 141 do Complemento de Computação 2022).
- **Fonte normativa primária:** MEC / CNE (Resolução CNE/CP nº 2/2017, Resolução CNE/CP nº 4/2018, Parecer CNE/CEB nº 2/2022, Resolução CNE/CEB nº 1/2022 e Resolução CNE/CEB nº 2/2025).
- **Base estruturada em JSON:** [`bncc-dev/bncc-dados`](https://github.com/bncc-dev/bncc-dados) (`dados-2026.08`, licença **CC BY 4.0**, DOI `10.5281/zenodo.21625233`), auditada contra o PDF homologado da BNCC do MEC.
