import { loadEnvConfig } from "@next/env";

// Os E2E exercitam o servidor de desenvolvimento e, por isso, usam as
// mesmas variáveis de ambiente que ele, carregadas pelo próprio Next.js.
// O Vitest define NODE_ENV=test, e com ele o @next/env leria o .env.test
// em vez do .env.development; o NODE_ENV é trocado só durante a carga.
const originalNodeEnv = process.env.NODE_ENV;
process.env.NODE_ENV = "development";
loadEnvConfig(process.cwd(), true, { info: () => {}, error: console.error });
process.env.NODE_ENV = originalNodeEnv;
