import Link from "next/link";
import { Plus } from "lucide-react";
import { duvidas } from "@/config/site";

/** Lista de dúvidas em <details>: abre com teclado e funciona sem JavaScript. */
export function FaqList({ items = duvidas }: { items?: { q: string; a: string }[] }) {
  return (
    <div className="glass acc faq">
      {items.map((d) => (
        <details key={d.q}>
          <summary>
            {d.q}
            <Plus size={22} strokeWidth={1.6} aria-hidden="true" />
          </summary>
          <p>{d.a}</p>
        </details>
      ))}
    </div>
  );
}

/** Dúvidas da home: título à esquerda, lista à direita. */
export function FaqHome() {
  return (
    <section className="sec" aria-labelledby="titulo-duvidas">
      <div className="wrap g12 split">
        <div className="split-head">
          <h2 id="titulo-duvidas">Dúvidas</h2>
          <p>
            Tem outra?{" "}
            <Link href="/faq" className="lk">
              Veja todas
            </Link>
          </p>
        </div>
        <div className="split-body">
          <FaqList items={duvidas.filter((d) => d.home)} />
        </div>
      </div>
    </section>
  );
}
