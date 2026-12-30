import { query } from "../../../../lib/database";

export async function GET() {
  const updatedAt = new Date().toISOString();
  // FALHA INTENCIONAL: variável não utilizada.
  const unusedVariable = "nunca usada";

  try {
    // Em sequência, e não em paralelo: cada consulta abre a própria
    // conexão, e conexões simultâneas inflariam a contagem de conexões
    // em uso que o endpoint informa.
    const versionResult = await query("SHOW server_version;");
    const maxConnectionsResult = await query("SHOW max_connections;");
    const openedConnectionsResult = await query(
      // current_database() funciona com qualquer forma de conexão, sem
      // depender de POSTGRES_DB, que não existe com DATABASE_URL.
      "SELECT count(*)::int AS opened_connections FROM pg_stat_activity WHERE datname = current_database();",
    );

    return Response.json({
      updated_at: updatedAt,
      dependencies: {
        database: {
          version: versionResult.rows[0].server_version,
          max_connections: Number(maxConnectionsResult.rows[0].max_connections),
          opened_connections:
            openedConnectionsResult.rows[0].opened_connections,
        },
      },
    });
  } catch (error) {
    console.error("Falha ao consultar o status do banco de dados:", error);

    return Response.json(
      {
        updated_at: updatedAt,
        error: "Não foi possível consultar o banco de dados.",
      },
      { status: 503 },
    );
  }
}
