"use client";
import { useState } from "react";
import Icon from "./Icon";
import Reveal from "./Reveal";
import { CATEGORIES, SERVICES } from "@/lib/site";

export default function Services() {
  const [cat, setCat] = useState<string>("todas");
  const list = cat === "todas" ? SERVICES : SERVICES.filter((s) => s.category === cat);

  return (
    <>
      <Reveal>
        <div className="tabs" role="tablist" aria-label="Categorías de soluciones">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={cat === c.id}
              className={`tab ${cat === c.id ? "tab--on" : ""}`}
              onClick={() => setCat(c.id)}
            >
              {c.label}
            </button>
          ))}
        </div>
      </Reveal>

      <div className="grid grid--svc" key={cat}>
        {list.map((s, i) => (
          <article className="card card--svc pop" style={{ animationDelay: `${i * 40}ms` }} key={s.title}>
            <div className="card__icon">
              <Icon name={s.icon} size={24} />
            </div>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
            <ul className="tags">
              {s.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </>
  );
}
