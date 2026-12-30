# CursoDev - AI

## About

Esse projeto tem como objetivo replicar o TabNews utilizando agentes de IA durante o processo.

[Curso.dev](https://curso.dev)

## Stack

- [Next.js](https://nextjs.org) 16 (App Router) com React 19
- CSS puro (`app/globals.css`), sem bibliotecas de UI
- [ESLint](https://eslint.org) com `eslint-config-next` (Core Web Vitals) e [Prettier](https://prettier.io) para formatação

## Qualidade de código

```bash
npm run lint          # ESLint
npm run format        # formata tudo com Prettier
npm run format:check  # só verifica a formatação
```

O ESLint soma as regras recomendadas do JavaScript (`@eslint/js`) e um conjunto de boas práticas às do Next.js. Nos testes há também as regras de [`@vitest/eslint-plugin`](https://github.com/vitest-dev/eslint-plugin-vitest).

Nos testes E2E (`tests/e2e/`), o lint proíbe mocks, stubs e spies (o `vi` e bibliotecas como `msw`, `nock` e `sinon`), e o Vitest reprova o teste que termina sem executar nenhum `expect` (`expect.requireAssertions`).

Antes de cada commit, um hook de pre-commit do [Husky](https://typicode.github.io/husky) roda o [lint-staged](https://github.com/lint-staged/lint-staged) nos arquivos em stage. Nos arquivos JavaScript ele roda `eslint --fix` e depois `prettier --write`; nos demais, só o Prettier. O que for corrigido automaticamente entra no commit. Se sobrar algum erro, o commit é bloqueado. O hook é instalado sozinho pelo script `prepare` ao rodar `npm install`.

## Como rodar

O projeto usa o Node 26, fixado no `.nvmrc` (o CI lê o mesmo arquivo). Com o [nvm](https://github.com/nvm-sh/nvm):

```bash
nvm install
nvm use
```

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`.

Para rodar a versão de produção:

```bash
npm run build
npm start
```

> Ao recompilar, pare o servidor e apague a pasta `.next` antes do `npm run build`. Um servidor rodando durante o build pode gravar no cache uma versão antiga da página.

## Progresso

### Página inicial

- [x] Tema escuro com tons de vermelho
- [x] Card central com a contagem total de postagens do TabNews
- [x] Tela de carregamento com texto pulsando (2 segundos)
- [x] Animação de entrada: o card sai do desfocado para o sólido
- [x] Ponta do canto superior esquerdo do card preenchida de vermelho
- [x] Página limitada à altura da viewport, sem barra de rolagem
- [x] Animações desligadas para quem prefere menos movimento (`prefers-reduced-motion`)

A contagem vem do cabeçalho `x-pagination-total-rows` da API do TabNews (`/api/v1/contents`). Como a API não expõe esse cabeçalho via CORS, a busca é feita no servidor (`lib/tabnews.js`) e fica em cache por 60 segundos.

### Ferramentas para os agentes de IA

- [x] Skill `vercel-react-best-practices` (em `.claude/skills/`, versão fixada em `skills-lock.json`)
- [x] Servidor MCP `chrome-devtools-mcp` configurado em `.mcp.json`. Precisa de um Chrome instalado no ambiente para funcionar.

## Estrutura

```
app/
  layout.js     # layout raiz (idioma, metadados, CSS global)
  page.js       # página inicial com o card de contagem
  globals.css   # tema, card e animações
lib/
  tabnews.js    # busca da contagem de postagens na API do TabNews
```
