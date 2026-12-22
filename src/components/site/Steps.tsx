import { passos } from "@/config/site";

/** Os 4 passos na home, só com o resumo. */
export function Steps() {
  return (
    <section className="sec" aria-labelledby="titulo-passos">
      <div className="wrap">
        <div className="sec-top">
          <h2 id="titulo-passos">Como funciona</h2>
        </div>
        <ol className="steps">
          {passos.map((p, i) => (
            <li key={p.titulo}>
              <span className="steps-n" aria-hidden="true">
                {i + 1}
              </span>
              <h3>{p.titulo}</h3>
              <p>{p.resumo}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
