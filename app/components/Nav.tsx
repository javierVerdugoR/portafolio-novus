"use client";
import { useEffect, useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { NAV } from "@/lib/site";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={`nav ${scrolled || open ? "nav--solid" : ""}`}>
      <div className="container nav__in">
        {/* El logo va sobre un recuadro azul marino para conservar su color original. */}
        <a href="#inicio" className="nav__logo" aria-label="NOVUS, inicio" onClick={() => setOpen(false)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/nobusLogo.png" alt="NOVUS" height={40} />
        </a>

        <nav className="nav__links" aria-label="Principal">
          {NAV.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>

        <a href="#contacto" className="btn btn--primary btn--sm nav__cta">
          Hablemos <ArrowRight size={16} aria-hidden="true" />
        </a>

        <button
          className="nav__burger"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <div className={`drawer ${open ? "drawer--open" : ""}`} aria-hidden={!open}>
        {NAV.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
            {l.label}
          </a>
        ))}
        <a href="#contacto" className="btn btn--primary" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
          Hablemos <ArrowRight size={16} aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}
