"use client";
import { useState } from "react";
import { Plus } from "lucide-react";
import { FAQ } from "@/lib/site";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="faq">
      {FAQ.map((f, i) => {
        const on = open === i;
        return (
          <div className={`faq__item ${on ? "faq__item--on" : ""}`} key={f.q}>
            <h3>
              <button
                aria-expanded={on}
                aria-controls={`faq-${i}`}
                id={`faq-btn-${i}`}
                onClick={() => setOpen(on ? null : i)}
              >
                <span>{f.q}</span>
                <Plus size={20} aria-hidden="true" />
              </button>
            </h3>
            <div id={`faq-${i}`} role="region" aria-labelledby={`faq-btn-${i}`} className="faq__panel">
              <div>
                <p>{f.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
