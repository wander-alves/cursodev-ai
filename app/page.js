import { Suspense } from "react";
import { getTabNewsPostCount } from "../lib/tabnews";

const numberFormat = new Intl.NumberFormat("pt-BR");

async function PostCount() {
  try {
    const total = await getTabNewsPostCount();
    return <span className="count">{numberFormat.format(total)}</span>;
  } catch {
    return <span className="count count--error">indisponível</span>;
  }
}

const countFallback = (
  <span className="count count--loading">Carregando…</span>
);

export default function Home() {
  return (
    <>
      <div className="splash" role="status" aria-live="polite">
        <span className="splash-text">Carregando…</span>
      </div>
      <main className="page">
        <section className="card" aria-labelledby="card-title">
          <p className="eyebrow">TabNews</p>
          <h1 id="card-title" className="card-title">
            Postagens publicadas
          </h1>
          <Suspense fallback={countFallback}>
            <PostCount />
          </Suspense>
          <p className="caption">Atualizado a cada minuto</p>
        </section>
      </main>
    </>
  );
}
