"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { CASOS } from "@/lib/data";

export function Galeria() {
  const [tab, setTab] = useState(0);
  const [clip, setClip] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const updateFromEvent = (e: MouseEvent | TouchEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const clientX =
      "touches" in e ? e.touches[0].clientX : (e as MouseEvent).clientX;
    const x = clientX - rect.left;
    const pct = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setClip(pct);
  };

  useEffect(() => {
    const onMove = (e: MouseEvent | TouchEvent) => {
      if (dragging.current) updateFromEvent(e);
    };
    const onUp = () => {
      dragging.current = false;
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("touchmove", onMove);
    window.addEventListener("mouseup", onUp);
    window.addEventListener("touchend", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("touchmove", onMove);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("touchend", onUp);
    };
  }, []);

  const start = () => {
    dragging.current = true;
  };

  const caso = CASOS[tab];

  return (
    <section id="galeria" className="galeria">
      <div className="shell">
        <div className="section-head reveal">
          <div>
            <span className="eyebrow">03 · Casos reales</span>
            <h2 className="section-title">
              Trabajos de nuestros
              <br />
              pacientes
            </h2>
          </div>
          <p className="section-lede">
            Desliza el control para ver la transformación real. Fotografías
            clínicas sin retoque, con consentimiento del paciente.
          </p>
        </div>

        <div className="galeria-tabs reveal">
          {CASOS.map((c, i) => (
            <button
              key={c.cat}
              className={`filter-chip ${tab === i ? "active" : ""}`}
              onClick={() => {
                setTab(i);
                setClip(50);
              }}
            >
              {c.cat}
            </button>
          ))}
        </div>

        <div
          className="ba-slider reveal"
          ref={ref}
          style={{ ["--clip" as keyof CSSProperties]: `${clip}%` } as CSSProperties}
          onMouseDown={start}
          onTouchStart={start}
        >
          <div
            className="ba-img before"
            style={{ backgroundImage: `url(${caso.before})` }}
          />
          <div
            className="ba-img after"
            style={{ backgroundImage: `url(${caso.after})` }}
          />
          <div className="ba-tag before">ANTES</div>
          <div className="ba-tag after">DESPUÉS</div>
          <div className="ba-handle">
            <div className="ba-handle-btn" aria-label="Arrastra para comparar">
              ‹ ›
            </div>
          </div>
        </div>

        <p className="ba-caption">
          <strong>
            Caso #{String(tab + 1).padStart(2, "0")} · {caso.cat}
          </strong>{" "}
          — {caso.paciente} · {caso.trat}
        </p>
        {caso.notas && <p className="ba-notas">{caso.notas}</p>}
      </div>
    </section>
  );
}
