const TABNEWS_CONTENTS_URL =
  "https://www.tabnews.com.br/api/v1/contents?page=1&per_page=1&strategy=new";

// O total vem no cabeçalho `x-pagination-total-rows`, que a API não expõe
// via CORS. Por isso a busca é feita no servidor e cacheada por 60 segundos.
export async function getTabNewsPostCount() {
  const response = await fetch(TABNEWS_CONTENTS_URL, {
    next: { revalidate: 60 },
    // Evita que uma API lenta segure a renderização indefinidamente.
    signal: AbortSignal.timeout(5000),
  });

  if (!response.ok) {
    throw new Error(`TabNews respondeu ${response.status}`);
  }

  const total = Number(response.headers.get("x-pagination-total-rows"));

  if (!Number.isFinite(total)) {
    throw new Error("Cabeçalho x-pagination-total-rows ausente");
  }

  return total;
}
