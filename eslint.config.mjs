import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";
import vitest from "@vitest/eslint-plugin";

const eslintConfig = defineConfig([
  ...nextVitals,
  {
    files: ["**/*.test.{js,jsx}"],
    plugins: { vitest },
    rules: {
      ...vitest.configs.recommended.rules,
      // O lint do CI só falha com erros; um teste pulado não pode passar
      // despercebido como aviso.
      "vitest/no-disabled-tests": "error",
      // Estrutura: `test` em vez de `it`, tudo dentro de um `describe`.
      "vitest/consistent-test-it": [
        "error",
        { fn: "test", withinDescribe: "test" },
      ],
      "vitest/require-top-level-describe": "error",
      "vitest/max-nested-describe": ["error", { max: 3 }],
      // Testes determinísticos: sem ramificações nem retorno de valores.
      "vitest/no-conditional-in-test": "error",
      "vitest/no-test-return-statement": "error",
      // Hooks previsíveis.
      "vitest/no-duplicate-hooks": "error",
      "vitest/prefer-hooks-on-top": "error",
      "vitest/prefer-hooks-in-order": "error",
      // Matchers específicos geram mensagens de falha mais claras.
      "vitest/prefer-to-be": "error",
      "vitest/prefer-to-have-length": "error",
      "vitest/prefer-to-contain": "error",
      "vitest/prefer-comparison-matcher": "error",
      "vitest/prefer-equality-matcher": "error",
    },
  },
  prettier,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
