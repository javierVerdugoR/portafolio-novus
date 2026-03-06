"use client";
import { useState, useEffect, useRef } from "react";
import { Lightbulb, Target } from "lucide-react";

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

  /* ── Stack chips ── */
  @media (max-width: 400px) {
    .stack-chips { gap: .4rem !important; }
    .stack-chip  { padding: .38rem .6rem .38rem .5rem !important; }
  }
`;

// ─── Motor de partículas antigravity ─────────────────────────────────────────
function AntigravityCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current as HTMLCanvasElement;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;

    const PALETTE = [
      "rgba(0,212,176,0.35)","rgba(0,212,176,0.25)","rgba(0,196,160,0.30)","rgba(94,245,224,0.28)",
      "rgba(0,229,204,0.22)","rgba(0,191,173,0.28)","rgba(52,211,153,0.25)","rgba(127,255,212,0.20)",
      "rgba(0,212,176,0.18)","rgba(77,255,212,0.22)","rgba(0,201,184,0.30)","rgba(160,255,240,0.18)",
    ];

    const mouse = { x: -9999, y: -9999 };
    let particles: any[] = [];
    let animId = 0, t = 0;

    function build() {
      particles = [];
      const area = canvas.width * canvas.height;
      const N = Math.min(Math.floor(area / 1000), 1200);
      for (let i = 0; i < N; i++) {
        const hx = Math.random() * canvas.width;
        const hy = Math.random() * canvas.height;
        const col = PALETTE[Math.floor(Math.random() * PALETTE.length)];
        const size = Math.random();
        particles.push({
          hx, hy,
          x: hx, y: hy,
          vx: 0, vy: 0,
          w: 1.5 + size * 5,
          h: 0.6 + size * 1.2,
          rot: Math.random() * Math.PI * 2,
          color: col,
          alpha: 0.2 + size * 0.6,
          // Visible idle drift — each particle wanders noticeably
          bf:  0.18 + Math.random() * 0.28,
          bph: Math.random() * Math.PI * 2,
          tf:  0.14 + Math.random() * 0.22,
          tph: Math.random() * Math.PI * 2,
          ba: 12 + Math.random() * 18,   // was 4-12, now 12-30
          ta:  9 + Math.random() * 14,   // was 3-9,  now 9-23
          spring: 0.014 + Math.random() * 0.010,
          damp:   0.84  + Math.random() * 0.08,
        });
      }
    }

    const resize = () => {
      const p = canvas.parentElement;
      canvas.width  = p ? p.clientWidth  : window.innerWidth;
      canvas.height = p ? p.clientHeight : window.innerHeight;
      build();
    };
    resize();
    window.addEventListener("resize", resize);

    // Track raw mouse — no target chasing, particles react directly
    const onMove = (e: MouseEvent) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    const onLeave = () => { mouse.x = -9999; mouse.y = -9999; };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseleave", onLeave);

    // Click burst
    window.addEventListener("click", (e) => {
      for (let i = 0; i < 20; i++) {
        const a = Math.random() * Math.PI * 2, s = Math.random() * 9 + 4;
        const col = PALETTE[Math.floor(Math.random() * PALETTE.length)];
        particles.push({
          hx: e.clientX, hy: e.clientY,
          x: e.clientX, y: e.clientY,
          vx: Math.cos(a) * s, vy: Math.sin(a) * s,
          w: Math.random() * 4 + 2, h: Math.random() * 1.2 + 0.5,
          rot: Math.random() * Math.PI, color: col,
          alpha: 0.9, alphaDecay: 0.016 + Math.random() * 0.012,
          spring: 0, damp: 0.87, burst: true,
          bf:0, bph:0, tf:0, tph:0, ba:0, ta:0,
        });
      }
    });

    const REPEL_R = 180;     // cursor influence radius
    const REPEL_F = 6.5;     // repulsion strength

    const draw = () => {
      t += 0.012;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];

        // ── Burst particles ──
        if (p.burst) {
          p.alpha -= p.alphaDecay;
          if (p.alpha <= 0) { particles.splice(i, 1); continue; }
          p.vx *= p.damp; p.vy *= p.damp; p.vy += 0.03;
          p.x += p.vx; p.y += p.vy;
          drawDash(ctx, p, p.alpha);
          continue;
        }

        // ── Idle breathing: each particle floats gently around home ──
        const idleX = Math.sin(t * p.bf  + p.bph) * p.ba;
        const idleY = Math.cos(t * p.tf  + p.tph) * p.ta;
        const restX = p.hx + idleX;
        const restY = p.hy + idleY;

        // ── Cursor repulsion ──
        const dx = p.x - mouse.x, dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
        let ax = 0, ay = 0;
        if (dist < REPEL_R) {
          // Smooth falloff — stronger the closer
          const force = REPEL_F * Math.pow(1 - dist / REPEL_R, 2);
          ax += (dx / dist) * force;
          ay += (dy / dist) * force;
        }

        // ── Spring back to idle rest position ──
        ax += (restX - p.x) * p.spring;
        ay += (restY - p.y) * p.spring;

        p.vx = (p.vx + ax) * p.damp;
        p.vy = (p.vy + ay) * p.damp;

        const spd = Math.sqrt(p.vx*p.vx + p.vy*p.vy);
        if (spd > 14) { p.vx *= 14/spd; p.vy *= 14/spd; }
        p.x += p.vx; p.y += p.vy;
        if (spd > 0.15) p.rot += (Math.atan2(p.vy, p.vx) - p.rot) * 0.12;

        drawDash(ctx, p, p.alpha);
      }
      animId = requestAnimationFrame(draw);
    };
    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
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
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8" />
        <path d="M12 17v4" />
      </svg>
    ),
    title: "Desarrollo de Plataformas Web",
    desc: "Construcción de sistemas Full Stack con React y Next.js en frontend, Node.js en backend y PostgreSQL como base de datos. Arquitecturas SSR y CSR optimizadas para escalabilidad, alto tráfico y gestión documental crítica.",
  },
  {
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
      </svg>
    ),
    title: "Arquitectura Cloud & DevOps",
    desc: "Despliegue y administración de infraestructura en DigitalOcean: Droplets, servidores dedicados de bases de datos y almacenamiento Spaces. Contenerización con Docker, gestión de servidores Ubuntu Server y configuración de Nginx.",
  },
  {
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: "Gestión Web, DNS & Seguridad",
    desc: "Diseño y despliegue de sitios corporativos con administración integral: compra de dominios, configuración de registros DNS, certificados SSL y vinculación con servidores. Infraestructura web sólida y segura desde el primer día.",
  },
  {
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m16 18 6-6-6-6" />
        <path d="M8 6l-6 6 6 6" />
        <path d="m14.5 4-5 16" />
      </svg>
    ),
    title: "Maquetado mediante Vibe Coding con IA",
    desc: "Una de las razones por las que los proyectos se encarecen es porque los cambios llegan tarde. Por eso antes de desarrollar, maqueto tu sistema con apoyo de IA así puedes ver cómo va a funcionar, pedir ajustes y tomar decisiones con información real, no con suposiciones. El desarrollo arranca cuando ambos estamos seguros de lo que se va a construir.",
  },
  {
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m16 18 6-6-6-6" />
        <path d="M8 6l-6 6 6 6" />
        <path d="m14.5 4-5 16" />
      </svg>
    ),
    title: "creacion de sistema de manejo de inventarios",
    desc: "Desarrollo sistemas de gestión de inventarios adaptados al flujo de tu negocio. Entradas, salidas, stock mínimo, historial todo en un solo lugar, accesible y fácil de usar.",
  },
];

const PORTFOLIO = [
  {
    tag: "Plataforma de Gestión Documental",
    title: "ARGUS",
    desc: "Sistema digital para la supervisión y control operativo de obras de construcción. Permite el seguimiento en tiempo real, gestión de aprobaciones y trazabilidad documental completa. Desarrollado con React, Next.js, Node.js y PostgreSQL; desplegado en infraestructura cloud de DigitalOcean con Docker.",
    stack: ["Next.js", "Node.js", "PostgreSQL", "Docker", "DigitalOcean"],
    icon: (
      <svg
        width="44"
        height="44"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 22v-4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4" />
        <path d="M18 10V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v4" />
        <path d="M14 14h1" />
        <path d="M9 14h1" />
      </svg>
    ),
  },
  {
    tag: "Software de Inclusión Social",
    title: "GESTURA",
    desc: "Intérprete de lenguaje de señas en tiempo real desarrollado como proyecto de inclusión para personas con discapacidad auditiva y del habla en Culiacán. Utiliza visión computacional y modelos de aprendizaje automático para traducir señas a texto de forma instantánea.",
    stack: ["Python", "TensorFlow", "React", "WebSockets", "Redes Neuronales"],
    icon: (
      <svg
        width="44"
        height="44"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M18 11V6a2 2 0 0 0-4 0v0" />
        <path d="M14 10V4a2 2 0 0 0-4 0v2" />
        <path d="M10 10.5V6a2 2 0 0 0-4 0v8" />
        <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34" />
        <path d="m7 14-.67.75C4.91 16.26 4 17.5 4 19" />
      </svg>
    ),
  },
  {
    tag: "Infraestructura Cloud en Producción",
    title: "Infraestructura en la Nube",
    desc: "Despliegue completo de la plataforma ARGUS en la nube: Droplet de aplicación, servidor dedicado de base de datos PostgreSQL y almacenamiento de objetos Spaces en DigitalOcean. Contenerización con Docker, proxy inverso con Nginx y configuración de seguridad SSL para entornos de producción.",
    stack: ["DigitalOcean", "Ubuntu Server", "Docker", "Nginx", "SSL"],
    icon: (
      <svg
        width="44"
        height="44"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
      </svg>
    ),
  },
  {
    tag: "Desarrollo de páginas web corporativas",
    title: "Web Corporativa",
    desc: "Páginas web corporativas para empresas del sector construcción, con diseño personalizado, optimización SEO y despliegue en servidor. Configuración de dominios, certificados SSL y mantenimiento continuo para garantizar presencia online sólida y segura.",
    stack: ["DigitalOcean", "Ubuntu Server", "Docker", "Nginx", "SSL"],
    icon: (
      <svg
        width="44"
        height="44"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
      </svg>
    ),
  },
];

const STACK_GROUPS = [
  {
    label: "Frontend / Backend",
    items: [
      {
        name: "JavaScript",
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.69 1.02-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z" />
          </svg>
        ),
      },
      {
        name: "TypeScript",
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" />
          </svg>
        ),
      },
      {
        name: "React",
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38a2.167 2.167 0 0 0-1.092-.278zm-.005 1.09c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44a23.476 23.476 0 0 0-3.107-.534A23.892 23.892 0 0 0 12.769 4.7c1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442a22.73 22.73 0 0 0-3.113.538 15.02 15.02 0 0 1-.254-1.42c-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87a25.64 25.64 0 0 1-4.412.005 26.139 26.139 0 0 1-1.183-1.86c-.372-.64-.71-1.29-1.018-1.946a25.17 25.17 0 0 1 1.013-1.954c.38-.66.773-1.286 1.18-1.868A25.245 25.245 0 0 1 12 8.1zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.31-.284 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933a25.952 25.952 0 0 0-1.345-2.32zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493a23.966 23.966 0 0 0-1.1-2.98c.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98a23.142 23.142 0 0 0-1.086 2.964c-.484-.15-.944-.318-1.37-.498-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.31.29-2.016.39a25.819 25.819 0 0 0 1.341-2.338zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143a22.005 22.005 0 0 1-2.006-.386c.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295a1.185 1.185 0 0 1-.553-.132c-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z" />
          </svg>
        ),
      },
      {
        name: "Next.js",
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M11.5725 0c-.1763 0-.3098.0013-.3584.0067-.0516.0053-.2159.021-.3636.0328-3.4088.3073-6.6017 2.1463-8.624 4.9728C1.1004 6.584.3802 8.3666.1082 10.255c-.0962.659-.108.8537-.108 1.7474.0001.9938.0117 1.188.1082 1.8478.6703 4.383 3.77 8.0158 8.0347 9.3524.7667.2473 1.5734.415 2.4915.5179.3362.0367 1.7925.0367 2.0724 0 1.4508-.161 2.6706-.5179 3.8874-1.1015.1862-.0948.2222-.1209.1968-.1976-.0168-.0108-1.3945-1.8519-3.0582-4.0924l-3.0268-4.0741-.0059 4.0327c-.0053 3.9183-.0074 4.0382-.0453 4.1208a.4745.4745 0 0 1-.2363.2477c-.0863.043-.1624.0514-.5708.0514H7.096l-.1087-.0678c-.0705-.0441-.1244-.1021-.1576-.1677l-.0495-.1002.0054-5.3446.0088-5.3511.0815-.1026a.6016.6016 0 0 1 .1557-.1404c.0862-.0464.1193-.051.5472-.051h.4551l.1223.0765c.0791.0489.1427.1148.1768.1814l.0508.1008V13.85l2.8446-4.2582c1.5651-2.3422 2.8643-4.2793 2.8873-4.3046.0463-.0504.1259-.1.1965-.1246.0587-.0201.1662-.0238.6861-.0238h.621l.1272.0785c.0774.0479.1422.1139.1767.1851l.0507.1008-.0059 7.2842c-.0059 7.0851-.0074 7.2917-.0453 7.375a.4745.4745 0 0 1-.2363.2477c-.0863.043-.1624.0514-.5708.0514h-.4588l-.1063-.0651a.5756.5756 0 0 1-.1579-.1682l-.0494-.101-.0059-4.0327-.0059-4.0268-2.8372 4.2494c-1.5599 2.3369-2.854 4.2779-2.876 4.3047-.0466.0518-.1259.1014-.1965.126-.0584.0199-.1659.0237-.6862.0237-.5205 0-.6279-.0038-.6863-.0237Z" />
          </svg>
        ),
      },
      {
        name: "Node.js",
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M11.998,24c-0.321,0-0.641-0.084-0.922-0.247l-2.936-1.737c-0.438-0.245-0.224-0.332-0.080-0.383c0.585-0.203,0.703-0.250,1.328-0.604c0.065-0.037,0.151-0.023,0.218,0.017l2.256,1.339c0.082,0.045,0.197,0.045,0.272,0l8.795-5.076c0.082-0.047,0.134-0.141,0.134-0.238V6.921c0-0.099-0.053-0.192-0.137-0.242l-8.791-5.072c-0.081-0.047-0.189-0.047-0.271,0L3.075,6.68C2.99,6.729,2.936,6.825,2.936,6.921v10.15c0,0.097,0.054,0.189,0.139,0.235l2.409,1.392c1.307,0.654,2.108-0.116,2.108-0.890V7.787c0-0.142,0.114-0.253,0.256-0.253h1.115c0.139,0,0.255,0.112,0.255,0.253v10.021c0,1.745-0.95,2.745-2.604,2.745c-0.508,0-0.909,0-2.026-0.551L1.27,18.675c-0.57-0.329-0.922-0.945-0.922-1.604V6.921c0-0.659,0.353-1.275,0.922-1.603l8.795-5.082c0.557-0.315,1.296-0.315,1.848,0l8.794,5.082c0.570,0.329,0.924,0.944,0.924,1.603v10.15c0,0.659-0.354,1.275-0.924,1.604l-8.794,5.078C12.643,23.916,12.324,24,11.998,24z" />
          </svg>
        ),
      },
    ],
  },
  {
    label: "Manejo de Datos & APIs",
    items: [
      {
        name: "PostgreSQL",
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.128 0a10.134 10.134 0 0 0-2.755.403l-.063.02A10.922 10.922 0 0 0 12.6.258C11.422.258 10.31.524 9.396 1 8.272.72 7.154.663 6.33.85 4.15 1.29 2.4 3.099 2.4 5.741c0 1.6.396 2.738.87 3.535a5.836 5.836 0 0 0 .037 2.935c.416 1.83 1.61 3.44 3.35 4.005.57 1.815 1.89 3.027 3.74 3.365.42.077.87.117 1.34.117 1.02 0 1.99-.19 2.84-.56.58.28 1.18.41 1.79.41 1.27 0 2.93-.67 3.98-2.95 1.13-2.43.96-5.11-.42-6.67a4.51 4.51 0 0 0-.29-2.43c-.42-1.09-1.28-1.95-2.35-2.28z" />
          </svg>
        ),
      },
      {
        name: "SQL Server",
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 3.79 2 6v12c0 2.21 4.48 4 10 4s10-1.79 10-4V6c0-2.21-4.48-4-10-4zm0 2c4.42 0 8 1.34 8 3s-3.58 3-8 3-8-1.34-8-3 3.58-3 8-3zM4 9.27C5.48 10.34 8.53 11 12 11s6.52-.66 8-1.73V11c0 1.66-3.58 3-8 3s-8-1.34-8-3zm0 4.87C5.48 15.21 8.53 16 12 16s6.52-.79 8-1.86V15c0 1.66-3.58 3-8 3s-8-1.34-8-3z" />
          </svg>
        ),
      },
      {
        name: "REST APIs",
        icon: (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
          </svg>
        ),
      },
      {
        name: "Python",
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05 1.07.13z" />
          </svg>
        ),
      },
    ],
  },
  {
    label: "Infraestructura",
    items: [
      {
        name: "Linux",
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12.504 0c-.155 0-.315.008-.48.021-4.226.333-3.105 4.807-3.17 6.298-.076 1.092-.3 1.953-1.05 3.02-.885 1.119-2.458 2.19-2.981 3.58-.352.955-.133 2.006.633 2.887l.03.062c1.007 1.646 3.107 2.614 5.63 2.618 2.518-.004 4.648-.972 5.638-2.618l.021-.056c.765-.899.992-1.947.623-2.895-.513-1.395-2.085-2.389-2.98-3.586-.752-1.064-.966-1.924-1.038-3.008-.075-1.562 1.08-5.851-3.296-6.306A2.72 2.72 0 0 0 12.504 0z" />
          </svg>
        ),
      },
      {
        name: "Docker",
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M13.983 11.078h2.119a.186.186 0 0 0 .186-.185V9.006a.186.186 0 0 0-.186-.186h-2.119a.185.185 0 0 0-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 0 0 .186-.186V3.574a.186.186 0 0 0-.186-.185h-2.118a.185.185 0 0 0-.185.185v1.888c0 .102.082.185.185.185m0 2.716h2.118a.187.187 0 0 0 .186-.186V6.29a.186.186 0 0 0-.186-.185h-2.118a.185.185 0 0 0-.185.185v1.887c0 .102.082.185.185.186m-2.93 0h2.12a.186.186 0 0 0 .184-.186V6.29a.185.185 0 0 0-.185-.185H8.1a.185.185 0 0 0-.185.185v1.887c0 .102.083.185.185.186m-2.964 0h2.119a.186.186 0 0 0 .185-.186V6.29a.185.185 0 0 0-.185-.185H5.136a.186.186 0 0 0-.186.185v1.887c0 .102.084.185.186.186m5.893 2.715h2.118a.186.186 0 0 0 .186-.185V9.006a.186.186 0 0 0-.186-.186h-2.118a.185.185 0 0 0-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 0 0 .184-.185V9.006a.185.185 0 0 0-.184-.186h-2.12a.185.185 0 0 0-.185.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 0 0 .185-.185V9.006a.185.185 0 0 0-.185-.186h-2.12a.186.186 0 0 0-.185.186v1.887c0 .102.083.185.185.185m-2.92 0h2.12a.186.186 0 0 0 .184-.185V9.006a.185.185 0 0 0-.184-.186h-2.12a.185.185 0 0 0-.185.185v1.888c0 .102.082.185.185.185M23.763 9.89c-.065-.051-.672-.51-1.954-.51-.338.001-.676.03-1.01.087-.248-1.7-1.653-2.53-1.716-2.566l-.344-.199-.226.327c-.284.438-.49.922-.612 1.43-.23.97-.09 1.882.403 2.661-.595.332-1.55.413-1.744.42H.751a.751.751 0 0 0-.75.748 11.376 11.376 0 0 0 .692 4.062c.545 1.428 1.355 2.48 2.41 3.124 1.18.723 3.1 1.137 5.275 1.137.983.003 1.963-.086 2.93-.266a12.248 12.248 0 0 0 3.823-1.389c.98-.567 1.86-1.288 2.61-2.136 1.252-1.418 1.998-2.997 2.553-4.4h.221c1.372 0 2.215-.549 2.68-1.009.309-.293.55-.65.707-1.046l.098-.288Z" />
          </svg>
        ),
      },
      {
        name: "DigitalOcean",
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12.04 0C5.408-.02.005 5.37.005 11.992h4.638c0-4.923 4.882-8.731 10.064-6.855 2.079.763 3.738 2.422 4.501 4.501 1.876 5.182-1.932 10.064-6.855 10.064v4.617c6.623 0 12.013-5.403 11.992-12.025C24.324 5.368 18.976-.005 12.04 0z" />
            <path d="M12.045 20.291v-4.619h-4.62v4.619H3.15v-4.619H.003v-4.619H12.04v9.238z" />
          </svg>
        ),
      },
      {
        name: "Nginx",
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0L1.605 6v12L12 24l10.395-6V6L12 0zm0 2.19l8.192 4.73V17.08L12 21.81 3.808 17.08V6.92L12 2.19zM8.08 16.644v-4.518L6.622 9.956l-1.502 2.17v4.518l1.502-2.17 1.458 2.17zm7.84 0v-4.518L14.42 9.956l-1.5 2.17v4.518l1.5-2.17 1.5 2.17zm-3.92 0v-4.518L10.5 9.956 9 12.126v4.518l1.5-2.17 1.5 2.17z" />
          </svg>
        ),
      },
      {
        name: "Git",
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l2.76 2.76c.645-.215 1.379-.07 1.889.441.516.515.658 1.258.438 1.9l2.658 2.66c.645-.223 1.387-.078 1.9.435.721.72.721 1.884 0 2.604-.719.719-1.881.719-2.6 0-.539-.541-.674-1.337-.404-1.996L12.86 8.955v6.525c.176.086.342.203.488.348.713.721.713 1.883 0 2.6-.719.721-1.889.721-2.609 0-.719-.719-.719-1.879 0-2.598.182-.18.387-.316.605-.406V8.835c-.217-.091-.424-.222-.6-.401-.545-.545-.676-1.342-.396-2.009L7.636 3.7.45 10.881c-.6.605-.6 1.584 0 2.189l10.48 10.477c.604.604 1.582.604 2.186 0l10.43-10.43c.605-.603.605-1.582 0-2.187" />
          </svg>
        ),
      },
    ],
  },
  {
    label: "Microsoft Office",
    items: [
      {
        name: "Excel",
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path
              d="M21.17 1.5H8.82C7.77 1.5 6.92 2.35 6.92 3.4V6H2.83C2.1 6 1.5 6.6 1.5 7.33v9.34C1.5 17.4 2.1 18 2.83 18h4.09v2.6c0 1.05.85 1.9 1.9 1.9h12.35c1.05 0 1.9-.85 1.9-1.9V3.4c0-1.05-.85-1.9-1.9-1.9zm-9.9 12.84-1.58-2.6-1.58 2.6H6.92l2.42-4-2.42-4h1.2l1.57 2.59 1.58-2.59h1.2l-2.42 4 2.42 4zm8.4 4.26H9.32V18h7.85c.73 0 1.33-.6 1.33-1.33V7.33c0-.73-.6-1.33-1.33-1.33H9.32V3.9h10.35v14.7z"
            />
          </svg>
        ),
      },
      {
        name: "Word",
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path
              d="M21.17 1.5H8.82C7.77 1.5 6.92 2.35 6.92 3.4V6H2.83C2.1 6 1.5 6.6 1.5 7.33v9.34C1.5 17.4 2.1 18 2.83 18h4.09v2.6c0 1.05.85 1.9 1.9 1.9h12.35c1.05 0 1.9-.85 1.9-1.9V3.4c0-1.05-.85-1.9-1.9-1.9zM10.2 14.34 8.9 10.5l-1.3 3.84H6.4L4.63 9h1.14l1.24 4.2L8.33 9h1.16l1.32 4.2L11.99 9h1.04l-1.77 5.34zm9.47 4.26H9.32V18h7.85c.73 0 1.33-.6 1.33-1.33V7.33c0-.73-.6-1.33-1.33-1.33H9.32V3.9h10.35v14.7z"
            />
          </svg>
        ),
      },
      {
        name: "PowerPoint",
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path
              d="M21.17 1.5H8.82C7.77 1.5 6.92 2.35 6.92 3.4V6H2.83C2.1 6 1.5 6.6 1.5 7.33v9.34C1.5 17.4 2.1 18 2.83 18h4.09v2.6c0 1.05.85 1.9 1.9 1.9h12.35c1.05 0 1.9-.85 1.9-1.9V3.4c0-1.05-.85-1.9-1.9-1.9zm-9.2 7.08c.48 0 .87.1 1.18.3.31.2.55.48.71.84.16.36.24.77.24 1.23 0 .5-.1.94-.3 1.31-.2.37-.48.65-.84.85-.36.2-.77.3-1.22.3H9.85V9.03h2.12zm7.7 9.62H9.32V18h7.85c.73 0 1.33-.6 1.33-1.33V7.33c0-.73-.6-1.33-1.33-1.33H9.32V3.9h10.35v14.7zM9.85 10.3v2.3h1.95c.3 0 .54-.09.72-.27.18-.18.27-.44.27-.78 0-.33-.09-.59-.27-.77-.18-.18-.42-.27-.72-.27H9.85z"
            />
          </svg>
        ),
      },
      {
        name: "Power BI",
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path
              d="M7.5 21H3V9h4.5v12zm6.75-18h-4.5v18h4.5V3zM21 11h-4.5v10H21V11z"
            />
          </svg>
        ),
      },
      {
        name: "Macros VBA",
        icon: (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="16 18 22 12 16 6" />
            <polyline points="8 6 2 12 8 18" />
            <line x1="19" y1="12" x2="5" y2="12" />
          </svg>
        ),
      },
    ],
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

// ─── CUBO PORTAFOLIO SCROLL ───────────────────────────────────────────────────
function CubePortfolio() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const cubeRightRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(0);

  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth <= 900 : false,
  );
  const [cubeH, setCubeH] = useState(0);
  const [cubeW, setCubeW] = useState(0);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 900);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    const el = cubeRightRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      setCubeH(el.clientHeight);
      setCubeW(el.clientWidth);
    });
    ro.observe(el);
    setCubeH(el.clientHeight);
    setCubeW(el.clientWidth);
    return () => ro.disconnect();
  }, []);

  const [faceFront, setFaceFront] = useState(0);
  const [faceAlt, setFaceAlt] = useState(1);
  const [sceneAngle, setSceneAngle] = useState(0);
  const [withTransition, setWithTransition] = useState(true);
  const [cubeDir, setCubeDir] = useState<1 | -1>(1);
  const animatingRef = useRef(false);
  const [active, setActive] = useState(0);

  const rotateCube = (nextIdx: number) => {
    if (animatingRef.current) return;
    if (nextIdx === activeRef.current) return;
    animatingRef.current = true;
    const d: 1 | -1 = nextIdx > activeRef.current ? 1 : -1;
    setCubeDir(d);
    setFaceAlt(nextIdx);
    setWithTransition(true);
    setSceneAngle(d === 1 ? -90 : 90);
    setTimeout(() => {
      setWithTransition(false);
      setFaceFront(nextIdx);
      setFaceAlt((nextIdx + d + PORTFOLIO.length) % PORTFOLIO.length);
      setSceneAngle(0);
      setTimeout(() => {
        setWithTransition(true);
        animatingRef.current = false;
      }, 30);
      activeRef.current = nextIdx;
      setActive(nextIdx);
    }, 620);
  };

  const [timerPct, setTimerPct] = useState(0);
  const autoTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const tickRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const userScrollRef = useRef(false);
  const cardPressedRef = useRef(false);
  const scrollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const INTERVAL = 3500,
    TICK = 50;

  const startAuto = () => {
    if (autoTimerRef.current) clearInterval(autoTimerRef.current);
    if (tickRef.current) clearInterval(tickRef.current);
    setTimerPct(0);
    let elapsed = 0;
    tickRef.current = setInterval(() => {
      elapsed += TICK;
      setTimerPct(Math.min((elapsed / INTERVAL) * 100, 100));
    }, TICK);
    autoTimerRef.current = setInterval(() => {
      if (!userScrollRef.current && !cardPressedRef.current) {
        elapsed = 0;
        setTimerPct(0);
        rotateCube((activeRef.current + 1) % PORTFOLIO.length);
      }
    }, INTERVAL);
  };

  const stopAuto = () => {
    if (autoTimerRef.current) {
      clearInterval(autoTimerRef.current);
      autoTimerRef.current = null;
    }
    if (tickRef.current) {
      clearInterval(tickRef.current);
      tickRef.current = null;
    }
    setTimerPct(0);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        entry.isIntersecting ? startAuto() : stopAuto();
      },
      { threshold: 0.35 },
    );
    if (wrapRef.current) observer.observe(wrapRef.current);
    return () => {
      observer.disconnect();
      stopAuto();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const onScroll = () => {
      userScrollRef.current = true;
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
      scrollTimeoutRef.current = setTimeout(() => {
        userScrollRef.current = false;
      }, 2000);
      const el = wrapRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = el.offsetHeight - window.innerHeight;
      if (totalScrollable <= 0) return;
      const scrolled = Math.max(0, Math.min(-rect.top, totalScrollable));
      const rawIdx = (scrolled / totalScrollable) * (PORTFOLIO.length - 1);
      const newIdx = Math.round(Math.min(rawIdx, PORTFOLIO.length - 1));
      if (newIdx !== activeRef.current) rotateCube(newIdx);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Mobile horizontal cube face
  const MobileFace = ({
    idx,
    faceTransform,
  }: {
    idx: number;
    faceTransform: string;
  }) => {
    const p = PORTFOLIO[idx];
    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: faceTransform,
          backfaceVisibility: "hidden",
          borderRadius: 20,
          border: "1px solid rgba(0,212,176,.22)",
          background: "rgb(6,13,24)",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          padding: "1.5rem 1.4rem 1.4rem",
          boxShadow:
            "0 16px 48px -12px rgba(0,0,0,.85), 0 0 0 1px rgba(0,212,176,.07) inset, 0 0 40px -20px rgba(0,212,176,.2)",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            width: 160,
            height: 160,
            background:
              "radial-gradient(circle at top right,rgba(0,212,176,.1),transparent 65%)",
            pointerEvents: "none",
          }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: ".75rem", marginBottom: ".8rem" }}>
          <div style={{ color: "rgba(0,212,176,.65)", flexShrink: 0 }}>
            {p.icon}
          </div>
          <h3
            style={{
              fontFamily: "'Space Grotesk',sans-serif",
              fontWeight: 700,
              fontSize: "1.25rem",
              color: "#f0f4ff",
              letterSpacing: "-.02em",
              lineHeight: 1.2,
              margin: 0,
            }}
          >
            {p.title}
          </h3>
        </div>
        <p
          style={{
            fontSize: ".81rem",
            lineHeight: 1.7,
            color: "rgba(255,255,255,.48)",
            fontWeight: 300,
            flexGrow: 1,
            textAlign: "justify",
          }}
        >
          {p.desc}
        </p>
        {/* Badge encima del stack */}
        <span
          className="pill"
          style={{
            display: "inline-block",
            fontSize: ".68rem",
            marginBottom: ".6rem",
            alignSelf: "flex-start",
          }}
        >
          {p.tag}
        </span>
        {/* Footer de la card: stack */}
        <div
          style={{
            borderTop: "1px solid rgba(0,212,176,.1)",
            marginTop: "1rem",
            paddingTop: ".8rem",
            display: "flex",
            flexWrap: "wrap",
            gap: ".35rem",
          }}
        >
          {p.stack.map((s: string) => (
            <span
              key={s}
              style={{
                fontFamily: "'Inter',sans-serif",
                fontSize: ".68rem",
                fontWeight: 500,
                letterSpacing: ".06em",
                color: "rgba(0,212,176,.75)",
                background: "rgba(0,212,176,.07)",
                border: "1px solid rgba(0,212,176,.15)",
                borderRadius: 6,
                padding: ".18rem .5rem",
              }}
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    );
  };

  const CardFace = ({
    idx,
    faceTransform,
  }: {
    idx: number;
    faceTransform: string;
  }) => {
    const p = PORTFOLIO[idx];
    return (
      <div
        className="cube-card-face"
        style={{
          position: "absolute",
          inset: 0,
          transform: faceTransform,
          backfaceVisibility: "hidden",
          borderRadius: 22,
          border: "1px solid rgba(0,212,176,.22)",
          background: "rgb(6,13,24)",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          padding: "2rem 2.2rem 1.8rem",
          boxShadow:
            "0 24px 70px -16px rgba(0,0,0,.8), 0 0 0 1px rgba(0,212,176,.07) inset, 0 0 50px -25px rgba(0,212,176,.25)",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            width: 220,
            height: 220,
            background:
              "radial-gradient(circle at top right,rgba(0,212,176,.09),transparent 65%)",
            pointerEvents: "none",
          }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: ".75rem", marginBottom: "1rem" }}>
          <div style={{ color: "rgba(0,212,176,.6)", flexShrink: 0 }}>
            {p.icon}
          </div>
          <h3
            style={{
              fontFamily: "'Space Grotesk',sans-serif",
              fontWeight: 700,
              fontSize: "clamp(1.1rem,1.8vw,1.65rem)",
              color: "#f0f4ff",
              letterSpacing: "-.02em",
              lineHeight: 1.15,
              margin: 0,
            }}
          >
            {p.title}
          </h3>
          <span
            className="pill"
            style={{
              marginLeft: "auto",
              flexShrink: 0,
              display: "inline-block",
            }}
          >
            {p.tag}
          </span>
        </div>
        <p
          style={{
            fontSize: "clamp(.78rem,.9vw,.84rem)",
            lineHeight: 1.75,
            color: "rgba(255,255,255,.48)",
            fontWeight: 300,
            flexGrow: 1,
            textAlign: "justify",
          }}
        >
          {p.desc}
        </p>
        {/* Footer de la card: stack */}
        <div
          style={{
            borderTop: "1px solid rgba(0,212,176,.1)",
            marginTop: "1.2rem",
            paddingTop: "1rem",
            display: "flex",
            flexWrap: "wrap",
            gap: ".4rem",
          }}
        >
          {p.stack.map((s: string) => (
            <span
              key={s}
              style={{
                fontFamily: "'Inter',sans-serif",
                fontSize: ".7rem",
                fontWeight: 500,
                letterSpacing: ".06em",
                color: "rgba(0,212,176,.75)",
                background: "rgba(0,212,176,.07)",
                border: "1px solid rgba(0,212,176,.15)",
                borderRadius: 6,
                padding: ".2rem .55rem",
              }}
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    );
  };

  const H = cubeH > 0 ? `${Math.round(cubeH / 2)}px` : "28vh";
  // half-width for mobile horizontal cube — perspective is set far (1600px) to minimise projection overflow
  const H_m = cubeW > 0 ? `${Math.round(cubeW / 2)}px` : "180px";
  const MOBILE_CARD_H = 480;

  return (
    <div
      ref={wrapRef}
      id="portafolio"
      className="portfolio-section"
      style={{
        height: `${100 + 20 * (PORTFOLIO.length - 1)}vh`,
        position: "relative",
        zIndex: 2,
      }}
    >
      <div
        className="cube-sticky"
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          overflow: "clip",
          background: "#04070f",
          display: "flex",
          alignItems: "center",
        }}
      >
        <StarfallBackground />
        <div
          style={{
            position: "absolute",
            top: "20%",
            left: "5%",
            width: 500,
            height: 500,
            background:
              "radial-gradient(circle,rgba(0,212,176,.05),transparent 65%)",
            filter: "blur(80px)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "10%",
            right: "0",
            width: 360,
            height: 360,
            background:
              "radial-gradient(circle,rgba(0,212,176,.04),transparent 65%)",
            filter: "blur(60px)",
            pointerEvents: "none",
          }}
        />
        <div className="wrap" style={{ width: "100%", flex: 1, display: "flex", flexDirection: "column" }}>
          <div
            className="cube-layout"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1.25fr",
              gap: "5rem",
              alignItems: "center",
            }}
          >
            {/* Columna izquierda */}
            <div className="cube-left">
              <span
                className="stag cube-heading"
                style={{ marginBottom: "1rem", display: "flex" }}
              >
                Portafolio de Soluciones
              </span>
              <TypewriterTitle
                className="cube-heading"
                parts={[{ text: "Proyectos realizados." }]}
                style={{
                  fontFamily: "'Space Grotesk',sans-serif",
                  fontWeight: 700,
                  fontSize: "clamp(1.6rem,4vw,3rem)",
                  color: "#f0f4ff",
                  letterSpacing: "-.02em",
                  marginBottom: "1rem",
                  lineHeight: 1.1,
                }}
              />
              <p
                className="cube-info-desc"
                style={{
                  fontSize: ".93rem",
                  color: "rgba(255,255,255,.35)",
                  lineHeight: 1.85,
                  fontWeight: 300,
                  maxWidth: 440,
                }}
              >
                Proyectos que van desde inclusión social hasta gestión
                empresarial. Tecnologías distintas, contextos distintos, mismo
                nivel de compromiso.
              </p>
              <div
                className="cube-title-ticker"
                style={{
                  marginTop: "2.5rem",
                  overflow: "hidden",
                  height: "2.2rem",
                  position: "relative",
                }}
              >
                {PORTFOLIO.map((p, i) => (
                  <div
                    key={i}
                    style={{
                      fontFamily: "'Space Grotesk',sans-serif",
                      fontWeight: 700,
                      fontSize: "1.3rem",
                      color: "#00d4b0",
                      letterSpacing: "-.01em",
                      position: "absolute",
                      opacity: i === active ? 1 : 0,
                      transform:
                        i === active
                          ? "translateY(0)"
                          : cubeDir === 1
                            ? "translateY(100%)"
                            : "translateY(-100%)",
                      transition: "all .45s cubic-bezier(.645,.045,.355,1)",
                    }}
                  >
                    {p.title}
                  </div>
                ))}
              </div>
              <div
                className="cube-dots"
                style={{
                  display: "flex",
                  gap: ".5rem",
                  marginTop: "2rem",
                  alignItems: "center",
                }}
              >
                {PORTFOLIO.map((_, i) => (
                  <div
                    key={i}
                    onClick={() => {
                      rotateCube(i);
                      startAuto();
                    }}
                    style={{
                      height: 3,
                      borderRadius: 3,
                      cursor: "pointer",
                      width: i === active ? 36 : 12,
                      background: "rgba(255,255,255,.12)",
                      transition: "all .4s ease",
                      position: "relative",
                      overflow: "hidden",
                    }}
                  >
                    {i === active && (
                      <div
                        style={{
                          position: "absolute",
                          inset: 0,
                          background: "#00d4b0",
                          width: `${timerPct}%`,
                          transition: `width ${TICK}ms linear`,
                          borderRadius: 3,
                        }}
                      />
                    )}
                    {i !== active && (
                      <div
                        style={{
                          position: "absolute",
                          inset: 0,
                          background: i < active ? "#00d4b0" : "transparent",
                          borderRadius: 3,
                        }}
                      />
                    )}
                  </div>
                ))}
                <span
                  style={{
                    marginLeft: ".5rem",
                    fontSize: ".72rem",
                    fontFamily: "'Inter',sans-serif",
                    color: "rgba(255,255,255,.25)",
                    letterSpacing: ".12em",
                  }}
                >
                  {String(active + 1).padStart(2, "0")} /{" "}
                  {String(PORTFOLIO.length).padStart(2, "0")}
                </span>
              </div>
             
            </div>
            {/* Columna derecha — cubo */}
            {/* Mobile cube (horizontal rotateY) */}
            <div
              className="cube-right cube-mobile-only"
              style={{
                width: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "1rem",
              }}
            >
              <div
                ref={isMobile ? cubeRightRef : undefined}
                style={{
                  width: "92%",
                  maxWidth: 360,
                  position: "relative",
                  perspective: "2400px",
                  perspectiveOrigin: "50% 50%",
                }}
              >
                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    height: MOBILE_CARD_H,
                    transformStyle: "preserve-3d",
                    transform: `rotateY(${isMobile ? sceneAngle : 0}deg)`,
                    transition: withTransition
                      ? "transform 0.62s cubic-bezier(.4,0,.2,1)"
                      : "none",
                  }}
                >
                  <MobileFace
                    idx={faceFront}
                    faceTransform={`translateZ(${H_m})`}
                  />
                  <MobileFace
                    idx={faceAlt}
                    faceTransform={`rotateY(90deg)  translateZ(${H_m})`}
                  />
                  <MobileFace
                    idx={faceAlt}
                    faceTransform={`rotateY(-90deg) translateZ(${H_m})`}
                  />
                </div>
              </div>
              {/* Dots indicator — mobile only, below card */}
              <div style={{ display: "flex", gap: ".5rem", alignItems: "center", justifyContent: "center", width: "92%", maxWidth: 360 }}>
                {PORTFOLIO.map((_, i) => (
                  <div
                    key={i}
                    onClick={() => { rotateCube(i); startAuto(); }}
                    style={{
                      height: 3,
                      borderRadius: 3,
                      cursor: "pointer",
                      width: i === active ? 36 : 12,
                      background: "rgba(255,255,255,.12)",
                      transition: "all .4s ease",
                      position: "relative",
                      overflow: "hidden",
                    }}
                  >
                    {i === active && (
                      <div style={{ position: "absolute", inset: 0, background: "#00d4b0", width: `${timerPct}%`, transition: `width ${TICK}ms linear`, borderRadius: 3 }} />
                    )}
                    {i !== active && (
                      <div style={{ position: "absolute", inset: 0, background: i < active ? "#00d4b0" : "transparent", borderRadius: 3 }} />
                    )}
                  </div>
                ))}
                <span style={{ marginLeft: ".5rem", fontSize: ".72rem", fontFamily: "'Inter',sans-serif", color: "rgba(255,255,255,.25)", letterSpacing: ".12em" }}>
                  {String(active + 1).padStart(2, "0")} / {String(PORTFOLIO.length).padStart(2, "0")}
                </span>
              </div>
            </div>
            {/* Desktop cube (vertical rotateX) */}
            <div
              ref={!isMobile ? cubeRightRef : undefined}
              className="cube-right cube-desktop-only"
              onMouseDown={() => { cardPressedRef.current = true; }}
              onMouseUp={() => { cardPressedRef.current = false; }}
              onMouseLeave={() => { cardPressedRef.current = false; }}
              style={{
                height: "56vh",
                perspective: "900px",
                perspectiveOrigin: "50% 50%",
              }}
            >
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  height: "100%",
                  transformStyle: "preserve-3d",
                  transform: `rotateX(${!isMobile ? sceneAngle : 0}deg)`,
                  transition: withTransition
                    ? "transform 0.62s cubic-bezier(.4,0,.2,1)"
                    : "none",
                }}
              >
                <CardFace idx={faceFront} faceTransform={`translateZ(${H})`} />
                <CardFace
                  idx={faceAlt}
                  faceTransform={`rotateX(-90deg) translateZ(${H})`}
                />
                <CardFace
                  idx={faceAlt}
                  faceTransform={`rotateX(90deg) translateZ(${H})`}
                />
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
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
  const [ptV, sptV] = useState(false);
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
    ptRef = useRef<HTMLElement>(null),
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
    const obs = [mk(ssV), mk(sabV), mk(ssvV), mk(sptV), mk(sskV), mk(sctV)];
    [stRef, abRef, svRef, ptRef, skRef, ctRef].forEach((r, i) => {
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
                ["Sobre mí", "#sobre-mi"],
                ["Servicios", "#servicios"],
                ["Experiencia", "#portafolio"],
                ["Stack", "#stack"],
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
              ["Sobre mí", "#sobre-mi"],
              ["Servicios", "#servicios"],
              ["Experiencia", "#portafolio"],
              ["Stack", "#stack"],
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
                <a href="#portafolio" className="btn-o" style={{ flex: 1, textAlign: "center" }}>
                  Ver Portafolio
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

      {/* ── SOBRE MÍ ── */}
      <section
        ref={abRef as React.RefObject<HTMLElement>}
        id="sobre-mi"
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
              Sobre mí
            </span>
            <TypewriterTitle
              parts={[{ text: "Ingeniero que construye con " }, { text: "propósito real.", highlight: true }]}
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
            {/* Columna izquierda — quién soy */}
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
                  Quién soy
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
                Soy Ingeniero en Sistemas Computacionales, egresado del{" "}
                <span style={{ color: "#5ef5e0", fontWeight: 500 }}>
                  {" "}
                  Tecnológico Nacional de México, Campus Culiacán
                </span>
                , Me apasiona la resolución de problemas complejos a través del
                código y mantengo la firme convicción de que nunca es tarde para
                seguir aprendiendo.
              </p>

              {/* Badge tesis */}
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "1rem",
                  background:
                    "linear-gradient(135deg, rgba(0,212,176,.07), rgba(94,245,224,.03))",
                  border: "1px solid rgba(0,212,176,.18)",
                  borderLeft: "3px solid #00d4b0",
                  borderRadius: "0 12px 12px 0",
                  padding: "1.1rem 1.3rem",
                  marginBottom: "1.6rem",
                }}
              >
                <span style={{ fontSize: "1.35rem", flexShrink: 0 }}>🎓</span>
                <div>
                  <div
                    style={{
                      fontSize: ".68rem",
                      letterSpacing: ".16em",
                      textTransform: "uppercase",
                      color: "#00d4b0",
                      fontWeight: 700,
                      marginBottom: ".3rem",
                    }}
                  >
                    Tesis con énfasis en Inteligencia Artificial
                  </div>
                  <div
                    style={{
                      fontSize: ".89rem",
                      color: "rgba(255,255,255,.7)",
                      lineHeight: 1.65,
                    }}
                  >
                    <span style={{ color: "#f0f4ff", fontWeight: 600 }}>
                      Sistema de Traducción de Lenguaje de Señas Mexicano
                    </span>{" "}
                    a texto y voz. <br />
                    Redes neuronales aplicadas a tecnología de inclusión social.
                  </div>
                </div>
              </div>

              <p
                style={{
                  ...justifiedText,
                  fontSize: ".96rem",
                  lineHeight: 1.9,
                  color: "rgba(255,255,255,.6)",
                  fontWeight: 300,
                }}
              >
                A lo largo de mi carrera he adaptado mi metodología a proyectos
                versátiles: desde la creación de páginas web corporativas y el
                sistema de supervisión documental ARGUS, hasta dicho sistema
                innovador de traducción que marcó mi formación profesional.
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

            {/* Columna derecha — filosofía + visión */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "2.4rem",
              }}
            >
              {/* Filosofía */}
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
                    Filosofía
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
                 La programación es la herramienta, pero la
                  adaptabilidad es el verdadero motor. Enfrento cada problema
                  complejo como una oportunidad para seguir forjando mi
                  experiencia. Creo en el desarrollo versátil y en utilizar el
                  código para crear soluciones reales que aporten valor en
                  cualquier entorno de trabajo.
                </p>
              </div>

              {/* Visión */}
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
                    Visión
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
                  Consolidarme como un Ingeniero en Sistemas referente en
                  el desarrollo de proyectos tecnológicos innovadores y de alto
                  impacto. Transformar desafíos complejos en soluciones
                  tangibles desde plataformas corporativas hasta herramientas
                  tecnológicas que promuevan la inclusión.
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
              Cada proyecto es diferente, y lo trato como tal. Me involucro
              desde el primer día para entender bien lo que necesitas y
              construir una solución que realmente te funcione.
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

      {/* ── PORTAFOLIO ── */}
      <CubePortfolio />

      <div className="div" />

      {/* ── STACK ── */}
      <section
        ref={skRef as React.RefObject<HTMLElement>}
        id="stack"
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
                Stack Tecnológico
              </span>
              <TypewriterTitle
                parts={[{ text: "Herramientas con las que trabajo" }]}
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
                Son las herramientas que manejo hoy. Las fui conociendo proyecto
                a proyecto, desde cero, y eso me enseñó no solo a usarlas sino a
                entender su potencial. Siempre estoy aprendiendo algo nuevo para
                tener más y mejores formas de resolver problemas y ofrecer un
                mejor servicio.
              </p>
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "2.2rem",
              }}
            >
              {STACK_GROUPS.map((g, i) => (
                <div
                  key={i}
                  style={{
                    opacity: skV ? 1 : 0,
                    transform: skV ? "none" : "translateY(20px)",
                    transition: `all .7s ease ${0.1 + i * 0.15}s`,
                  }}
                >
                  <div
                    style={{
                      fontSize: ".68rem",
                      letterSpacing: ".18em",
                      textTransform: "uppercase",
                      color: "#00d4b0",
                      fontWeight: 600,
                      marginBottom: "1rem",
                      fontFamily: "'Inter',sans-serif",
                    }}
                  >
                    {g.label}
                  </div>
                  <div
                    className="stack-chips"
                    style={{ display: "flex", flexWrap: "wrap", gap: ".65rem" }}
                  >
                    {g.items.map((it, j) => (
                      <div
                        key={j}
                        className="stack-chip"
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: ".5rem",
                          background: "rgba(0,212,176,.06)",
                          border: "1px solid rgba(0,212,176,.14)",
                          borderRadius: "10px",
                          padding: ".45rem .85rem .45rem .65rem",
                          transition: "all .25s ease",
                          cursor: "default",
                        }}
                        onMouseEnter={(e) => {
                          (e.currentTarget as HTMLDivElement).style.background =
                            "rgba(0,212,176,.13)";
                          (
                            e.currentTarget as HTMLDivElement
                          ).style.borderColor = "rgba(0,212,176,.35)";
                          (e.currentTarget as HTMLDivElement).style.transform =
                            "translateY(-2px)";
                        }}
                        onMouseLeave={(e) => {
                          (e.currentTarget as HTMLDivElement).style.background =
                            "rgba(0,212,176,.06)";
                          (
                            e.currentTarget as HTMLDivElement
                          ).style.borderColor = "rgba(0,212,176,.14)";
                          (e.currentTarget as HTMLDivElement).style.transform =
                            "none";
                        }}
                      >
                        <span
                          style={{
                            color: "#00d4b0",
                            display: "flex",
                            width: 18,
                            height: 18,
                            flexShrink: 0,
                          }}
                        >
                          {it.icon}
                        </span>
                        <span
                          style={{
                            fontSize: ".82rem",
                            color: "rgba(255,255,255,.7)",
                            fontWeight: 500,
                            fontFamily: "'Inter',sans-serif",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {it.name}
                        </span>
                      </div>
                    ))}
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
              ¿Tienes un desafío técnico?
            </span>
            <TypewriterTitle
              parts={[{ text: "Trabajo directamente contigo para construir la " }, { text: "infraestructura que tu proyecto necesita.", highlight: true }]}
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
              Consultoría técnica directa, sin intermediarios ni procesos
              largos. Del primer mensaje al sistema en producción.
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
                    Tipo de proyecto
                  </label>
                  <input
                    className="inp"
                    placeholder="App web, API, consultoría..."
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
                    placeholder="Describe el desafío técnico..."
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
              © 2025 NOVUS · ING. Jesús Javier · Culiacán, Sinaloa —
              México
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
