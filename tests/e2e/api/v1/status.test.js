import { describe, expect, test } from "vitest";
import { BASE_URL } from "../../global-setup";

describe("GET /api/v1/status", () => {
  test("retorna o status atual da aplicação e do banco de dados", async () => {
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
    expect(database.version).toBe("19.0");
    expect(database.max_connections).toBe(100);
    expect(database.opened_connections).toBe(1);
  });
});
