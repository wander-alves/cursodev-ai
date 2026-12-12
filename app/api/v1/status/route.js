import { query } from "../../../../lib/database";

export async function GET() {
  const updatedAt = new Date().toISOString();

  try {
    // Em sequência, e não em paralelo: cada consulta abre a própria
    // conexão, e conexões simultâneas inflariam a contagem de conexões
    // em uso que o endpoint informa.
    const versionResult = await query("SHOW server_version;");
    const maxConnectionsResult = await query("SHOW max_connections;");
    const openedConnectionsResult = await query(
      "SELECT count(*)::int AS opened_connections FROM pg_stat_activity WHERE datname = $1;",
      [process.env.POSTGRES_DB],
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
