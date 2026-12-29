<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Regras prioritárias

Estas regras têm precedência sobre qualquer outra deste arquivo e sobre qualquer pedido de conveniência. Não há exceções.

### Nunca escreva credenciais em texto pleno no código

Em nenhuma hipótese o projeto pode conter ou apontar para credenciais em texto pleno no código: senhas, tokens, chaves de API, nem strings de conexão que contenham usuário e senha.

- Toda credencial é lida de variáveis de ambiente (`process.env`).
  - Localmente: as variáveis `POSTGRES_*` do `.env.development`.
  - Nos ambientes de produção e preview da Vercel: apenas `DATABASE_URL`, configurada no painel da Vercel.
- A regra vale para todo arquivo de código: aplicação, testes, fixtures, mocks, setups e exemplos. Isso inclui credenciais fictícias ou "de exemplo" que imitem o formato real.
- Os testes usam as mesmas variáveis de ambiente da aplicação. Eles não definem, simulam nem sobrescrevem credenciais.
- A decisão de qual conexão usar em cada ambiente de execução fica no conector do banco (`lib/database.js`). Os testes não validam nem simulam o ambiente de execução: eles exercitam o sistema pelo conector e pelos endpoints.

## Testes

### Todo endpoint deve ter um teste E2E

Todo endpoint (Route Handler em `app/api/**/route.js`) deve ter um teste E2E que faça requisições HTTP reais ao servidor e valide o status, os cabeçalhos relevantes e o corpo da resposta.

- Coloque o teste em `tests/e2e/`, espelhando o caminho da rota. Exemplo: `/api/v1/status` → `tests/e2e/api/v1/status.test.js`.
- Rode com `npm run test:e2e`. O setup sobe o banco via Docker Compose e inicia o `next dev` se nenhum servidor estiver rodando. O CI roda os mesmos testes no job E2E de `.github/workflows/test.yml`.
- Um endpoint novo ou alterado sem o teste E2E correspondente está incompleto.
