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

3. Gere o Prisma Client, execute a migration inicial e popule o banco (licenças, amostra BNCC, usuários demo e recurso de exemplo):

```sh
npx prisma generate
npx prisma migrate dev --name init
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
- **BNCC (autocompletar e filtros):** `GET /bncc/habilidades?q=EF06CI`, `GET /bncc/componentes`, `GET /bncc/anos`
- **Catálogo público (aprovados e liberados):** `GET /recursos`
