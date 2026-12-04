"use client";
import { useState, useEffect, useRef } from "react";
import {
  Lightbulb,
  Target,
  CalendarClock,
  UtensilsCrossed,
  Headset,
  TrendingUp,
  LayoutDashboard,
  Mail,
  Workflow,
  ScanText,
  BookOpenCheck,
  DatabaseZap,
  Boxes,
  ShieldCheck,
  LifeBuoy,
  Gauge,
  Smile,
} from "lucide-react";

// ─── Estilos responsive inyectados ───────────────────────────────────────────
const RESPONSIVE_CSS = `
  /* ── Cursor: oculto en touch ── */
  @media (hover: none) {
    .cur, .cur-r { display: none !important; }
  }

  /* ── Hero: nowrap solo si cabe ── */
  @media (max-width: 860px) {
    .hero-h1-line { white-space: normal !important; }
  }

  /* ── Hero text: desktop static / mobile typewriter ── */
  .hero-tw-desktop { display: block; }
  .hero-tw-mobile  { display: none; }
  @media (max-width: 860px) {
    .hero-tw-desktop { display: none !important; }
    .hero-tw-mobile  { display: block !important; }
  }

  /* ── Hero grid ── */
  @media (max-width: 860px) {
    .hero-wrap {
      min-height: 100svh !important;
      display: flex !important;
      flex-direction: column !important;
      padding-top: 7rem !important;
      padding-bottom: 2.5rem !important;
    }
    .hero-grid {
      grid-template-columns: 1fr !important;
      text-align: center !important;
      gap: 0 !important;
      flex: 1 !important;
      display: flex !important;
      flex-direction: column !important;
    }
    .hero-grid > div:first-child {
      display: flex !important;
      flex-direction: column !important;
      flex: 1 !important;
    }
    .hero-logo {
      order: -1 !important;
      justify-content: center !important;
      margin-bottom: 2.5rem !important;
    }
    .hero-logo img {
      width: 190px !important;
    }
    .hero-logo > div > div:first-child { display: none !important; }
    .hero-logo > div > div:nth-child(2) { display: none !important; }
    .hero-intro-p { margin-left: auto !important; margin-right: auto !important; }
    .hero-ctas  { justify-content: center !important; margin-top: auto !important; padding-top: 1rem !important; }
    .hero-pill  { margin-left: auto !important; margin-right: auto !important; }
    .hero-pill  { display: none !important; }
    .a2         { margin-top: auto !important; }
    .hero-tw-mobile { text-align: center !important; }
    .hero-tw-mobile span { text-align: center !important; }
    .a2 p { text-align: center !important; }
  }

  /* ── Servicios header 2 col ── */
  @media (max-width: 860px) {
    .sv-header {
      grid-template-columns: 1fr !important;
      gap: 1rem !important;
    }
    .sv-cards {
      grid-template-columns: 1fr !important;
    }
    .sv-card-item { width: 100% !important; margin-left: 0 !important; margin-right: 0 !important; }
  }

  /* ── Portfolio cube layout ── */
  @media (max-width: 900px) {
    .portfolio-section   { height: auto !important; }
    .cube-sticky {
      position: relative !important;
      height: auto !important;
      overflow: visible !important;
      display: flex !important;
      flex-direction: column !important;
      align-items: stretch !important;
      padding: 4rem 0 2rem !important;
    }
    .cube-layout {
      grid-template-columns: 1fr !important;
      gap: .8rem !important;
      display: flex !important;
      flex-direction: column !important;
    }
    .cube-left           { order: 0 !important; }
    .cube-right          { order: 1 !important; overflow: visible !important; display: flex !important; align-items: flex-start !important; padding: 0 1rem !important; }
    .cube-info-desc      { display: none !important; }
    .cube-hint           { display: none !important; }
    .cube-heading        { display: flex !important; }
    .cube-title-ticker   { display: none !important; }
    .cube-dots           { margin-top: .6rem !important; }
    .cube-left .cube-dots { display: none !important; }
    .cube-tags           { margin-top: .6rem !important; }
    .cube-desktop-only   { display: none !important; }
    .cube-right > div    { width: 100% !important; max-width: 100% !important; }
  }
  @media (min-width: 901px) {
    .cube-mobile-only    { display: none !important; }
  }

  /* ── Stack section ── */
  @media (max-width: 860px) {
    .stack-grid {
      grid-template-columns: 1fr !important;
      gap: 2.5rem !important;
    }
  }

  /* ── Sobre mí grid ── */
  @media (max-width: 860px) {
    .about-grid {
      grid-template-columns: 1fr !important;
      gap: 2rem !important;
    }
    .about-divider { display: none !important; }
    .about-stats   { grid-template-columns: repeat(2,1fr) !important; }
  }
  @media (max-width: 480px) {
    .about-stats   { grid-template-columns: 1fr 1fr !important; }
  }

  /* ── Contacto grid ── */
  @media (max-width: 860px) {
    .contact-grid {
      grid-template-columns: 1fr !important;
      gap: 2.5rem !important;
    }
  }

  /* ── Footer ── */
  @media (max-width: 640px) {
    .footer-inner {
      flex-direction: column !important;
      align-items: center !important;
      text-align: center !important;
      gap: 1rem !important;
    }
  }

  /* ── Nav hamburger ── */
  .hamburger {
    display: none;
    flex-direction: column;
    gap: 5px;
    background: none;
    border: none;
    cursor: pointer;
    padding: 6px;
    z-index: 200;
  }
  .hamburger span {
    display: block;
    width: 24px;
    height: 2px;
    background: rgba(255,255,255,.75);
    border-radius: 2px;
    transition: all .3s ease;
    transform-origin: center;
  }
  .hamburger.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
  .hamburger.open span:nth-child(2) { opacity: 0; transform: scaleX(0); }
  .hamburger.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

  @media (max-width: 768px) {
    .hamburger { display: flex !important; }
    .nav-menu  { display: none !important; }
  }
  @media (min-width: 769px) {
    .nav-menu {
      display: flex !important;
      opacity: 1 !important;
      pointer-events: all !important;
      position: static !important;
      flex-direction: row !important;
      align-items: center !important;
      gap: 2rem !important;
      background: none !important;
      backdrop-filter: none !important;
    }
    .hamburger { display: none !important; }
  }

  /* ── Wrap padding mobile ── */
  @media (max-width: 520px) {
    .wrap { padding-left: 1.2rem !important; padding-right: 1.2rem !important; }
  }

  /* ── Cube card face padding mobile ── */
  @media (max-width: 520px) {
    .cube-card-face {
      padding: 1.4rem 1.5rem 1.2rem !important;
      overflow-y: auto !important;
    }
    .cube-card-face p {
      font-size: .8rem !important;
      line-height: 1.65 !important;
      text-align: justify !important;
    }
  }

  /* ── Contacto form padding mobile ── */
  @media (max-width: 520px) {
    .contact-form { padding: 1.6rem !important; }
  }

`;
// ─── Motor de partículas antigravity (NUBE DE FLUIDO INTERACTIVO) ───────────
function AntigravityCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    let animId = 0;
    
    const particles: any[] = [];
    const numParticles = 1400; // Densidad orgánica para la nube
    
    // Dimensiones iniciales del lienzo
    let cx = window.innerWidth / 2;
    let cy = window.innerHeight / 2;
    
    // Punto central dinámico que flotará siguiendo al mouse
    const cloudCenter = { x: cx, y: cy };
    const mouse = { x: cx, y: cy, active: false };

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };
    
    const onMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseleave", onMouseLeave);

    const resize = () => {
      const p = canvas.parentElement;
      canvas.width = p ? p.clientWidth : window.innerWidth;
      canvas.height = p ? p.clientHeight : window.innerHeight;
      
      cx = canvas.width / 2;
      cy = canvas.height / 2;
      
      particles.length = 0;
      
      // Tamaño delimitado de la nube (No satura toda la pantalla)
      const maxRadius = Math.min(canvas.width, canvas.height) * 0.52; 
      
      for (let i = 0; i < numParticles; i++) {
        const angle = Math.random() * Math.PI * 2;
        const r = maxRadius * Math.pow(Math.random(), 1.3); 
        
        // Desplazamiento local estático relativo al centro de la nube
        const offsetX = Math.cos(angle) * r;
        const offsetY = Math.sin(angle) * r;
        
        particles.push({
          offsetX, offsetY,
          x: cx + offsetX, y: cy + offsetY,   
          vx: 0, vy: 0,             
          radius: r,
          maxRadius,
          length: Math.random() * 2 + 3.5, // Trazo corto y limpio
          thickness: Math.random() * 1.3 + 1.2,
          angleField: Math.random() * Math.PI * 2 // Desfase único para la onda
        });
      }
    };
    
    resize();
    window.addEventListener("resize", resize);

    // Gradiente horizontal dinámico (Azul -> Magenta -> Naranja)
    const getColor = (xPos: number, opacity: number) => {
      const ratio = Math.max(0, Math.min(1, xPos / canvas.width));
      let hue;
      if (ratio < 0.5) {
        hue = 215 + (ratio * 2) * (310 - 215); 
      } else {
        hue = 310 + ((ratio - 0.5) * 2) * (380 - 310); 
        if (hue >= 360) hue -= 360;
      }
      return `hsla(${hue}, 95%, 62%, ${opacity})`;
    };

    // Ajuste fino de constantes físicas (Efecto dona y sábana elástica)
    const REPULSION_RADIUS = 135; // El hueco libre de ~3cm alrededor del ratón
    const REPULSION_FORCE = 7.5;  // Magnitud de empuje del cursor
    const SPRING = 0.055;         // Coeficiente de elasticidad del resorte
    const FRICTION = 0.78;        // Amortiguación para evitar vibración robótica

    const draw = (time: number) => {
      // Limpia el lienzo respetando el color de fondo subyacente de la web
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Persecución fluida y amortiguada del centro de la nube hacia el mouse
      const targetCX = mouse.active ? mouse.x : cx;
      const targetCY = mouse.active ? mouse.y : cy;
      
      cloudCenter.x += (targetCX - cloudCenter.x) * 0.035; 
      cloudCenter.y += (targetCY - cloudCenter.y) * 0.035;

      particles.forEach((p) => {
        // LA CLAVE DEL EFECTO: La onda armónica corre de forma continua sobre el tiempo 
        // e independiente del desplazamiento, manteniendo la agitación de la tela intacta.
        const waveX = Math.sin(time * 0.0016 + p.angleField) * 16;
        const waveY = Math.cos(time * 0.0013 + p.angleField) * 16;

        // El punto de destino final de la partícula combina la traslación + su offset + su onda viva
        const anchorX = cloudCenter.x + p.offsetX + waveX;
        const anchorY = cloudCenter.y + p.offsetY + waveY;

        // Campo magnético de repulsión (Generación de la dona vacía)
        if (mouse.active) {
          const dxMouse = p.x - mouse.x;
          const dyMouse = p.y - mouse.y;
          const distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse) || 1;

          if (distMouse < REPULSION_RADIUS) {
            const force = Math.pow((REPULSION_RADIUS - distMouse) / REPULSION_RADIUS, 1.3);
            p.vx += (dxMouse / distMouse) * force * REPULSION_FORCE;
            p.vy += (dyMouse / distMouse) * force * REPULSION_FORCE;
          }
        }

        // Integración de fuerzas de restitución (Ley de Hooke)
        p.vx += (anchorX - p.x) * SPRING;
        p.vy += (anchorY - p.y) * SPRING;
        p.vx *= FRICTION;
        p.vy *= FRICTION;
        p.x += p.vx;
        p.y += p.vy;

        // Atenuación visual hacia la periferia exterior de la nube
        const opacity = 1 - Math.pow(p.radius / p.maxRadius, 1.5);
        if (opacity <= 0.02) return;

        ctx.save();
        ctx.translate(p.x, p.y);
        
        // Orientación concéntrica/tangencial respecto al centro de gravedad actual
        const orientationAngle = Math.atan2(p.y - cloudCenter.y, p.x - cloudCenter.x) + Math.PI / 2;
        ctx.rotate(orientationAngle);
        
        ctx.beginPath();
        ctx.moveTo(-p.length, 0);
        ctx.lineTo(p.length, 0);
        
        ctx.strokeStyle = getColor(p.x, opacity);
        ctx.lineWidth = p.thickness;
        ctx.lineCap = "round";
        ctx.stroke();
        
        ctx.restore();
      });
      
      animId = requestAnimationFrame(draw);
    };
    
    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "auto", 
        zIndex: 1,
      }}
    />
  );
}
function drawDash(ctx: CanvasRenderingContext2D, p: any, alpha: number) {
  ctx.save();
  ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
  ctx.fillStyle = p.color;
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rot);
  const w = p.w,
    h = p.h,
    r = h / 2;
  ctx.beginPath();
  ctx.moveTo(-w / 2 + r, -h / 2);
  ctx.lineTo(w / 2 - r, -h / 2);
  ctx.arcTo(w / 2, -h / 2, w / 2, 0, r);
  ctx.arcTo(w / 2, h / 2, w / 2 - r, h / 2, r);
  ctx.lineTo(-w / 2 + r, h / 2);
  ctx.arcTo(-w / 2, h / 2, -w / 2, 0, r);
  ctx.arcTo(-w / 2, -h / 2, -w / 2 + r, -h / 2, r);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

