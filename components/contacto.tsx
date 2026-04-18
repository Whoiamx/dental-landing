"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { BRAND, MAP_EMBED_SRC } from "@/lib/data";
import { Icon } from "./icon";

type FormState = {
  nombre: string;
  email: string;
  telefono: string;
  servicio: string;
  mensaje: string;
};

type Errors = Partial<Record<keyof FormState, string>>;

export function Contacto() {
  const [form, setForm] = useState<FormState>({
    nombre: "",
    email: "",
    telefono: "",
    servicio: "",
    mensaje: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const update =
    (k: keyof FormState) =>
    (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm({ ...form, [k]: e.target.value });

  const validate = (): Errors => {
    const errs: Errors = {};
    if (!form.nombre.trim()) errs.nombre = "Tu nombre";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email))
      errs.email = "Email válido";
    if (!form.telefono.trim() || form.telefono.length < 8)
      errs.telefono = "10 dígitos";
    if (!form.servicio) errs.servicio = "Elige uno";
    return errs;
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) setSent(true);
  };

  const waHref = `https://wa.me/${BRAND.whatsapp.replace(/\D/g, "")}`;

  return (
    <section id="contacto" className="contacto">
      <div className="shell">
        <div className="reveal">
          <span className="eyebrow">05 · Contacto</span>
          <h2 className="section-title">
            Agenda tu
            <br />
            primera cita gratis
          </h2>
          <p className="section-lede">
            Valoración estética completa sin costo. Escáner 3D incluido. Llénalo
            en 30 segundos y te contactamos el mismo día.
          </p>
        </div>

        <div className="contacto-grid">
          <div className="contact-info reveal">
            <div className="info-block">
              <div className="label">WhatsApp · respuesta en 10 min</div>
              <a className="value" href={waHref}>
                {BRAND.phone}
              </a>
            </div>
            <div className="info-block">
              <div className="label">Email</div>
              <a className="value" href={`mailto:${BRAND.email}`}>
                {BRAND.email}
              </a>
            </div>
            <div className="info-block">
              <div className="label">Dirección</div>
              <div className="value" style={{ fontSize: 18 }}>
                {BRAND.address}
              </div>
            </div>
            <div className="info-block">
              <div className="label">Horarios</div>
              <div className="value" style={{ fontSize: 16 }}>
                {BRAND.hours}
              </div>
            </div>

            <div className="map-embed">
              <iframe
                title={`Mapa · ${BRAND.address}`}
                src={MAP_EMBED_SRC}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>

          <div className="form-card reveal">
            {sent ? (
              <div className="form-success">
                <div className="check">✓</div>
                <h4>¡Solicitud recibida!</h4>
                <p>
                  Te contactaremos en menos de una hora al teléfono o email que
                  nos diste. Gracias por confiar en {BRAND.name}.
                </p>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <h3>Formulario de cita</h3>
                <p>Llénalo en 30 segundos y te llamamos de vuelta.</p>

                <div className="form-row">
                  <div className={`field ${errors.nombre ? "error" : ""}`}>
                    <label>Nombre completo</label>
                    <input
                      type="text"
                      value={form.nombre}
                      onChange={update("nombre")}
                      placeholder="María García"
                    />
                    {errors.nombre && (
                      <span className="err-msg">{errors.nombre}</span>
                    )}
                  </div>
                  <div className={`field ${errors.telefono ? "error" : ""}`}>
                    <label>Teléfono</label>
                    <input
                      type="tel"
                      value={form.telefono}
                      onChange={update("telefono")}
                      placeholder="55 1234 5678"
                    />
                    {errors.telefono && (
                      <span className="err-msg">{errors.telefono}</span>
                    )}
                  </div>
                </div>

                <div className={`field ${errors.email ? "error" : ""}`}>
                  <label>Email</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={update("email")}
                    placeholder="maria@email.com"
                  />
                  {errors.email && (
                    <span className="err-msg">{errors.email}</span>
                  )}
                </div>

                <div className={`field ${errors.servicio ? "error" : ""}`}>
                  <label>Servicio de interés</label>
                  <select value={form.servicio} onChange={update("servicio")}>
                    <option value="">Selecciona un servicio...</option>
                    <option>Limpieza / Chequeo general</option>
                    <option>Blanqueamiento LED</option>
                    <option>Carillas de porcelana</option>
                    <option>Alineadores invisibles</option>
                    <option>Brackets estéticos</option>
                    <option>Implantes dentales</option>
                    <option>Odontopediatría</option>
                    <option>Urgencia / No estoy seguro</option>
                  </select>
                  {errors.servicio && (
                    <span className="err-msg">{errors.servicio}</span>
                  )}
                </div>

                <div className="field">
                  <label>Mensaje (opcional)</label>
                  <textarea
                    value={form.mensaje}
                    onChange={update("mensaje")}
                    placeholder="Cuéntanos un poco..."
                  />
                </div>

                <div className="form-submit">
                  <button type="submit" className="btn btn-accent btn-lg">
                    Enviar solicitud <Icon name="arrow-right" />
                  </button>
                  <small>🔒 100% confidencial · No spam</small>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
