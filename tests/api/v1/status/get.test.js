import { expect, inject, test } from "vitest";
import database from "../../../../infra/database.js";

const baseUrl = inject("baseUrl");

test("GET /api/v1/status retorna 200 com o status do banco de dados", async () => {
  const response = await fetch(`${baseUrl}/api/v1/status`);

  expect(response.status).toBe(200);

  const body = await response.json();

  const updatedAt = new Date(body.updated_at);
  expect(body.updated_at).toBe(updatedAt.toISOString());
  expect(Math.abs(Date.now() - updatedAt.getTime())).toBeLessThan(10_000);

  const [versionResult, maxConnectionsResult] = await Promise.all([
    database.query("SHOW server_version;"),
    database.query("SHOW max_connections;"),
  ]);

  expect(body.dependencies.database).toEqual({
    version: versionResult.rows[0].server_version,
    max_connections: Number(maxConnectionsResult.rows[0].max_connections),
    opened_connections: 1,
  });
  expect(body.dependencies.database.version).toBe("19.0");
});

test("GET /api/v1/status responde", async () => {
  await fetch(`${baseUrl}/api/v1/status`);
});
