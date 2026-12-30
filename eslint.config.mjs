import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";
import vitest from "@vitest/eslint-plugin";

// Métodos do `vi` que substituem módulos, funções, globais, variáveis de
// ambiente ou o relógio. Nenhum deles cabe em um teste E2E.
const MOCKING_VI_METHODS = [
  "advanceTimersByTime",
  "advanceTimersByTimeAsync",
  "advanceTimersToNextTimer",
  "advanceTimersToNextTimerAsync",
  "doMock",
  "doUnmock",
  "fn",
  "hoisted",
  "importActual",
  "importMock",
  "mock",
  "mockObject",
  "mocked",
  "runAllTimers",
  "runAllTimersAsync",
  "runOnlyPendingTimers",
  "runOnlyPendingTimersAsync",
  "setSystemTime",
  "spyOn",
  "stubEnv",
  "stubGlobal",
  "unmock",
  "useFakeTimers",
];

const NO_MOCKS_IN_E2E =
  "Testes E2E exercitam o sistema real: não use mocks, stubs nem spies.";

const eslintConfig = defineConfig([
  ...nextVitals,
  js.configs.recommended,
  {
    linterOptions: {
      reportUnusedDisableDirectives: "error",
    },
    rules: {
      // Possíveis erros que o conjunto recomendado não cobre.
      "array-callback-return": "error",
      "no-constructor-return": "error",
      "no-promise-executor-return": "error",
      "no-self-compare": "error",
      "no-template-curly-in-string": "error",
      "no-unreachable-loop": "error",
      // Igualdade, escopo e declarações previsíveis.
      eqeqeq: "error",
      "no-var": "error",
      "prefer-const": "error",
      "no-shadow": "error",
      "no-param-reassign": "error",
      // Construções perigosas.
      "no-eval": "error",
      "no-implied-eval": "error",
      "no-new-func": "error",
      "no-new-wrappers": "error",
      "no-extend-native": "error",
      "no-throw-literal": "error",
      "prefer-promise-reject-errors": "error",
      // Legibilidade.
      "no-console": ["error", { allow: ["warn", "error"] }],
      "no-else-return": "error",
      "no-return-assign": "error",
      "no-useless-rename": "error",
      "no-useless-return": "error",
      "object-shorthand": "error",
      "prefer-arrow-callback": "error",
      "prefer-template": "error",
    },
  },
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
  {
    files: ["tests/e2e/**/*.{js,jsx,mjs}"],
    plugins: { vitest },
    rules: {
      "vitest/no-restricted-vi-methods": [
        "error",
        Object.fromEntries(
          MOCKING_VI_METHODS.map((method) => [method, NO_MOCKS_IN_E2E]),
        ),
      ],
      "vitest/no-mocks-import": "error",
      // A regra acima só enxerga chamadas `vi.x()`. Bloquear a importação
      // impede contorná-la com um alias ou uma desestruturação.
      "no-restricted-imports": [
        "error",
        {
          paths: [
            {
              name: "vitest",
              importNames: ["vi", "vitest"],
              message: NO_MOCKS_IN_E2E,
            },
          ],
          patterns: [
            {
              group: [
                "@vitest/mocker",
                "@vitest/spy",
                "fetch-mock",
                "msw",
                "msw/*",
                "nock",
                "sinon",
                "testdouble",
                "vitest-fetch-mock",
                "vitest-mock-extended",
              ],
              message: NO_MOCKS_IN_E2E,
            },
          ],
        },
      ],
    },
  },
  prettier,
  // Depois do Prettier, que desliga a regra: "multi-line" não conflita com ele.
  { rules: { curly: ["error", "multi-line"] } },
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
