import { SERVICIOS } from "@/lib/data";

export function Servicios() {
  return (
    <section id="servicios" className="servicios">
      <div className="shell">
        <div className="section-head reveal">
          <div>
            <span className="eyebrow">01 · Servicios</span>
            <h2 className="section-title">
              Todo lo que tu
              <br />
              sonrisa necesita
            </h2>
          </div>
          <p className="section-lede">
            Desde una limpieza semestral hasta el rediseño completo de tu
            sonrisa. Tratamientos integrales con tecnología de vanguardia.
          </p>
        </div>

        <div className="servicios-grid reveal-stagger">
          {SERVICIOS.map((s) => (
            <div key={s.title} className="servicio-card">
              <div className="servicio-icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p className="servicio-desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
