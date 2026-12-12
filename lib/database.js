import { Client } from "pg";

// Abre uma conexão por consulta e a fecha em seguida. É simples e evita
// conexões órfãs quando o servidor de desenvolvimento recarrega o módulo.
export async function query(queryText, values) {
  const client = new Client({
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT),
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
    connectionTimeoutMillis: 5000,
  });

  await client.connect();

  try {
    return await client.query(queryText, values);
  } finally {
    await client.end();
  }
}
