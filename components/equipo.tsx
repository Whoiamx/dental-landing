import { EQUIPO } from "@/lib/data";

export function Equipo() {
  return (
    <section id="equipo" className="equipo">
      <div className="shell">
        <div className="section-head reveal">
          <div>
            <span className="eyebrow">02 · Equipo</span>
            <h2 className="section-title">
              Profesionales
              <br />
              que te cuidan
            </h2>
          </div>
          <p className="section-lede">
            Un equipo de especialistas con más de 12 años de experiencia. Cada
            uno es maestro en lo suyo.
          </p>
        </div>

        <div className="equipo-grid reveal-stagger">
          {EQUIPO.map((doc) => (
            <div key={doc.name} className="doc-card">
              <div
                className="doc-photo"
                style={{ backgroundImage: `url(${doc.img})` }}
              >
                <span className="doc-tag">{doc.tag}</span>
              </div>
              <div className="doc-info">
                <h3>{doc.name}</h3>
                <div className="doc-role">{doc.role}</div>
                <p className="doc-bio">{doc.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
