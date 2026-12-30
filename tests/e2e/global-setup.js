import { execSync, spawn } from "node:child_process";

export const BASE_URL = process.env.E2E_BASE_URL ?? "http://localhost:3000";

async function isServerUp() {
  try {
    await fetch(BASE_URL, { signal: AbortSignal.timeout(2000) });
    return true;
  } catch {
    return false;
  }
}

async function waitForServer(timeoutMs = 60_000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (await isServerUp()) return;
    await new Promise((resolve) => {
      setTimeout(resolve, 500);
    });
  }
  throw new Error(`O servidor não respondeu em ${BASE_URL} a tempo.`);
}

// Sobe o banco e, se ainda não houver um servidor rodando, inicia o
// `next dev` só para a execução dos testes e o encerra ao final.
export default async function setup() {
  execSync("npm run services:up", { stdio: "inherit" });

  if (await isServerUp()) return;

  const server = spawn("npx", ["next", "dev", "-p", new URL(BASE_URL).port], {
    stdio: "ignore",
    detached: true,
    // O Vitest define NODE_ENV=test, e com ele o Next.js leria o .env.test
    // em vez do .env.development, onde estão as configurações do banco.
    env: { ...process.env, NODE_ENV: "development" },
  });

  await waitForServer();

  return () => {
    process.kill(-server.pid, "SIGTERM");
  };
}