// ─── Partículas flotantes para portafolio ───────────────────────────────────
function StarfallBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current!;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    let animId = 0;
    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      alpha: number;
      targetAlpha: number;
      blinkTimer: number;
      blinkInterval: number;
      color: string;
    }
    const COLORS = ["#00d4b0", "#5ef5e0", "#a0fff0", "#ffffff"];
    let particles: Particle[] = [];
    function makeParticle(W: number, H: number): Particle {
      const ta = 0.15 + Math.random() * 0.55;
      return {
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: 0.8 + Math.random() * 1.6,
        alpha: ta,
        targetAlpha: ta,
        blinkTimer: 0,
        blinkInterval: 80 + Math.random() * 200,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      };
    }
    const resize = () => {
      const p = canvas.parentElement!;
      canvas.width = p.clientWidth;
      canvas.height = p.clientHeight;
      const N = Math.floor((canvas.width * canvas.height) / 4500);
      particles = Array.from({ length: N }, () =>
        makeParticle(canvas.width, canvas.height),
      );
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas.parentElement!);
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const W = canvas.width,
        H = canvas.height;
      for (const p of particles) {
        p.alpha += (p.targetAlpha - p.alpha) * 0.04;
        p.blinkTimer++;
        if (p.blinkTimer >= p.blinkInterval) {
          p.targetAlpha = 0.08 + Math.random() * 0.6;
          p.blinkTimer = 0;
          p.blinkInterval = 80 + Math.random() * 200;
        }
        ctx.save();
        ctx.globalAlpha = p.alpha * 0.3;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = p.r * 5;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 2, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
        ctx.globalAlpha = p.alpha;
        ctx.shadowBlur = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) {
          p.x = 0;
          p.vx *= -1;
        }
        if (p.x > W) {
          p.x = W;
          p.vx *= -1;
        }
        if (p.y < 0) {
          p.y = 0;
          p.vy *= -1;
        }
        if (p.y > H) {
          p.y = H;
          p.vy *= -1;
        }
      }
      animId = requestAnimationFrame(draw);
    };
    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
    };
  }, []);
  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}

