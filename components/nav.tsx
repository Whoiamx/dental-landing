"use client";

import type { MouseEvent } from "react";
import { Icon } from "./icon";

export function Nav() {
  const scrollTo = (id: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.offsetTop - 60, behavior: "smooth" });
  };

  return (
    <nav className="nav">
      <div className="nav-inner">
        <a href="#inicio" className="logo" onClick={scrollTo("inicio")}>
          <span className="logo-mark">
            B<span style={{ color: "var(--accent)" }}>&amp;</span>C
          </span>
          <span className="logo-sub">Odontología</span>
        </a>
        <div className="nav-links">
          <a href="#servicios" onClick={scrollTo("servicios")}>
            Servicios
          </a>
          <a href="#equipo" onClick={scrollTo("equipo")}>
            Equipo
          </a>
          <a href="#galeria" onClick={scrollTo("galeria")}>
            Trabajos
          </a>
          <a href="#faq" onClick={scrollTo("faq")}>
            FAQ
          </a>
          <a href="#contacto" onClick={scrollTo("contacto")}>
            Contacto
          </a>
        </div>
        <a
          href="#contacto"
          onClick={scrollTo("contacto")}
          className="btn btn-primary"
        >
          Agendar cita <Icon name="arrow-up-right" />
        </a>
      </div>
    </nav>
  );
}
