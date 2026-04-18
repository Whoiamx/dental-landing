"use client";

import { useState } from "react";
import { FAQS } from "@/lib/data";

export function Faq() {
  const [open, setOpen] = useState<number>(0);

  return (
    <section id="faq" className="faq">
      <div className="shell">
        <div className="faq-grid">
          <div className="reveal">
            <span className="eyebrow">04 · Preguntas</span>
            <h2 className="section-title">
              Dudas
              <br />
              frecuentes
            </h2>
            <p className="section-lede" style={{ marginTop: 20 }}>
              Lo que más nos preguntan en WhatsApp. Si no encuentras tu
              respuesta, escríbenos — tardamos menos de 10 minutos en contestar.
            </p>
          </div>

          <div className="faq-list reveal-stagger">
            {FAQS.map((f, i) => (
              <div
                key={f.q}
                className={`faq-item ${open === i ? "open" : ""}`}
              >
                <button
                  className="faq-q"
                  onClick={() => setOpen(open === i ? -1 : i)}
                >
                  <span>{f.q}</span>
                  <span className="faq-toggle">+</span>
                </button>
                <div className="faq-a">
                  <div className="faq-a-inner">{f.a}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
