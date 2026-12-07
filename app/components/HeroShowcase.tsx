"use client";
import { useEffect, useState } from "react";
import {
  Bell,
  CalendarCheck2,
  CheckCheck,
  Home,
  MapPin,
  Package,
  Search,
  ShoppingBag,
  TrendingUp,
  User,
  Users,
  LayoutGrid,
  Boxes,
  ClipboardList,
} from "lucide-react";

const SLIDES = [
  { id: "panel", label: "Panel de control" },
  { id: "movil", label: "App móvil" },
  { id: "web", label: "App web" },
  { id: "whatsapp", label: "Asistente de citas" },
];

const INTERVAL = 6000;

// Ejemplos ilustrativos de lo que construye NOVUS.
export default function HeroShowcase() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setI((n) => (n + 1) % SLIDES.length), INTERVAL);
    return () => clearTimeout(t);
  }, [i, paused]);

  return (
    <div
      className="sc"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carrusel"
      aria-label="Ejemplos de soluciones"
    >
      <div className="sc__blob sc__blob--a" aria-hidden="true" />
      <div className="sc__blob sc__blob--b" aria-hidden="true" />

      <div className="sc__stage">
        {/* 1 · Panel de control */}
        <div className={`slide ${i === 0 ? "on" : ""}`} aria-hidden={i !== 0}>
          <div className="win">
            <div className="win__bar">
              <i /> <i /> <i />
              <span>Panel de control</span>
            </div>
            <div className="win__body">
              <div className="kpis">
                <div>
                  <small>Ventas del mes</small>
                  <b>$128,400</b>
                  <em>
                    <TrendingUp size={12} /> +12%
                  </em>
                </div>
                <div>
                  <small>Pedidos</small>
                  <b>1,284</b>
                </div>
                <div>
                  <small>Clientes nuevos</small>
                  <b>96</b>
                </div>
              </div>
              <div className="chart">
                {[38, 52, 46, 66, 58, 80, 72, 94].map((h, k) => (
                  <span key={k} style={{ height: `${h}%`, animationDelay: `${200 + k * 80}ms` }} />
                ))}
              </div>
              <ul className="rows">
                <li>
                  <Package size={15} /> Pedidos enviados hoy <em>48</em>
                </li>
                <li>
                  <Users size={15} /> Clientes atendidos <em>132</em>
                </li>
                <li>
                  <ClipboardList size={15} /> Reporte diario <em className="ok">Enviado</em>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* 2 · App móvil */}
        <div className={`slide ${i === 1 ? "on" : ""}`} aria-hidden={i !== 1}>
          <div className="phone">
            <div className="phone__notch" />
            <div className="phone__screen app">
              <div className="app__top">
                <div>
                  <small>Buenos días</small>
                  <b>Hola, Ana 👋</b>
                </div>
                <span className="app__bell">
                  <Bell size={16} />
                </span>
              </div>
              <div className="app__hero">
                <small>Pedido #1042</small>
                <b>En camino</b>
                <div className="app__prog">
                  <span />
                </div>
                <p>
                  <MapPin size={13} /> Llega en 12 minutos
                </p>
              </div>
              <h4>Mis pedidos</h4>
              <ul className="app__list">
                <li>
                  <span>
                    <Package size={16} />
                  </span>
                  <div>
                    <b>Pedido #1038</b>
                    <small>Entregado ayer</small>
                  </div>
                  <em>$420</em>
                </li>
                <li>
                  <span>
                    <ShoppingBag size={16} />
                  </span>
                  <div>
                    <b>Pedido #1031</b>
                    <small>Entregado el lunes</small>
                  </div>
                  <em>$985</em>
                </li>
              </ul>
              <nav className="app__tabs">
                <Home size={19} className="act" />
                <Search size={19} />
                <ShoppingBag size={19} />
                <User size={19} />
              </nav>
            </div>
          </div>
        </div>

        {/* 3 · App web */}
        <div className={`slide ${i === 2 ? "on" : ""}`} aria-hidden={i !== 2}>
          <div className="win win--web">
            <div className="win__bar">
              <i /> <i /> <i />
              <span className="url">miempresa.com/pedidos</span>
            </div>
            <div className="web">
              <aside>
                <b>Mi empresa</b>
                <p className="act">
                  <LayoutGrid size={14} /> Inicio
                </p>
                <p>
                  <ShoppingBag size={14} /> Pedidos
                </p>
                <p>
                  <Users size={14} /> Clientes
                </p>
                <p>
                  <Boxes size={14} /> Inventario
                </p>
              </aside>
              <div className="web__main">
                <h4>Pedidos de hoy</h4>
                <ul>
                  {[
                    ["#1045", "Distribuidora Norte", "Entregado", "ok", "$12,300"],
                    ["#1046", "Comercial Pacífico", "En proceso", "wip", "$8,750"],
                    ["#1047", "Grupo Alfa", "Pendiente", "wait", "$21,400"],
                    ["#1048", "Servicios del Valle", "En proceso", "wip", "$5,980"],
                  ].map((r, k) => (
                    <li key={r[0]} style={{ animationDelay: `${250 + k * 140}ms` }}>
                      <b>{r[0]}</b>
                      <span>{r[1]}</span>
                      <em className={r[3]}>{r[2]}</em>
                      <strong>{r[4]}</strong>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* 4 · Asistente de citas por WhatsApp */}
        <div className={`slide ${i === 3 ? "on" : ""}`} aria-hidden={i !== 3}>
          <div className="phone">
            <div className="phone__notch" />
            <div className="phone__screen wa-chat">
              <div className="wa-chat__head">
                <span className="av">C</span>
                <div>
                  <b>Clínica Salud</b>
                  <small>asistente virtual · en línea</small>
                </div>
              </div>
              <div className="wa-chat__msgs">
                <p className="m m--in" style={{ ["--i" as string]: 0 }}>
                  Hola, quiero una cita para mañana
                </p>
                <p className="m m--out" style={{ ["--i" as string]: 1 }}>
                  ¡Hola! Tengo disponible a las 10:00 am o a las 4:30 pm. ¿Cuál prefieres?
                </p>
                <p className="m m--in" style={{ ["--i" as string]: 2 }}>
                  A las 10, por favor
                </p>
                <p className="m m--out" style={{ ["--i" as string]: 3 }}>
                  ¡Listo! Tu cita quedó para mañana a las 10:00 am. Te enviaré un recordatorio.
                  <CheckCheck size={14} />
                </p>
              </div>
              <div className="wa-chat__chip" style={{ ["--i" as string]: 4 }}>
                <CalendarCheck2 size={15} /> Cita agregada al calendario
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="sc__tabs" role="tablist">
        {SLIDES.map((s, k) => (
          <button
            key={s.id}
            role="tab"
            aria-selected={i === k}
            className={`sc__tab ${i === k ? "on" : ""}`}
            onClick={() => setI(k)}
          >
            <span>{s.label}</span>
            <i style={i === k && !paused ? { animationDuration: `${INTERVAL}ms` } : undefined} />
          </button>
        ))}
      </div>
      <span className="sc__caption">Ejemplos ilustrativos</span>
    </div>
  );
}
