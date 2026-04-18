import { TESTIMONIOS } from "@/lib/data";

export function Testimonios() {
  const loop = [...TESTIMONIOS, ...TESTIMONIOS];

  return (
    <section id="testimonios" className="testimonios">
      <div className="shell">
        <div className="section-head reveal">
          <div>
            <span className="eyebrow">04 · Testimonios</span>
            <h2 className="section-title">
              Pacientes que
              <br />
              ya sonríen distinto
            </h2>
          </div>
          <p className="section-lede">
            Historias reales de quienes confiaron en nuestro equipo. Reseñas
            verificadas en Google y Doctoralia.
          </p>
        </div>
      </div>

      <div className="testi-marquee reveal">
        <div className="testi-track">
          {loop.map((t, i) => (
            <figure key={`${t.nombre}-${i}`} className="testi-card" aria-hidden={i >= TESTIMONIOS.length || undefined}>
              <div className="testi-stars" aria-label={`${t.rating} de 5`}>
                {"★".repeat(t.rating)}
              </div>
              <blockquote className="testi-quote">{t.quote}</blockquote>
              <figcaption className="testi-foot">
                <div className="testi-av">{t.inits}</div>
                <div className="testi-meta">
                  <strong>{t.nombre}</strong>
                  <span>
                    {t.edad} · {t.trat}
                  </span>
                </div>
                <span className="testi-source">{t.fuente}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
