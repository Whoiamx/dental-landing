import { HERO_IMG, RESENAS, MARQUEE_ITEMS } from "@/lib/data";
import { Icon } from "./icon";

export function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="shell">
        <div className="hero-grid">
          <div>
            <div className="hero-eyebrow">
              <span className="pill">NUEVO</span>
              Escáner 3D gratis en tu primera cita
            </div>
            <h1 className="hero-title">
              El cuidado que tu <span className="accent">sonrisa</span> merece.
            </h1>
            <p className="hero-sub">
              Odontología integral con tecnología de vanguardia. Más de una
              década dedicados a la salud bucal de nuestros pacientes, con
              tratamientos personalizados y resultados que hablan por sí solos.
            </p>
            <div className="hero-ctas">
              <a href="#contacto" className="btn btn-accent btn-lg">
                Agendar cita gratis <Icon name="arrow-right" />
              </a>
              <a href="#servicios" className="btn btn-ghost btn-lg">
                Ver servicios
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div
              className="hero-video"
              style={{
                backgroundImage: `url(${HERO_IMG})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
            <div className="hero-stat">
              <div className="hero-stat-num">+250</div>
              <div className="hero-stat-lbl">
                sonrisas
                <br />
                diseñadas
              </div>
            </div>
            <div className="hero-review-card">
              <div className="avatars">
                {RESENAS.avatars.map((a) => (
                  <div key={a} className="av">
                    {a}
                  </div>
                ))}
              </div>
              <div style={{ flex: 1 }}>
                <div className="stars">★★★★★</div>
                <div className="txt">
                  <b>{RESENAS.rating}</b> · {RESENAS.total} reseñas Google
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="marquee">
        <div className="marquee-track">
          {[0, 1].map((loop) => (
            <span key={loop}>
              {MARQUEE_ITEMS.map((item) => (
                <span key={`${loop}-${item}`}>
                  {item} <span className="dot"></span>{" "}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