// ─── Circuito PCB para Stack ──────────────────────────────────────────────────
function StackBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current!;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    let animId = 0;
    interface SNode {
      x: number;
      y: number;
      pulse: number;
      speed: number;
    }
    interface Trace {
      x1: number;
      y1: number;
      x2: number;
      y2: number;
      progress: number;
      speed: number;
      alpha: number;
    }
    let nodes: SNode[] = [];
    let traces: Trace[] = [];
    const CELL = 80;
    const COLOR = "#00d4b0";
    function build() {
      const W = canvas.width,
        H = canvas.height;
      nodes = [];
      traces = [];
      for (let gx = 0; gx < W + CELL; gx += CELL)
        for (let gy = 0; gy < H + CELL; gy += CELL) {
          const jx = (Math.random() - 0.5) * CELL * 0.55,
            jy = (Math.random() - 0.5) * CELL * 0.55;
          nodes.push({
            x: gx + jx,
            y: gy + jy,
            pulse: Math.random() * Math.PI * 2,
            speed: 0.008 + Math.random() * 0.012,
          });
        }
      for (let i = 0; i < nodes.length; i++)
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[j].x - nodes[i].x,
            dy = nodes[j].y - nodes[i].y;
          if (
            Math.sqrt(dx * dx + dy * dy) < CELL * 1.55 &&
            Math.random() < 0.28
          )
            traces.push({
              x1: nodes[i].x,
              y1: nodes[i].y,
              x2: nodes[j].x,
              y2: nodes[j].y,
              progress: Math.random(),
              speed: 0.0015 + Math.random() * 0.003,
              alpha: 0.06 + Math.random() * 0.1,
            });
        }
    }
    const resize = () => {
      const p = canvas.parentElement!;
      canvas.width = p.clientWidth;
      canvas.height = p.clientHeight;
      build();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas.parentElement!);
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const tr of traces) {
        ctx.beginPath();
        ctx.moveTo(tr.x1, tr.y1);
        ctx.lineTo(tr.x2, tr.y2);
        ctx.strokeStyle = COLOR;
        ctx.globalAlpha = tr.alpha;
        ctx.lineWidth = 0.5;
        ctx.stroke();
        const px = tr.x1 + (tr.x2 - tr.x1) * tr.progress,
          py = tr.y1 + (tr.y2 - tr.y1) * tr.progress;
        const pg = ctx.createRadialGradient(px, py, 0, px, py, 7);
        pg.addColorStop(0, `${COLOR}cc`);
        pg.addColorStop(1, `${COLOR}00`);
        ctx.beginPath();
        ctx.arc(px, py, 7, 0, Math.PI * 2);
        ctx.fillStyle = pg;
        ctx.globalAlpha = tr.alpha * 2.2;
        ctx.fill();
        tr.progress += tr.speed;
        if (tr.progress > 1) tr.progress = 0;
      }
      for (const n of nodes) {
        n.pulse += n.speed;
        const a = 0.08 + 0.1 * Math.abs(Math.sin(n.pulse));
        ctx.beginPath();
        ctx.arc(n.x, n.y, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = COLOR;
        ctx.globalAlpha = a;
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(draw);
    };
    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
    };
  }, []);
  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}

// ─── Patrón chain-link animado para Contacto ─────────────────────────────────
function ContactPatternBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current!;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    let animId = 0;
    let ox = 0,
      oy = 0;
    const CELL = 90;
    const C = "rgba(0,212,176,";
    function drawChain(cx: number, cy: number) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(Math.PI / 4);
      ctx.strokeStyle = C + "0.13)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.roundRect(-13, -5.5, 11, 11, 3);
      ctx.stroke();
      ctx.beginPath();
      ctx.roundRect(2, -5.5, 11, 11, 3);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-2, 0);
      ctx.lineTo(2, 0);
      ctx.stroke();
      ctx.restore();
    }
    function drawCorners(cx: number, cy: number) {
      const d = 16,
        s = 8;
      ctx.strokeStyle = C + "0.14)";
      ctx.lineWidth = 0.7;
      for (const [x1, y1, x2, y2] of [
        [-d, -d, -s, -s],
        [d, -d, s, -s],
        [-d, d, -s, s],
        [d, d, s, s],
      ] as const) {
        ctx.beginPath();
        ctx.moveTo(cx + x1, cy + y1);
        ctx.lineTo(cx + x2, cy + y2);
        ctx.stroke();
      }
    }
    const resize = () => {
      const p = canvas.parentElement!;
      canvas.width = p.clientWidth;
      canvas.height = p.clientHeight;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas.parentElement!);
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ox = (ox + 0.12) % CELL;
      oy = (oy + 0.08) % CELL;
      const sx = -CELL + (ox % CELL),
        sy = -CELL + (oy % CELL);
      for (let x = sx; x < canvas.width + CELL; x += CELL)
        for (let y = sy; y < canvas.height + CELL; y += CELL) {
          drawCorners(x, y);
          drawChain(x, y);
        }
      animId = requestAnimationFrame(draw);
    };
    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
    };
  }, []);
  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}

// ─── Fondo animado de red tecnológica ────────────────────────────────────────
function NetworkBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current as HTMLCanvasElement;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    let animId = 0;
    const MAX_DIST = 140;
    interface Node {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      pulse: number;
      pulseSpeed: number;
    }
    let nodes: Node[] = [];
    const resize = () => {
      const p = canvas.parentElement!;
      canvas.width = p.clientWidth;
      canvas.height = p.clientHeight;
      spawnNodes();
    };
    function spawnNodes() {
      const count = Math.floor((canvas.width * canvas.height) / 9500);
      nodes = [];
      for (let i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.45,
          vy: (Math.random() - 0.5) * 0.45,
          r: Math.random() * 1.8 + 1,
          pulse: Math.random() * Math.PI * 2,
          pulseSpeed: 0.012 + Math.random() * 0.018,
        });
      }
    }
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas.parentElement!);
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const n of nodes) {
        n.pulse += n.pulseSpeed;
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0) n.x = canvas.width;
        if (n.x > canvas.width) n.x = 0;
        if (n.y < 0) n.y = canvas.height;
        if (n.y > canvas.height) n.y = 0;
      }
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i],
            b = nodes[j];
          const dx = a.x - b.x,
            dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < MAX_DIST) {
            const alpha = (1 - dist / MAX_DIST) * 0.35;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(0,212,176,${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }
      for (const n of nodes) {
        const glow = 0.55 + Math.sin(n.pulse) * 0.3;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,212,176,${(glow * 0.85).toFixed(3)})`;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r * 2.4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(94,245,224,${(glow * 0.08).toFixed(3)})`;
        ctx.fill();
      }
      animId = requestAnimationFrame(draw);
    };
    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
    };
  }, []);
  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}

// ─── DATOS ────────────────────────────────────────────────────────────────────
const SERVICES = [
  {
    icon: <CalendarClock size={28} strokeWidth={1.4} />,
    title: "Asistente de Reservaciones y Citas",
    desc: "Agenda automática por WhatsApp o web para restaurantes, consultorios, barberías y spas. Conectado a Google Calendar, con recordatorios y confirmación automática para reducir inasistencias.",
  },
  {
    icon: <UtensilsCrossed size={28} strokeWidth={1.4} />,
    title: "Pedidos y Cobro para Restaurantes",
    desc: "Menú digital con código QR, pedidos desde la mesa o para llevar, pago en línea con Stripe, Mercado Pago o Clip, y ticket enviado directo a cocina.",
  },
  {
    icon: <Headset size={28} strokeWidth={1.4} />,
    title: "Agente de Atención al Cliente 24/7",
    desc: "Bot entrenado con los documentos y preguntas frecuentes de tu negocio, disponible en WhatsApp, web o Messenger para responder en cualquier momento del día.",
  },
  {
    icon: <TrendingUp size={28} strokeWidth={1.4} />,
    title: "Pronóstico de Demanda e Inventario",
    desc: "Modelos que estiman cuánto comprar o producir por día, pensados para restaurantes, farmacias y retail que buscan reducir mermas y quiebres de stock.",
  },
  {
    icon: <LayoutDashboard size={28} strokeWidth={1.4} />,
    title: "Dashboards como Servicio",
    desc: "Tableros en Looker Studio, Qlik o Power BI con suscripción mensual de mantenimiento, para ver el estado real del negocio en todo momento.",
  },
  {
    icon: <Mail size={28} strokeWidth={1.4} />,
    title: "Reportes Automáticos",
    desc: "Envío diario de KPIs por correo o WhatsApp usando n8n y BigQuery, directo a dueños y gerentes, sin depender de alguien que arme el reporte a mano.",
  },
  {
    icon: <Workflow size={28} strokeWidth={1.4} />,
    title: "Automatización de Procesos Administrativos",
    desc: "Flujos con Apps Script y n8n para facturación, conciliaciones, altas de clientes y aprobaciones, eliminando tareas repetitivas y propensas a error.",
  },
  {
    icon: <ScanText size={28} strokeWidth={1.4} />,
    title: "Lectura Inteligente de Documentos",
    desc: "OCR e IA para extraer datos de facturas, identificaciones, comprobantes y estados de cuenta, validándolos de forma automática.",
  },
  {
    icon: <BookOpenCheck size={28} strokeWidth={1.4} />,
    title: "Base de Conocimiento Interna (RAG)",
    desc: "Un chat interno que responde preguntas sobre los manuales, políticas y procesos de la empresa, entrenado con tu propia documentación.",
  },
  {
    icon: <DatabaseZap size={28} strokeWidth={1.4} />,
    title: "Migración y Modernización de Datos",
    desc: "Migración de Excel o SQL Server a BigQuery, con pipelines ETL y procesos de calidad de datos para dejar la información lista para analizar.",
  },
  {
    icon: <Boxes size={28} strokeWidth={1.4} />,
    title: "Aplicaciones de Gestión",
    desc: "Sistemas ERP, control de ventas e inventarios y páginas web, a la medida del flujo de trabajo de tu negocio.",
  },
];

