import { describe, expect, test, vi } from "vitest";
import { query } from "../../../../lib/database";
import { BASE_URL } from "../../global-setup";

// Os valores esperados vêm do próprio banco, consultado pelo mesmo
// conector da aplicação e com as mesmas variáveis de ambiente. Assim o
// teste não depende de versão, limites ou credenciais de um ambiente.
async function getDatabaseFacts() {
  const versionResult = await query("SHOW server_version;");
  const maxConnectionsResult = await query("SHOW max_connections;");

  return {
    version: versionResult.rows[0].server_version,
    maxConnections: Number(maxConnectionsResult.rows[0].max_connections),
  };
}

describe("GET /api/v1/status", () => {
  test("retorna o status atual da aplicação e do banco de dados", async () => {
    const expected = await getDatabaseFacts();

    const before = Date.now();
    const response = await fetch(`${BASE_URL}/api/v1/status`);
    const after = Date.now();

    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toContain("application/json");

    const body = await response.json();

    const updatedAt = Date.parse(body.updated_at);
    expect(new Date(updatedAt).toISOString()).toBe(body.updated_at);
    expect(updatedAt).toBeGreaterThanOrEqual(before - 1000);
    expect(updatedAt).toBeLessThanOrEqual(after + 1000);

    const { database } = body.dependencies;
    expect(database.version).toBe(expected.version);
    expect(database.max_connections).toBe(expected.maxConnections);
    // A conexão do próprio endpoint conta; outras podem existir em bancos
    // compartilhados, então o valor exato varia entre ambientes.
    expect(Number.isInteger(database.opened_connections)).toBe(true);
    expect(database.opened_connections).toBeGreaterThanOrEqual(1);
    expect(database.opened_connections).toBeLessThanOrEqual(
      expected.maxConnections,
    );
  });

  // FALHA INTENCIONAL: mock em teste E2E (reprovado pelo lint).
  test("usa um mock", async () => {
    vi.spyOn(Date, "now").mockReturnValue(0);

    const response = await fetch(`${BASE_URL}/api/v1/status`);

    expect(response.status).toBe(200);
  });

  // FALHA INTENCIONAL: o laço não tem itens, então o `expect` nunca roda
  // (reprovado pelo `expect.requireAssertions`).
  test("tem um expect que não é executado", () => {
    const responses = [];

    for (const response of responses) {
      expect(response.status).toBe(200);
    }
  });
});
