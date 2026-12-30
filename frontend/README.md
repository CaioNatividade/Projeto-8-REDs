# Frontend · Projeto 8 (Repositório Municipal de REDs)

Aplicação web em **React + Vite + TypeScript**, com React Router, Tailwind, shadcn/ui, TanStack Query, Axios, React Hook Form e Zod.

## Como executar

Requer Node.js 22+ e a [API em execução](../backend/README.md).

```sh
cd frontend
cp .env.example .env
npm install
npm run dev
```

A aplicação abre em `http://localhost:5173`. As contas de demonstração são criadas por [`backend/prisma/seed.ts`](../backend/prisma/seed.ts).

## Comandos

| Comando            | O que faz                                     |
| ------------------ | --------------------------------------------- |
| `npm run build`    | Verifica os tipos e gera a versão de produção |
| `npm run lint`     | ESLint                                        |
| `npm run format`   | Formata com Prettier                          |
| `npm test`         | Testes unitários e de componentes (Vitest)    |
| `npm run test:e2e` | Testes e2e em desktop e celular (Playwright)  |

Os testes unitários e de componentes ficam em `__tests__/`, dentro da pasta do código que testam (ex.: `src/pages/catalogo/__tests__/`); os e2e ficam em `e2e/`.

Os testes e2e precisam do Docker aberto, das dependências do backend instaladas e, na primeira vez, de `npx playwright install chromium webkit`. Eles sobem banco (porta 5433), API (3100) e front (4173) próprios e apagam o banco no fim, sem tocar no de desenvolvimento.

## Organização de `src/`

| Pasta                                | Conteúdo                                            |
| ------------------------------------ | --------------------------------------------------- |
| `app/`                               | Providers, rotas, guards e layouts                  |
| `pages/`                             | Telas e o que só elas usam                          |
| `components/ui/`                     | Componentes gerados pelo shadcn                     |
| `components/shared/`                 | Componentes reutilizáveis do projeto                |
| `hooks/queries/`, `hooks/mutations/` | Leitura e escrita com TanStack Query, por domínio   |
| `services/`                          | `api.ts` (Axios) e as chamadas HTTP de cada domínio |
| `types/`, `schemas/`                 | Tipos da API e validação dos formulários            |
| `lib/`                               | Token, erros e utilitários                          |
| `test/`                              | Preparação dos testes e API simulada (MSW)          |

## Convenções

- O fluxo é **página → hook → service → `api.ts`**. O ESLint impede importar Axios ou services em páginas, componentes, guards e layouts.
- As `queryKey` ficam no próprio hook e começam pelo domínio: `['recursos', filtros]`, `['usuarios']`.
- Formulários usam React Hook Form com um schema Zod; o tipo do DTO sai do schema.
- Os filtros do catálogo ficam na URL.
- Os guards só controlam a navegação. Quem garante as permissões é a API.
