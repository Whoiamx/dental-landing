"use client";

import { useState } from "react";
import { BRAND } from "@/lib/data";
import { Icon } from "./icon";

export function WspFab() {
  const [open, setOpen] = useState(false);
  const waHref = `https://wa.me/${BRAND.whatsapp.replace(/\D/g, "")}`;

  return (
    <>
      <div className={`wsp-popup ${open ? "open" : ""}`}>
        <div className="wsp-popup-head">
          <div className="av">BC</div>
          <div className="info" style={{ flex: 1 }}>
            <b>B&amp;C Odontología</b>
            <span className="online">en línea</span>
          </div>
          <button
            onClick={() => setOpen(false)}
            style={{ fontSize: 20, color: "var(--muted)" }}
            aria-label="Cerrar"
          >
            ×
          </button>
        </div>
        <div className="wsp-msg">
          ¡Hola! 👋 Somos {BRAND.name}. Cuéntanos, ¿en qué podemos ayudarte hoy?
        </div>
        <a href={waHref} className="btn" target="_blank" rel="noopener">
          <Icon name="whatsapp" size={18} /> Iniciar chat
        </a>
      </div>
      <button
        className="wsp-fab"
        onClick={() => setOpen((o) => !o)}
        aria-label="WhatsApp"
      >
        <Icon name="whatsapp" size={28} />
      </button>
    </>
  );
}
