# AGENTS.md

## Sobre o projeto

**clone-tabnews-ia** é uma implementação do [TabNews](https://tabnews.com.br) para o [curso.dev](https://curso.dev), desenvolvida com o auxílio de agentes de IA.

## Stack

- **Next.js** usando o **App Router** (diretório `app/`)
- **React**
- **JavaScript** (sem TypeScript)
- **ESLint** (flat config em `eslint.config.mjs`, com `eslint-config-next/core-web-vitals`)
- **Prettier** (configuração padrão, integrado ao ESLint via `eslint-config-prettier`)
- **Vitest**: testes em `tests/` (configuração em `vitest.config.mjs`). O `tests/global-setup.mjs` faz o build, sobe o servidor de produção em uma porta livre e o desliga ao final.
- **GitHub Actions**: os workflows `lint.yml` (ESLint e Prettier) e `tests.yml` (`npm test`) rodam nos pull requests.
- **Husky** + **lint-staged**: hook de `pre-commit` (`.husky/pre-commit`) que roda o ESLint e o `prettier --check` apenas nos arquivos em stage (configuração em `.lintstagedrc.json`). O commit é bloqueado se houver erro de lint, aviso de lint ou arquivo fora da formatação.

## Comandos

- `npm run dev`: servidor de desenvolvimento
- `npm run build`: build de produção
- `npm start`: servidor de produção (requer build)
- `npm test`: faz o build, sobe o servidor de produção, roda os testes com o Vitest e desliga o servidor
- `npm run lint`: verifica o código com o ESLint
- `npm run format`: formata os arquivos com o Prettier
- `npm run format:check`: verifica a formatação sem alterar arquivos

## Convenções

- Idioma do projeto (commits, textos, documentação): **português**.
- Versões exatas nas dependências (instale com `--save-exact`).
- Antes de concluir uma alteração, rode `npm run lint` e `npm run format`.
- `.agents`, `.claude` e `skills-lock.json` ficam fora do Prettier (veja `.prettierignore`): são skills de terceiros e não devem ser reformatadas.