const GUARANTEES = [
  {
    icon: <ShieldCheck size={22} strokeWidth={1.6} />,
    title: "Siempre funcionando",
    desc: "Monitoreo y mantenimiento continuo para que tu negocio nunca se quede sin atender a un cliente por una falla técnica.",
  },
  {
    icon: <LifeBuoy size={22} strokeWidth={1.6} />,
    title: "Soporte cuando lo necesitas",
    desc: "Te resolvemos directo, sin tickets perdidos ni respuestas automáticas. Si algo falla, lo arreglamos rápido.",
  },
  {
    icon: <Gauge size={22} strokeWidth={1.6} />,
    title: "Resultados que se notan",
    desc: "Menos tiempo perdido, más clientes atendidos y menos errores humanos en tu operación diaria.",
  },
  {
    icon: <Smile size={22} strokeWidth={1.6} />,
    title: "Tú no te preocupas por la tecnología",
    desc: "Nosotros nos encargamos de toda la parte técnica; tú solo ves que tu negocio funciona mejor.",
  },
];

// ─── STAT COUNTER ─────────────────────────────────────────────────────────────
function useCountUp(target: number, dur = 2000, go = false) {
  const [n, sn] = useState(0);
  useEffect(() => {
    if (!go) return;
    let s: number | null = null;
    const f = (ts: number) => {
      if (!s) s = ts;
      const p = Math.min((ts - s) / dur, 1);
      sn(Math.floor(p * target));
      if (p < 1) requestAnimationFrame(f);
    };
    requestAnimationFrame(f);
  }, [target, dur, go]);
  return n;
}

