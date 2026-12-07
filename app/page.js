import { Suspense } from "react";
import { getTabNewsPostCount } from "../lib/tabnews";

const numberFormat = new Intl.NumberFormat("pt-BR");

async function PostCount() {
  let total;
  try {
    total = await getTabNewsPostCount();
  } catch {
    return <span className="count count--error">indisponível</span>;
  }
  return <span className="count">{numberFormat.format(total)}</span>;
}

const countFallback = <span className="count count--loading">Carregando…</span>;

export default function Home() {
  return (
    <>
      {/* Decorativo: o estado de carregamento real é anunciado pelo
          fallback do Suspense, dentro da região aria-live do card. */}
      <div className="splash" aria-hidden="true">
        <span className="splash-text">Carregando…</span>
      </div>
      <main className="page">
        <section className="card" aria-labelledby="card-title">
          <p className="eyebrow">TabNews</p>
          <h1 id="card-title" className="card-title">
            Postagens publicadas
          </h1>
          <div aria-live="polite">
            <Suspense fallback={countFallback}>
              <PostCount />
            </Suspense>
          </div>
          <p className="caption">Atualizado a cada minuto</p>
          <a href='/'   className="caption">Voltar ao início</a>
        </section>
      </main>
    </>
  );
}
