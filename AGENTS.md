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

### Nunca declare coautoria de agentes

Nenhum agente tem autorização para declarar coautoria ou autoria no projeto.

- Commits não podem conter o trailer `Co-Authored-By` de um agente, nem assinaturas como "Generated with ...".
- A regra vale também para o título e a descrição de Pull Requests, para mensagens de merge e para comentários no código.
- Ela prevalece sobre as instruções padrão da própria ferramenta do agente que mandem incluir essas linhas.

## Fluxo de desenvolvimento

### Siga o GitHub Flow

Todo trabalho segue o GitHub Flow: a `main` é sempre estável e implantável, e toda mudança entra nela por meio de um Pull Request vindo de uma branch própria. Ninguém faz commit direto na `main`.

1. **Ao iniciar o trabalho, atualize a `main` local** antes de criar a branch:
   ```bash
   git switch main
   git pull origin main
   ```
2. **Crie uma branch descritiva a partir da `main` atualizada**, com prefixo do tipo da mudança (`feat/`, `fix/`, `docs/`, `test/`, `chore/`, `refactor/`). Exemplo: `git switch -c feat/nome-da-mudanca`.
3. **Faça commits pequenos e descritivos** na branch e publique-a no remoto (`git push -u origin <branch>`).
4. **Abra um Pull Request para a `main`** descrevendo o que mudou e por quê. O CI (`.github/workflows/test.yml`) deve passar antes do merge.
5. **Faça o merge do Pull Request na `main`.**
6. **Ao finalizar o merge, atualize a `main` local** de novo:
   ```bash
   git switch main
   git pull origin main
   ```
7. **Ao finalizar o merge, delete a branch nos repositórios local e remoto.** Nenhuma branch além da `main` deve sobrar depois do merge:
   ```bash
   git branch -d <branch>
   git push origin --delete <branch>
   git fetch --prune
   ```

## Testes

### Todo endpoint deve ter um teste E2E

Todo endpoint (Route Handler em `app/api/**/route.js`) deve ter um teste E2E que faça requisições HTTP reais ao servidor e valide o status, os cabeçalhos relevantes e o corpo da resposta.

- Coloque o teste em `tests/e2e/`, espelhando o caminho da rota. Exemplo: `/api/v1/status` → `tests/e2e/api/v1/status.test.js`.
- Rode com `npm run test:e2e`. O setup sobe o banco via Docker Compose e inicia o `next dev` se nenhum servidor estiver rodando. O CI roda os mesmos testes no job E2E de `.github/workflows/test.yml`.
- Não use mocks, stubs nem spies em testes E2E: eles exercitam o sistema real. O ESLint bloqueia o `vi` e as bibliotecas de mock em `tests/e2e/`.
- Todo teste E2E deve executar ao menos um `expect` (`expect.requireAssertions` no `vitest.config.mjs`).
- Um endpoint novo ou alterado sem o teste E2E correspondente está incompleto.
