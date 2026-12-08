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
    environment: "jsdom",
  },
});
