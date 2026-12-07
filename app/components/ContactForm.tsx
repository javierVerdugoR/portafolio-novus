"use client";
import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";
import { CONTACT } from "@/lib/site";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

export default function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sent" | "unconfigured">("idle");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") || "").trim();
    const email = String(fd.get("email") || "").trim();
    const service = String(fd.get("service") || "").trim();
    const message = String(fd.get("message") || "").trim();

    const next: Errors = {};
    if (name.length < 2) next.name = "Escribe tu nombre o el de tu empresa.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) next.email = "Escribe un correo válido.";
    if (message.length < 10) next.message = "Cuéntanos un poco más (mínimo 10 caracteres).";
    setErrors(next);
    if (Object.keys(next).length) return;

    const body =
      `Hola, soy ${name} (${email}).` +
      (service ? `\nMe interesa: ${service}.` : "") +
      `\n\n${message}`;

    if (CONTACT.whatsapp) {
      window.open(`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(body)}`, "_blank", "noopener");
      setStatus("sent");
    } else if (CONTACT.email) {
      window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
        "Solicitud de diagnóstico — " + name
      )}&body=${encodeURIComponent(body)}`;
      setStatus("sent");
    } else {
      // Sin canal configurado: no fingimos que se envió.
      setStatus("unconfigured");
    }
  }

  if (status === "sent") {
    return (
      <div className="form form--done" role="status">
        <CheckCircle2 size={44} aria-hidden="true" />
        <h3>¡Gracias! Ya casi estamos.</h3>
        <p>Si tu aplicación de mensajes o correo no se abrió, vuelve a intentarlo con el botón.</p>
        <button className="btn btn--ghost" onClick={() => setStatus("idle")}>
          Enviar otro mensaje
        </button>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="field">
        <label htmlFor="name">Nombre y empresa</label>
        <input id="name" name="name" autoComplete="organization" placeholder="Ej. Grupo Alfa"
          aria-invalid={!!errors.name} aria-describedby={errors.name ? "e-name" : undefined} />
        {errors.name && <span className="err" id="e-name">{errors.name}</span>}
      </div>

      <div className="field">
        <label htmlFor="email">Correo electrónico</label>
        <input id="email" name="email" type="email" autoComplete="email" placeholder="nombre@empresa.com"
          aria-invalid={!!errors.email} aria-describedby={errors.email ? "e-email" : undefined} />
        {errors.email && <span className="err" id="e-email">{errors.email}</span>}
      </div>

      <div className="field">
        <label htmlFor="service">¿Qué te interesa? <em>(opcional)</em></label>
        <select id="service" name="service" defaultValue="">
          <option value="">Aún no lo sé, necesito orientación</option>
          <option>Software o ERP a la medida</option>
          <option>Aplicación móvil o web</option>
          <option>Automatización de procesos</option>
          <option>Tableros de control y reportes</option>
          <option>Agente de atención 24/7</option>
          <option>Modernizar o conectar mis sistemas</option>
        </select>
      </div>

      <div className="field">
        <label htmlFor="message">Cuéntanos qué necesita tu negocio</label>
        <textarea id="message" name="message" rows={4} placeholder="Ej. Queremos una app para que nuestros clientes hagan pedidos."
          aria-invalid={!!errors.message} aria-describedby={errors.message ? "e-message" : undefined} />
        {errors.message && <span className="err" id="e-message">{errors.message}</span>}
      </div>

      {status === "unconfigured" && (
        <p className="notice" role="alert">
          <AlertCircle size={18} aria-hidden="true" />
          Falta configurar el canal de contacto (WhatsApp o correo) en <code>lib/site.ts</code>.
        </p>
      )}

      <button type="submit" className="btn btn--primary btn--lg">
        Solicitar diagnóstico <ArrowRight size={18} aria-hidden="true" />
      </button>
      <p className="form__note">Respondemos directo, sin bots ni mensajes automáticos.</p>
    </form>
  );
}