function Stat({
  value,
  suffix,
  label,
  go,
}: {
  value: number;
  suffix: string;
  label: string;
  go: boolean;
}) {
  const n = useCountUp(value, 1800, go);
  return (
    <div style={{ textAlign: "center", padding: "1.5rem" }}>
      <div
        style={{
          fontFamily: "'Space Grotesk',sans-serif",
          fontWeight: 700,
          fontSize: "clamp(2.8rem,5vw,4.2rem)",
          color: "#fff",
          lineHeight: 1,
          backgroundImage: "linear-gradient(135deg,#fff 30%,#5ef5e0)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        {n}
        {suffix}
      </div>
      <div
        style={{
          fontSize: ".75rem",
          color: "rgba(255,255,255,.35)",
          marginTop: ".7rem",
          textTransform: "uppercase",
          letterSpacing: ".16em",
          fontFamily: "'Inter',sans-serif",
        }}
      >
        {label}
      </div>
    </div>
  );
}

// ─── Constellation Background ───────────────────────────────────────────────
function ConstellationCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = canvasRef.current;
    if (!el) return;
    const ctx = el.getContext("2d");
    if (!ctx) return;
    let raf: number;
    const mouse = { x: -9999, y: -9999 };
    const resize = () => {
      el.width = el.offsetWidth || el.parentElement?.offsetWidth || 800;
      el.height = el.offsetHeight || el.parentElement?.offsetHeight || 600;
    };
    resize();
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onTouch = (e: TouchEvent) => {
      const r = el.getBoundingClientRect();
      const t = e.touches[0];
      mouse.x = t.clientX - r.left;
      mouse.y = t.clientY - r.top;
    };
    const onLeave = () => { mouse.x = -9999; mouse.y = -9999; };
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    el.addEventListener("touchmove", onTouch, { passive: true });
    el.addEventListener("touchend", onLeave);
    const ro = new ResizeObserver(resize);
    ro.observe(el.parentElement!);
    window.addEventListener("resize", resize);
    const N = 80;
    const dots = Array.from({ length: N }, () => ({
      x: Math.random() * el.width,
      y: Math.random() * el.height,
      vx: (Math.random() - .5) * 1.0,
      vy: (Math.random() - .5) * 1.0,
    }));
    const LINK = 140, REPEL = 100;
    const draw = () => {
      ctx.clearRect(0, 0, el.width, el.height);
      for (const d of dots) {
        const dx = mouse.x - d.x, dy = mouse.y - d.y;
        const dist = Math.hypot(dx, dy);
        if (dist < REPEL && dist > 0) {
          const f = (1 - dist / REPEL) * .045;
          d.vx -= (dx / dist) * f;
          d.vy -= (dy / dist) * f;
        }
        d.vx *= .995; d.vy *= .995;
        // Keep minimum speed so dots never stall
        const spd = Math.hypot(d.vx, d.vy);
        if (spd < 0.25) { d.vx += (Math.random() - .5) * 0.15; d.vy += (Math.random() - .5) * 0.15; }
        d.x = (d.x + d.vx + el.width) % el.width;
        d.y = (d.y + d.vy + el.height) % el.height;
        ctx.beginPath();
        ctx.arc(d.x, d.y, 1.6, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(0,212,176,0.4)";
        ctx.fill();
      }
      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const dx = dots[i].x - dots[j].x, dy = dots[i].y - dots[j].y;
          const d = Math.hypot(dx, dy);
          if (d < LINK) {
            ctx.beginPath();
            ctx.moveTo(dots[i].x, dots[i].y);
            ctx.lineTo(dots[j].x, dots[j].y);
            ctx.strokeStyle = `rgba(0,212,176,${(1 - d / LINK) * 0.2})`;
            ctx.lineWidth = .8;
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
      el.removeEventListener("touchmove", onTouch);
      el.removeEventListener("touchend", onLeave);
      ro.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);
  return (
    <canvas
      ref={canvasRef}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "auto" }}
    />
  );
}

// ─── Typewriter Title ─────────────────────────────────────────────────────────
type TwPart = { text: string; highlight?: boolean };
function TypewriterTitle({ parts, style, className }: { parts: TwPart[]; style?: React.CSSProperties; className?: string }) {
  const totalText = parts.reduce((a, p) => a + p.text, "");
  const [chars, setChars] = useState(0);
  const ref = useRef<HTMLHeadingElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const startedRef = useRef(false);

  const startTyping = () => {
    if (startedRef.current) return;
    startedRef.current = true;
    setChars(0);
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Si ya es visible al montar, arranca directo
    const rect = el.closest("section")?.getBoundingClientRect();
    if (rect && rect.top < window.innerHeight && rect.bottom > 0) {
      startTyping();
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) startTyping(); },
      { threshold: 0 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (chars < totalText.length) {
      timerRef.current = setTimeout(() => setChars((c) => c + 1), 38);
      return () => { if (timerRef.current) clearTimeout(timerRef.current); };
    }
  }, [chars, totalText.length]);

  let remaining = chars;
  return (
    <h2 ref={ref} style={style} className={className}>
      {parts.map((part, i) => {
        const visible = part.text.slice(0, Math.max(0, remaining));
        remaining = Math.max(0, remaining - part.text.length);
        if (part.highlight) {
          return (
            <span key={i} style={{ backgroundImage: "linear-gradient(90deg,#00d4b0,#5ef5e0)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              {visible}
            </span>
          );
        }
        return <span key={i}>{visible}</span>;
      })}
      {chars < totalText.length && (
        <span style={{ display: "inline-block", width: 2, height: "0.8em", background: "#00d4b0", marginLeft: 3, verticalAlign: "middle", borderRadius: 1, animation: "pulse-b 1s ease-in-out infinite" }} />
      )}
    </h2>
  );
}


// ─── PÁGINA PRINCIPAL ─────────────────────────────────────────────────────────
export default function NOVUSPage() {
  const [mp, smp] = useState({ x: 0, y: 0 });
  const [sy, ssy] = useState(0);
  const [vh, svh] = useState(800);
  const [mnt, smnt] = useState(false);
  const [cv, scv] = useState("default");
  const [navOpen, setNavOpen] = useState(false);

  const [stV, ssV] = useState(false);
  const [abV, sabV] = useState(false);
  const [svV, ssvV] = useState(false);
  const [skV, sskV] = useState(false);
  const [ctV, sctV] = useState(false);

  // Typewriter
  const TW_PHRASES = ["¿Listo para un nuevo proyecto?", "Soluciones tecnológicas a la medida de tu negocio.", "Desarrollo serio, Rápido, limpio y profesional.."];
  const [twText, setTwText] = useState("");
  const [twIdx, setTwIdx] = useState(0);
  const [twDel, setTwDel] = useState(false);
  const twPause = useRef(false);
  useEffect(() => {
    const full = TW_PHRASES[twIdx];
    let timeout: ReturnType<typeof setTimeout>;
    if (twPause.current) {
      timeout = setTimeout(() => { twPause.current = false; setTwDel(true); }, 1800);
      return () => clearTimeout(timeout);
    }
    if (!twDel) {
      if (twText.length < full.length) {
        timeout = setTimeout(() => setTwText(full.slice(0, twText.length + 1)), 55);
      } else {
        twPause.current = true;
        timeout = setTimeout(() => { twPause.current = false; setTwDel(true); }, 1800);
      }
    } else {
      if (twText.length > 0) {
        timeout = setTimeout(() => setTwText(twText.slice(0, -1)), 30);
      } else {
        setTwDel(false);
        setTwIdx((i) => (i + 1) % TW_PHRASES.length);
      }
    }
    return () => clearTimeout(timeout);
  }, [twText, twDel, twIdx]);

  const stRef = useRef<HTMLElement>(null),
    abRef = useRef<HTMLElement>(null),
    svRef = useRef<HTMLElement>(null),
    skRef = useRef<HTMLElement>(null),
    ctRef = useRef<HTMLElement>(null);

  useEffect(() => {
    smnt(true);
    svh(window.innerHeight);
    const onM = (e: MouseEvent) => smp({ x: e.clientX, y: e.clientY });
    const onS = () => ssy(window.scrollY);
    const onOv = (e: MouseEvent) => {
      if ((e.target as Element).closest("a,button,.card")) scv("hover");
    };
    const onOu = () => scv("default");
    window.addEventListener("mousemove", onM);
    window.addEventListener("scroll", onS);
    document.addEventListener("mouseover", onOv);
    document.addEventListener("mouseout", onOu);
    return () => {
      window.removeEventListener("mousemove", onM);
      window.removeEventListener("scroll", onS);
    };
  }, []);

  useEffect(() => {
    const opt = { threshold: 0.12 };
    const mk = (s: (v: boolean) => void) =>
      new IntersectionObserver(([e]) => {
        if (e.isIntersecting) s(true);
      }, opt);
    const obs = [mk(ssV), mk(sabV), mk(ssvV), mk(sskV), mk(sctV)];
    [stRef, abRef, svRef, skRef, ctRef].forEach((r, i) => {
      if (r.current) obs[i].observe(r.current);
    });
    return () => obs.forEach((o) => o.disconnect());
  }, []);

  const px = mnt ? (mp.x / window.innerWidth - 0.5) * 12 : 0;
  const py = mnt ? (mp.y / window.innerHeight - 0.5) * 12 : 0;

  const justifiedText: React.CSSProperties = {
    textAlign: "justify",
    textAlignLast: "left",
    hyphens: "none",
  };

  return (
    <>
      {/* ── CSS Responsive inyectado ── */}
      <style dangerouslySetInnerHTML={{ __html: RESPONSIVE_CSS }} />

      {/* Cursores personalizados */}
      <div
        className="cur"
        style={{
          left: mp.x - 4,
          top: mp.y - 4,
          transform: cv === "hover" ? "scale(1.8)" : "scale(1)",
        }}
      />
      <div
        className="cur-r"
        style={{
          left: mp.x - 22,
          top: mp.y - 22,
          width: cv === "hover" ? "58px" : "44px",
          height: cv === "hover" ? "58px" : "44px",
        }}
      />

      {/* ── NAV MOBILE DRAWER ── */}
      {navOpen && (
        <>
          {/* Backdrop */}
          <div
            onClick={() => setNavOpen(false)}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 161,
              background: "rgba(4,7,15,.55)",
              backdropFilter: "blur(4px)",
            }}
          />
          {/* Drawer */}
          <div
            style={{
              position: "fixed",
              top: 0,
              right: 0,
              bottom: 0,
              width: "min(78vw, 300px)",
              zIndex: 162,
              background: "rgba(6,11,22,.98)",
              backdropFilter: "blur(24px)",
              borderLeft: "1px solid rgba(0,212,176,.12)",
              display: "flex",
              flexDirection: "column",
              padding: "6rem 2rem 2.5rem",
              gap: "0",
              animation: "slideInRight .28s cubic-bezier(.4,0,.2,1) both",
            }}
          >
            {/* Botón cerrar */}
            <button
              onClick={() => setNavOpen(false)}
              aria-label="Cerrar menú"
              style={{
                position: "absolute",
                top: "1.2rem",
                right: "1.2rem",
                background: "rgba(255,255,255,.06)",
                border: "1px solid rgba(255,255,255,.12)",
                borderRadius: "8px",
                width: 38,
                height: 38,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                color: "rgba(255,255,255,.7)",
                fontSize: "1.1rem",
                lineHeight: 1,
                transition: "background .2s",
              }}
            >
              ✕
            </button>
            <nav style={{ display: "flex", flexDirection: "column", gap: "0", flex: 1 }}>
              <a
                href="#"
                className="nav-link"
                style={{ fontSize: "1.25rem", letterSpacing: ".06em", padding: ".9rem 0", borderBottom: "1px solid rgba(255,255,255,.05)" }}
                onClick={() => setNavOpen(false)}
              >
                Inicio
              </a>
              {[
                ["Nosotros", "#nosotros"],
                ["Servicios", "#servicios"],
                ["Garantías", "#garantias"],
              ].map(([l, h]) => (
                <a
                  key={l}
                  href={h}
                  className="nav-link"
                  style={{ fontSize: "1.25rem", letterSpacing: ".06em", padding: ".9rem 0", borderBottom: "1px solid rgba(255,255,255,.05)" }}
                  onClick={() => setNavOpen(false)}
                >
                  {l}
                </a>
              ))}
            </nav>
            <a
              href="#contacto"
              className="btn-p"
              style={{ fontSize: "1rem", padding: ".85rem 2rem", textAlign: "center", marginTop: "2rem" }}
              onClick={() => setNavOpen(false)}
            >
              Contactar
            </a>
          </div>
        </>
      )}

      {/* ── NAV ── */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 160,
          padding: "1.4rem 0",
          background: sy > 60 ? "rgba(4,7,15,.97)" : "transparent",
          backdropFilter: sy > 60 ? "blur(20px)" : "none",
          borderBottom: sy > 60 ? "1px solid rgba(255,255,255,.05)" : "none",
          transition: "all .4s",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            padding: "0 1.5rem",
          }}
        >
          <a
            href="#"
            style={{
              display: "flex",
              alignItems: "center",
              gap: ".8rem",
              textDecoration: "none",
              opacity: sy > vh * 0.75 ? 1 : 0,
              pointerEvents: sy > vh * 0.75 ? "auto" : "none",
              transition: "opacity .4s ease",
            }}
          >
            <img
              src="/nobusLogo.png"
              alt="NOVUS"
              style={{
                width: 80,
                height: 80,
                objectFit: "contain",
                filter: "drop-shadow(0 0 8px rgba(0,212,176,.6))",
              }}
            />
            
          </a>
          <button
            className={`hamburger${navOpen ? " open" : ""}`}
            onClick={() => setNavOpen(!navOpen)}
            aria-label="Menú"
          >
            <span />
            <span />
            <span />
          </button>
          <div className="nav-menu">
            {[
              ["Nosotros", "#nosotros"],
              ["Servicios", "#servicios"],
              ["Garantías", "#garantias"],
            ].map(([l, h]) => (
              <a
                key={l}
                href={h}
                className="nav-link"
                onClick={() => setNavOpen(false)}
              >
                {l}
              </a>
            ))}
            <a
              href="#contacto"
              className="btn-p"
              style={{ padding: ".55rem 1.6rem", fontSize: ".88rem" }}
              onClick={() => setNavOpen(false)}
            >
              Contactar
            </a>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          padding: "0",
          position: "relative",
          zIndex: 2,
          overflow: "hidden",
        }}
      >
        <AntigravityCanvas />
        <div
          style={{
            position: "absolute",
            top: "25%",
            left: "3%",
            width: 500,
            height: 500,
            background:
              "radial-gradient(circle,rgba(0,212,176,.06),transparent 65%)",
            filter: "blur(80px)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "10%",
            right: "5%",
            width: 320,
            height: 320,
            background:
              "radial-gradient(circle,rgba(0,212,176,.04),transparent 65%)",
            filter: "blur(60px)",
            pointerEvents: "none",
          }}
        />
        <div
          className="wrap hero-wrap"
          style={{ paddingTop: "5rem", paddingBottom: "4rem", width: "100%" }}
        >
          <div
            className="hero-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "3fr 2fr",
              gap: "2rem",
              alignItems: "center",
              position: "relative",
              zIndex: 2,
            }}
          >
            <div>
              <div
                className="hero-pill a1"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: ".5rem",
                  background: "rgba(0,212,176,.07)",
                  border: "1px solid rgba(0,212,176,.18)",
                  borderRadius: "100px",
                  padding: ".35rem 1rem .35rem .5rem",
                  marginBottom: "1.8rem",
                }}
              >
                <span
                  style={{
                    background: "#00d4b0",
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    display: "inline-block",
                  }}
                />
              </div>
              <div className="a2" style={{ marginBottom: "1.8rem" }}>
                <p style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "clamp(.8rem,1.2vw,1rem)", fontWeight: 500, letterSpacing: ".18em", textTransform: "uppercase", color: "rgba(0,212,176,.7)", marginBottom: "1rem" }}>
                  Software · Infraestructura · Resultados
                </p>
                {/* Desktop: static full text */}
                <h1
                  className="hero-tw-desktop"
                  style={{
                    fontFamily: "'Space Grotesk',sans-serif",
                    fontWeight: 800,
                    fontSize: "clamp(1.8rem,3.2vw,3.8rem)",
                    lineHeight: 1.18,
                    letterSpacing: "-.03em",
                    color: "#f0f4ff",
                    whiteSpace: "nowrap",
                  }}
                >
                  <span style={{ display: "block" }}>¿Listo para un nuevo proyecto?</span>
                  <span style={{ display: "block", backgroundImage: "linear-gradient(90deg,#00d4b0,#5ef5e0)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Soluciones tecnológicas a <br />la medida de tu negocio.</span>
                  <span style={{ display: "block" }}>Desarrollo serio, rápido, <br />limpio y profesional.</span>
                </h1>
                {/* Mobile: estático igual que desktop */}
                <h1
                  className="hero-tw-mobile"
                  style={{
                    fontFamily: "'Space Grotesk',sans-serif",
                    fontWeight: 800,
                    fontSize: "clamp(1.45rem,6vw,2.2rem)",
                    lineHeight: 1.25,
                    letterSpacing: "-.02em",
                    color: "#f0f4ff",
                    marginBottom: ".5rem",
                  }}
                >
                  <span style={{ display: "block", marginBottom: ".15em" }}>¿Listo para un nuevo proyecto?</span>
                  <span style={{ display: "block", marginBottom: ".15em", backgroundImage: "linear-gradient(90deg,#00d4b0,#5ef5e0)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Soluciones tecnológicas a la medida de tu negocio.</span>
                  <span style={{ display: "block" }}>Desarrollo serio, rápido, limpio y profesional.</span>
                </h1>
              </div>

              <div
                className="hero-ctas a4"
                style={{ display: "flex", gap: "1rem", flexWrap: "nowrap" }}
              >
                <a href="#contacto" className="btn-p" style={{ flex: 1, textAlign: "center" }}>
                  Contactar
                </a>
                <a href="#servicios" className="btn-o" style={{ flex: 1, textAlign: "center" }}>
                  Ver Servicios
                </a>
              </div>
            </div>
            <div
              className="hero-logo"
              style={{
                display: "flex",
                justifyContent: "flex-end",
                alignItems: "center",
                alignSelf: "center",
                paddingRight: "clamp(1rem, 3vw, 5rem)",
              }}
            >
              <div style={{ position: "relative", display: "inline-block" }}>
                <div
                  style={{
                    position: "absolute",
                    inset: "-30%",
                    borderRadius: "50%",
                    background:
                      "radial-gradient(circle,rgba(0,212,176,.09),transparent 65%)",
                    animation: "breathe 5s ease-in-out infinite",
                    pointerEvents: "none",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: "-22%",
                    borderRadius: "50%",
                    border: "1.5px solid rgba(0,212,176,.55)",
                    boxShadow:
                      "0 0 18px rgba(0,212,176,.25), inset 0 0 18px rgba(0,212,176,.08)",
                    animation: "pulse-b 3.5s ease-in-out infinite",
                  }}
                />
                <img
                  src="/nobusLogo.png"
                  alt="NOVUS"
                  style={{
                    width: "clamp(150px,18vw,300px)",
                    height: "auto",
                    position: "relative",
                    zIndex: 2,
                    filter:
                      "drop-shadow(0 0 40px rgba(0,212,176,.45)) drop-shadow(0 0 80px rgba(0,212,176,.18))",
                    animation: "float 7s ease-in-out infinite",
                    transform: `translate(${px * 0.5}px,${py * 0.5}px)`,
                    transition: "transform .15s ease-out",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <div className="div" />
      <div
        style={{
          overflow: "hidden",
          padding: "1rem 0",
          background: "rgba(4,7,15,.5)",
          zIndex: 2,
          position: "relative",
        }}
      >
        <div className="mq">
          {[...Array(2)].map((_, i) => (
            <span
              key={i}
              style={{
                fontFamily: "'Inter',sans-serif",
                fontSize: ".76rem",
                letterSpacing: ".28em",
                color: "rgba(255,255,255,.2)",
                paddingRight: "3rem",
                textTransform: "uppercase",
                fontWeight: 500,
              }}
            >
              Next.js ◆ Node.js ◆ TypeScript ◆ PostgreSQL ◆ Docker ◆ Linux ◆
              DigitalOcean ◆ React ◆ REST APIs ◆ SQL Server ◆ Git ◆ Nginx ◆
            </span>
          ))}
        </div>
      </div>
      <div className="div" />

      {/* ── NOSOTROS ── */}
      <section
        ref={abRef as React.RefObject<HTMLElement>}
        id="nosotros"
        style={{
          padding: "clamp(4rem,9vw,8rem) 0",
          position: "relative",
          zIndex: 2,
        }}
      >
        {/* Canvas interactivo constelación */}
        <ConstellationCanvas />
        <div className="wrap" style={{ position: "relative", zIndex: 1 }}>
          {/* Encabezado */}
          <div
            style={{
              textAlign: "center",
              marginBottom: "clamp(2.5rem,5vw,4rem)",
              opacity: abV ? 1 : 0,
              transform: abV ? "none" : "translateY(28px)",
              transition: "all .8s ease",
            }}
          >
            <span
              className="stag"
              style={{
                justifyContent: "center",
                display: "flex",
                marginBottom: "1rem",
              }}
            >
              Nosotros
            </span>
            <TypewriterTitle
              parts={[{ text: "Automatización e IA para negocios que quieren " }, { text: "más clientes y menos trabajo manual.", highlight: true }]}
              style={{
                fontFamily: "'Space Grotesk',sans-serif",
                fontWeight: 700,
                fontSize: "clamp(1.6rem,3.5vw,2.8rem)",
                color: "#f0f4ff",
                letterSpacing: "-.02em",
                lineHeight: 1.18,
                maxWidth: 680,
                margin: "0 auto",
              }}
            />
          </div>

          {/* Grid principal */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1px 1fr",
              gap: "3.5rem",
              alignItems: "start",
              opacity: abV ? 1 : 0,
              transform: abV ? "none" : "translateY(24px)",
              transition: "all .9s ease .15s",
            }}
            className="about-grid"
          >
            {/* Columna izquierda — qué hacemos */}
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: ".75rem",
                  marginBottom: "1.5rem",
                }}
              >
                <div
                  style={{
                    width: 3,
                    height: 22,
                    borderRadius: 2,
                    background: "linear-gradient(180deg,#00d4b0,#5ef5e0)",
                    flexShrink: 0,
                  }}
                />
                <h3
                  style={{
                    fontFamily: "'Space Grotesk',sans-serif",
                    fontWeight: 700,
                    fontSize: "1.1rem",
                    color: "#f0f4ff",
                    margin: 0,
                  }}
                >
                  Qué hacemos
                </h3>
              </div>
              <p
                style={{
                  ...justifiedText,
                  fontSize: ".96rem",
                  lineHeight: 1.9,
                  color: "rgba(255,255,255,.6)",
                  fontWeight: 300,
                  marginBottom: "1.4rem",
                }}
              >
                Diseñamos e implementamos{" "}
                <span style={{ color: "#5ef5e0", fontWeight: 500 }}>
                  soluciones de automatización e inteligencia artificial
                </span>{" "}
                para negocios que necesitan atender más clientes, responder
                más rápido y perder menos tiempo en tareas repetitivas. Desde
                un asistente que agenda citas por WhatsApp hasta un dashboard
                con los números del día, cada solución se conecta directo con
                las herramientas que ya usas.
              </p>

              <p
                style={{
                  ...justifiedText,
                  fontSize: ".96rem",
                  lineHeight: 1.9,
                  color: "rgba(255,255,255,.6)",
                  fontWeight: 300,
                }}
              >
                Trabajamos con restaurantes, consultorios, farmacias, retail
                y negocios de servicio que buscan atraer más clientes y
                ofrecer una experiencia más rápida y profesional, sin
                depender de procesos manuales ni hojas de cálculo.
              </p>
            </div>

            {/* Divisor vertical */}
            <div
              style={{
                background:
                  "linear-gradient(180deg, transparent, rgba(0,212,176,.25) 30%, rgba(0,212,176,.25) 70%, transparent)",
                minHeight: 260,
                alignSelf: "stretch",
              }}
              className="about-divider"
            />

            {/* Columna derecha — enfoque + a quién ayudamos */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "2.4rem",
              }}
            >
              {/* Enfoque */}
              <div
                style={{
                  background: "rgba(0,212,176,.04)",
                  border: "1px solid rgba(0,212,176,.12)",
                  borderRadius: 14,
                  padding: "1.6rem 1.8rem",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: ".6rem",
                    marginBottom: "1rem",
                  }}
                >
                  <Lightbulb size={18} color="#00d4b0" strokeWidth={1.8} />
                  <h4
                    style={{
                      fontFamily: "'Space Grotesk',sans-serif",
                      fontWeight: 700,
                      fontSize: ".88rem",
                      color: "#00d4b0",
                      letterSpacing: ".12em",
                      textTransform: "uppercase",
                      margin: 0,
                    }}
                  >
                    Nuestro enfoque
                  </h4>
                </div>
                <p
                  style={{
                    ...justifiedText,
                    fontSize: ".91rem",
                    lineHeight: 1.85,
                    color: "rgba(255,255,255,.55)",
                    fontWeight: 300,
                    margin: 0,
                  }}
                >
                  Priorizamos soluciones que se implementan rápido y generan
                  resultados medibles: más reservaciones confirmadas, menos
                  tiempo de respuesta y reportes que llegan solos. La
                  tecnología debe trabajar para atraer y retener clientes, no
                  quedarse en una demo bonita.
                </p>
              </div>

              {/* A quién ayudamos */}
              <div
                style={{
                  background: "rgba(0,212,176,.04)",
                  border: "1px solid rgba(0,212,176,.12)",
                  borderRadius: 14,
                  padding: "1.6rem 1.8rem",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: ".6rem",
                    marginBottom: "1rem",
                  }}
                >
                  <Target size={18} color="#00d4b0" strokeWidth={1.8} />
                  <h4
                    style={{
                      fontFamily: "'Space Grotesk',sans-serif",
                      fontWeight: 700,
                      fontSize: ".88rem",
                      color: "#00d4b0",
                      letterSpacing: ".12em",
                      textTransform: "uppercase",
                      margin: 0,
                    }}
                  >
                    A quién ayudamos
                  </h4>
                </div>
                <p
                  style={{
                    ...justifiedText,
                    fontSize: ".91rem",
                    lineHeight: 1.85,
                    color: "rgba(255,255,255,.55)",
                    fontWeight: 300,
                    margin: 0,
                  }}
                >
                  Restaurantes, consultorios, barberías, spas, farmacias y
                  negocios de retail que atienden clientes todos los días y
                  necesitan un socio tecnológico que entienda su operación,
                  no solo que entregue código.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="div" />

      {/* ── SERVICIOS ── */}
      <section
        ref={svRef as React.RefObject<HTMLElement>}
        id="servicios"
        style={{
          padding: "clamp(3.5rem,8vw,7rem) 0",
          position: "relative",
          zIndex: 2,
          overflow: "hidden",
        }}
      >
        <NetworkBackground />
        <div className="wrap" style={{ position: "relative", zIndex: 2 }}>
          <div
            className="sv-header"
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "1.2rem",
              marginBottom: "3.5rem",
              maxWidth: 680,
              opacity: svV ? 1 : 0,
              transform: svV ? "none" : "translateY(24px)",
              transition: "all .7s ease",
            }}
          >
            <span
              className="stag"
              style={{ marginBottom: ".25rem", display: "flex" }}
            >
              Servicios
            </span>
            <TypewriterTitle
              parts={[{ text: "Soluciones a medida para cada cliente" }]}
              style={{
                fontFamily: "'Space Grotesk',sans-serif",
                fontWeight: 700,
                fontSize: "clamp(2rem,4vw,3.4rem)",
                color: "#f0f4ff",
                letterSpacing: "-.02em",
                lineHeight: 1.12,
                margin: 0,
              }}
            />
            <p
              style={{
                fontSize: ".95rem",
                lineHeight: 1.8,
                color: "rgba(255,255,255,.42)",
                fontWeight: 300,
                margin: 0,
              }}
            >
              Soluciones de automatización e inteligencia artificial
              pensadas para atraer más clientes, responder más rápido y
              quitarte trabajo manual de encima.
            </p>
          </div>
          <div
            className="sv-cards"
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "1.6rem",
              marginTop: "2.5rem",
            }}
          >
            {SERVICES.map((s, i) => (
              <div
                key={i}
                className="sv-card-item"
                style={{
                  width: "58%",
                  marginLeft: i % 2 === 0 ? "0" : "auto",
                  marginRight: i % 2 === 0 ? "auto" : "0",
                  opacity: svV ? 1 : 0,
                  transform: svV
                    ? "none"
                    : `translateX(${i % 2 === 0 ? "-40px" : "40px"})`,
                  transition: `all .7s cubic-bezier(.23,1,.32,1) ${0.1 + i * 0.13}s`,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: ".75rem",
                    background:
                      "linear-gradient(135deg,rgba(0,212,176,.18) 0%,rgba(0,212,176,.08) 100%)",
                    border: "1px solid rgba(0,212,176,.35)",
                    borderRadius: "10px 10px 0 0",
                    padding: ".75rem 1.2rem",
                  }}
                >
                  <div style={{ color: "#00d4b0" }}>{s.icon}</div>
                  <h3
                    style={{
                      fontFamily: "'Space Grotesk'",
                      fontWeight: 700,
                      fontSize: ".92rem",
                      textTransform: "uppercase",
                      letterSpacing: ".04em",
                      color: "#f0f4ff",
                      margin: 0,
                    }}
                  >
                    {s.title}
                  </h3>
                </div>
                <div
                  style={{
                    background: "rgba(255,255,255,.03)",
                    border: "1px solid rgba(0,212,176,.12)",
                    borderTop: "none",
                    borderRadius: "0 0 10px 10px",
                    padding: "1rem 1.2rem",
                  }}
                >
                  <p
                    style={{
                      fontSize: ".87rem",
                      lineHeight: 1.8,
                      color: "rgba(255,255,255,.5)",
                      fontWeight: 300,
                      margin: 0,
                      textAlign: "justify",
                    }}
                  >
                    {s.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="div" />

      {/* ── GARANTÍAS ── */}
      <section
        ref={skRef as React.RefObject<HTMLElement>}
        id="garantias"
        style={{
          padding: "clamp(3.5rem,8vw,7rem) 0",
          position: "relative",
          zIndex: 2,
          background: "rgba(255,255,255,.012)",
          overflow: "hidden",
        }}
      >
        <StackBackground />
        <div className="wrap" style={{ position: "relative", zIndex: 1 }}>
          <div
            className="stack-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "5rem",
              alignItems: "start",
            }}
          >
            <div
              style={{
                opacity: skV ? 1 : 0,
                transform: skV ? "none" : "translateX(-30px)",
                transition: "all .7s ease",
              }}
            >
              <span
                className="stag"
                style={{ marginBottom: "1rem", display: "flex" }}
              >
                Nuestro compromiso
              </span>
              <TypewriterTitle
                parts={[{ text: "Que tu app nunca falle y resuelva el problema" }]}
                style={{
                  fontFamily: "'Space Grotesk',sans-serif",
                  fontWeight: 700,
                  fontSize: "clamp(2rem,4.5vw,3.4rem)",
                  color: "#f0f4ff",
                  letterSpacing: "-.02em",
                  lineHeight: 1.12,
                  marginBottom: "1.5rem",
                }}
              />
              <p
                style={{
                  ...justifiedText,
                  fontSize: ".93rem",
                  lineHeight: 1.88,
                  color: "rgba(255,255,255,.38)",
                  fontWeight: 300,
                }}
              >
                A ti no te tiene que importar qué tecnología usamos por
                dentro. Lo único que importa es que tu negocio atienda
                clientes sin interrupciones y que el problema que nos
                trajiste quede resuelto de verdad.
              </p>
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "1.4rem",
              }}
            >
              {GUARANTEES.map((g, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "1rem",
                    background: "rgba(0,212,176,.04)",
                    border: "1px solid rgba(0,212,176,.12)",
                    borderRadius: 14,
                    padding: "1.3rem 1.5rem",
                    opacity: skV ? 1 : 0,
                    transform: skV ? "none" : "translateY(20px)",
                    transition: `all .7s ease ${0.1 + i * 0.15}s`,
                  }}
                >
                  <div
                    style={{
                      color: "#00d4b0",
                      display: "flex",
                      flexShrink: 0,
                      marginTop: ".1rem",
                    }}
                  >
                    {g.icon}
                  </div>
                  <div>
                    <h4
                      style={{
                        fontFamily: "'Space Grotesk',sans-serif",
                        fontWeight: 700,
                        fontSize: ".95rem",
                        color: "#f0f4ff",
                        margin: "0 0 .4rem",
                      }}
                    >
                      {g.title}
                    </h4>
                    <p
                      style={{
                        fontSize: ".86rem",
                        lineHeight: 1.7,
                        color: "rgba(255,255,255,.5)",
                        fontWeight: 300,
                        margin: 0,
                      }}
                    >
                      {g.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="div" />

      {/* ── CONTACTO ── */}
      <section
        ref={ctRef as React.RefObject<HTMLElement>}
        id="contacto"
        style={{
          padding: "clamp(4rem,9vw,8rem) 0",
          position: "relative",
          zIndex: 2,
          overflow: "hidden",
        }}
      >
        <AntigravityCanvas />
        <div className="wrap" style={{ position: "relative", zIndex: 1 }}>
          <div
            style={{
              textAlign: "center",
              maxWidth: 660,
              margin: "0 auto 5rem",
              opacity: ctV ? 1 : 0,
              transform: ctV ? "none" : "translateY(30px)",
              transition: "all .8s ease",
            }}
          >
            <span
              className="stag"
              style={{
                justifyContent: "center",
                marginBottom: "1.5rem",
                display: "flex",
              }}
            >
              ¿Quieres atraer más clientes?
            </span>
            <TypewriterTitle
              parts={[{ text: "Implementamos la automatización que tu negocio necesita para " }, { text: "vender más y atender mejor.", highlight: true }]}
              style={{
                fontFamily: "'Space Grotesk',sans-serif",
                fontWeight: 700,
                fontSize: "clamp(2rem,4.5vw,3.4rem)",
                color: "#f0f4ff",
                letterSpacing: "-.02em",
                lineHeight: 1.18,
                marginBottom: "1.2rem",
              }}
            />
            <p
              style={{
                fontSize: ".96rem",
                color: "rgba(255,255,255,.38)",
                lineHeight: 1.8,
                fontWeight: 300,
              }}
            >
              Diagnóstico directo, sin intermediarios ni procesos largos.
              Del primer mensaje a la solución funcionando.
            </p>
          </div>
          <div style={{ maxWidth: 620, margin: "0 auto" }}>
            <div
              className="contact-form"
              style={{
                background:
                  "linear-gradient(145deg, rgba(0,212,176,.06) 0%, rgba(255,255,255,.03) 50%, rgba(0,212,176,.04) 100%)",
                border: "1px solid rgba(0,212,176,.2)",
                borderRadius: "16px",
                padding: "2.4rem",
                backdropFilter: "blur(18px)",
                boxShadow:
                  "0 8px 48px rgba(0,0,0,.45), 0 0 0 1px rgba(0,212,176,.08), inset 0 1px 0 rgba(255,255,255,.07)",
                opacity: ctV ? 1 : 0,
                transform: ctV ? "none" : "translateX(30px)",
                transition: "all .8s cubic-bezier(.23,1,.32,1) .3s",
              }}
            >
              {/* Header */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: ".75rem",
                  marginBottom: "2rem",
                }}
              >
                <div
                  style={{
                    width: 3,
                    height: 22,
                    borderRadius: 2,
                    background: "linear-gradient(180deg,#00d4b0,#5ef5e0)",
                  }}
                />
                <h3
                  style={{
                    fontFamily: "'Space Grotesk',sans-serif",
                    fontWeight: 700,
                    fontSize: "1.08rem",
                    color: "#f0f4ff",
                    margin: 0,
                  }}
                >
                  Enviar mensaje
                </h3>
              </div>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "1.3rem",
                }}
              >
                {/* Nombre */}
                <div>
                  <label
                    style={{
                      display: "block",
                      fontSize: ".67rem",
                      letterSpacing: ".18em",
                      textTransform: "uppercase",
                      color: "rgba(0,212,176,.8)",
                      fontWeight: 600,
                      marginBottom: ".45rem",
                    }}
                  >
                    Nombre o empresa
                  </label>
                  <input className="inp" placeholder="Ej. ACME Corp" />
                </div>
                {/* Email */}
                <div>
                  <label
                    style={{
                      display: "block",
                      fontSize: ".67rem",
                      letterSpacing: ".18em",
                      textTransform: "uppercase",
                      color: "rgba(0,212,176,.8)",
                      fontWeight: 600,
                      marginBottom: ".45rem",
                    }}
                  >
                    Correo electrónico
                  </label>
                  <input
                    className="inp"
                    type="email"
                    placeholder="hola@empresa.com"
                  />
                </div>
                {/* Proyecto */}
                <div>
                  <label
                    style={{
                      display: "block",
                      fontSize: ".67rem",
                      letterSpacing: ".18em",
                      textTransform: "uppercase",
                      color: "rgba(0,212,176,.8)",
                      fontWeight: 600,
                      marginBottom: ".45rem",
                    }}
                  >
                    Servicio de interés
                  </label>
                  <input
                    className="inp"
                    placeholder="Agente 24/7, dashboards, ERP..."
                  />
                </div>
                {/* Mensaje */}
                <div>
                  <label
                    style={{
                      display: "block",
                      fontSize: ".67rem",
                      letterSpacing: ".18em",
                      textTransform: "uppercase",
                      color: "rgba(0,212,176,.8)",
                      fontWeight: 600,
                      marginBottom: ".45rem",
                    }}
                  >
                    Mensaje
                  </label>
                  <textarea
                    className="inp"
                    rows={4}
                    placeholder="Cuéntanos qué necesita tu negocio..."
                    style={{ resize: "vertical", lineHeight: 1.7 }}
                  />
                </div>
                <button
                  className="btn-p"
                  style={{
                    alignSelf: "stretch",
                    marginTop: ".3rem",
                    padding: ".9rem 1.4rem",
                    fontSize: ".9rem",
                    letterSpacing: ".06em",
                    borderRadius: "8px",
                    fontWeight: 700,
                  }}
                >
                  Enviar mensaje →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <div className="div" />
      <footer
        style={{
          padding: "2rem 0",
          background: "rgba(4,7,15,.85)",
          position: "relative",
          zIndex: 2,
        }}
      >
        <div className="wrap">
          <div
            className="footer-inner"
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "1rem",
            }}
          >
            <div
              style={{ display: "flex", alignItems: "center", gap: ".6rem" }}
            >
              <img
                src="/nobusLogo.png"
                alt="NOVUS"
                style={{
                  width: 22,
                  height: 22,
                  objectFit: "contain",
                  opacity: 0.5,
                }}
              />
       
            </div>
            <div
              style={{
                fontSize: ".68rem",
                color: "rgba(255,255,255,.18)",
                letterSpacing: ".12em",
              }}
            >
              © 2025 NOVUS · Culiacán, Sinaloa — México
            </div>
            <div style={{ display: "flex", gap: "1.8rem" }}>
              {["LinkedIn", "GitHub", "Facebook"].map((s) => (
                <a
                  key={s}
                  href="#"
                  style={{
                    fontSize: ".7rem",
                    color: "rgba(255,255,255,.25)",
                    textDecoration: "none",
                    letterSpacing: ".1em",
                    textTransform: "uppercase",
                    transition: "color .3s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "#5ef5e0")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "rgba(255,255,255,.25)")
                  }
                >
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
