<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Testes

### Todo endpoint deve ter um teste E2E

Todo endpoint (Route Handler em `app/api/**/route.js`) deve ter um teste E2E que faça requisições HTTP reais ao servidor e valide o status, os cabeçalhos relevantes e o corpo da resposta.

- Coloque o teste em `tests/e2e/`, espelhando o caminho da rota. Exemplo: `/api/v1/status` → `tests/e2e/api/v1/status.test.js`.
- Rode com `npm run test:e2e`. O setup sobe o banco via Docker Compose e inicia o `next dev` se nenhum servidor estiver rodando. O CI roda os mesmos testes no job E2E de `.github/workflows/test.yml`.
- Um endpoint novo ou alterado sem o teste E2E correspondente está incompleto.
