import { Client } from "pg";

const REMOTE_ENVIRONMENTS = ["production", "preview"];

// Único ponto que decide a conexão conforme o ambiente de execução.
// Na Vercel, `VERCEL_ENV` vale "production" ou "preview" nos deploys:
// nesses ambientes a conexão usa apenas DATABASE_URL (Neon). Nos demais,
// as variáveis POSTGRES_* do .env.development (Docker Compose).
function getConnectionConfig() {
  const env = process.env;

  if (REMOTE_ENVIRONMENTS.includes(env.VERCEL_ENV)) {
    if (!env.DATABASE_URL) {
      throw new Error(
        `DATABASE_URL não está definida no ambiente "${env.VERCEL_ENV}" da Vercel.`,
      );
    }

    return {
      connectionString: env.DATABASE_URL,
      // A string da Neon traz `channel_binding=require`, que o pg ignora;
      // esta opção ativa o channel binding (SCRAM-SHA-256-PLUS) quando o
      // servidor oferece.
      enableChannelBinding: true,
      connectionTimeoutMillis: 5000,
    };
  }

  return {
    host: env.POSTGRES_HOST,
    port: Number(env.POSTGRES_PORT),
    user: env.POSTGRES_USER,
    password: env.POSTGRES_PASSWORD,
    database: env.POSTGRES_DB,
    connectionTimeoutMillis: 5000,
  };
}

// Abre uma conexão por consulta e a fecha em seguida. É simples e evita
// conexões órfãs quando o servidor de desenvolvimento recarrega o módulo.
export async function query(queryText, values) {
  const client = new Client(getConnectionConfig());

  await client.connect();

  try {
    return await client.query(queryText, values);
  } finally {
    await client.end();
  }
}
