import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // O Next.js aceita JSX em arquivos .js; o Vite, por padrão, só em .jsx.
  oxc: {
    include: /\.jsx?$/,
    lang: "jsx",
  },
  test: {
    projects: [
      {
        extends: true,
        test: {
          name: "unit",
          environment: "jsdom",
          include: ["app/**/*.test.{js,jsx}", "lib/**/*.test.{js,jsx}"],
        },
      },
      {
        extends: true,
        test: {
          name: "e2e",
          environment: "node",
          include: ["tests/e2e/**/*.test.js"],
          globalSetup: ["tests/e2e/global-setup.js"],
          setupFiles: ["tests/e2e/load-env.js"],
          // Reprova o teste que termina sem ter executado nenhum `expect`,
          // por exemplo quando todos estão em um bloco que não rodou.
          expect: { requireAssertions: true },
          // O primeiro acesso a uma rota no `next dev` inclui a compilação.
          testTimeout: 60_000,
          hookTimeout: 120_000,
        },
      },
    ],
  },
});
