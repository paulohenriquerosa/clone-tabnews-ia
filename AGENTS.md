# AGENTS.md

## Sobre o projeto

**clone-tabnews-ia** é uma implementação do [TabNews](https://tabnews.com.br) para o [curso.dev](https://curso.dev), desenvolvida com o auxílio de agentes de IA.

## Stack

- **Next.js** usando o **App Router** (diretório `app/`)
- **React**
- **JavaScript** (sem TypeScript)
- **ESLint** (flat config em `eslint.config.mjs`, com `eslint-config-next/core-web-vitals`)
- **Prettier** (configuração padrão, integrado ao ESLint via `eslint-config-prettier`)
- **@vitest/eslint-plugin**: regras recomendadas do Vitest aplicadas aos arquivos em `tests/`
- **Vitest**: testes em `tests/` (configuração em `vitest.config.mjs`). O `vitest.config.mjs` carrega o `.env.development`, e o `tests/global-setup.mjs` sobe o banco (`docker compose up --wait`), faz o build, sobe o servidor de produção em uma porta livre e o desliga ao final.
- **PostgreSQL 19.0**: banco local rodando no Docker via `infra/compose.yaml`, com as credenciais de desenvolvimento em `.env.development`. O acesso ao banco é feito pelo `infra/database.js` (driver `pg`).
- **GitHub Actions**: os workflows `lint.yml` (ESLint e Prettier) e `tests.yml` (`npm test`) rodam nos pull requests.
- **Husky** + **lint-staged**: hook de `pre-commit` (`.husky/pre-commit`) que roda o ESLint e o `prettier --check` apenas nos arquivos em stage (configuração em `.lintstagedrc.json`). O commit é bloqueado se houver erro de lint, aviso de lint ou arquivo fora da formatação.

## Comandos

- `npm run dev`: servidor de desenvolvimento
- `npm run build`: build de produção
- `npm start`: servidor de produção (requer build)
- `npm test`: sobe o banco, faz o build, sobe o servidor de produção, roda os testes com o Vitest e desliga o servidor
- `npm run lint`: verifica o código com o ESLint
- `npm run format`: formata os arquivos com o Prettier
- `npm run format:check`: verifica a formatação sem alterar arquivos
- `npm run services:up`: sobe o PostgreSQL 19.0 local no Docker (`infra/compose.yaml`)
- `npm run services:stop`: para o container do banco
- `npm run services:down`: remove o container do banco

## API

- As rotas ficam em `app/api/v1/` como Route Handlers do App Router (`route.js`).
- `GET /api/v1/status`: retorna `updated_at` (data e hora atual em ISO 8601) e, em `dependencies.database`, a `version`, o `max_connections` e as `opened_connections` do PostgreSQL.

## Regras

- **Toda rota precisa de um teste E2E** em `tests/`, espelhando o caminho da rota (ex.: `tests/api/v1/status/get.test.js`). O teste deve acessar o servidor de verdade (via `fetch` no `baseUrl` injetado pelo `global-setup`) e o banco de verdade (sem mocks).

## Convenções

- Idioma do projeto (commits, textos, documentação): **português**.
- Versões exatas nas dependências (instale com `--save-exact`).
- Antes de concluir uma alteração, rode `npm run lint` e `npm run format`.
- `.agents`, `.claude` e `skills-lock.json` ficam fora do Prettier (veja `.prettierignore`): são skills de terceiros e não devem ser reformatadas.
