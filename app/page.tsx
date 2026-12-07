import { ArrowRight, MessageCircle } from "lucide-react";
import Nav from "./components/Nav";
import Reveal from "./components/Reveal";
import Icon from "./components/Icon";
import HeroShowcase from "./components/HeroShowcase";
import Services from "./components/Services";
import Faq from "./components/Faq";
import ContactForm from "./components/ContactForm";
import { CONTACT, INDUSTRIES, NAV, PROCESS, STRIP, WHY } from "@/lib/site";

function Head({ eyebrow, title, sub, left = false }: { eyebrow: string; title: React.ReactNode; sub?: string; left?: boolean }) {
  return (
    <Reveal className={`head ${left ? "head--left" : ""}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {sub && <p>{sub}</p>}
    </Reveal>
  );
}

export default function Page() {
  const marquee = [...STRIP, ...STRIP];

  return (
    <>
      <a href="#contenido" className="skip">
        Saltar al contenido
      </a>
      <Nav />

      <main id="contenido">
        {/* ───────── HERO ───────── */}
        <section id="inicio" className="hero">
          <div className="hero__bg" aria-hidden="true" />
          <div className="container hero__in">
            <div className="hero__copy">
              <span className="pill">
                <i /> Digitaliza. Automatiza. Crece.
              </span>
              <h1>
                Tecnología que hace crecer a tu <span className="grad">empresa.</span>
              </h1>
              <p className="lead">
                Creamos aplicaciones móviles y web, automatizamos tareas y ponemos la inteligencia artificial a trabajar
                para empresas pequeñas, medianas y grandes. Sin límites de tamaño ni de industria.
              </p>
              <div className="hero__cta">
                <a href="#contacto" className="btn btn--primary btn--lg">
                  Agenda una reunión <ArrowRight size={18} aria-hidden="true" />
                </a>
                <a href="#soluciones" className="btn btn--ghost btn--lg">
                  Ver soluciones
                </a>
              </div>
              <ul className="hero__trust">
                <li>Para empresas de todos los tamaños</li>
                <li>Se conecta con lo que ya usas</li>
                <li>Soporte directo</li>
              </ul>
            </div>
            <HeroShowcase />
          </div>
        </section>

        {/* ───────── FRANJA ───────── */}
        <section className="strip" aria-label="Capacidades">
          <div className="marquee">
            <div className="marquee__track">
              {marquee.map((n, i) => (
                <span key={i} aria-hidden={i >= STRIP.length}>
                  <i /> {n}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ───────── SOLUCIONES ───────── */}
        <section className="section" id="soluciones">
          <div className="container">
            <Head
              eyebrow="Soluciones"
              title={
                <>
                  Soluciones digitales para <span className="grad">cada reto de tu empresa</span>
                </>
              }
              sub="Desde una aplicación hasta la inteligencia artificial."
            />
            <Services />
          </div>
        </section>

        {/* ───────── POR QUÉ NOVUS ───────── */}
        <section className="section section--navy" id="nosotros">
          <div className="navy__bg" aria-hidden="true" />
          <div className="container">
            <Head
              eyebrow="Por qué NOVUS"
              title={
                <>
                  Una base sólida detrás de <span className="grad grad--light">cada resultado</span>
                </>
              }
              sub="Una solución bien hecha mantiene tu operación estable hoy y lista para crecer mañana."
            />
            <div className="grid grid--4">
              {WHY.map((w, i) => (
                <Reveal key={w.title} delay={i * 90} className="card card--dark">
                  <div className="card__icon card__icon--dark">
                    <Icon name={w.icon} size={24} />
                  </div>
                  <h3>{w.title}</h3>
                  <p>{w.desc}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ───────── PROCESO ───────── */}
        <section className="section" id="proceso">
          <div className="container">
            <Head
              eyebrow="Cómo trabajamos"
              title={
                <>
                  Un proceso claro, <span className="grad">de principio a fin</span>
                </>
              }
            />
            <ol className="steps">
              {PROCESS.map((p, i) => (
                <Reveal as="li" key={p.n} delay={i * 110} className="step">
                  <div className="step__icon">
                    <Icon name={p.icon} size={22} />
                    <span>{p.n}</span>
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* ───────── INDUSTRIAS ───────── */}
        <section className="section section--alt" id="industrias">
          <div className="container">
            <Head
              eyebrow="Industrias"
              title={
                <>
                  Sin límites de <span className="grad">industria</span>
                </>
              }
              sub="Desde un negocio pequeño hasta una gran corporación, adaptamos la solución a tu sector."
            />
            <div className="grid grid--ind">
              {INDUSTRIES.map((x, i) => (
                <Reveal key={x.title} delay={(i % 3) * 80} className="card card--ind">
                  <div className="card__icon card__icon--sm">
                    <Icon name={x.icon} size={20} />
                  </div>
                  <div>
                    <h3>{x.title}</h3>
                    <p>{x.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ───────── FAQ ───────── */}
        <section className="section" id="faq">
          <div className="container container--narrow">
            <Head eyebrow="Preguntas frecuentes" title={<>Lo que nos preguntan antes de empezar</>} />
            <Reveal>
              <Faq />
            </Reveal>
          </div>
        </section>

        {/* ───────── CONTACTO ───────── */}
        <section className="section section--navy contact" id="contacto">
          <div className="navy__bg" aria-hidden="true" />
          <div className="container split">
            <Reveal className="contact__copy">
              <span className="eyebrow">Empecemos</span>
              <h2>
                Cuéntanos tu reto y te decimos <span className="grad grad--light">cómo resolverlo</span>
              </h2>
              <p>
                Platicamos sobre tu operación, identificamos dónde hay más impacto y te presentamos una propuesta
                clara. Sin compromiso.
              </p>
              <ul className="checks">
                <li>Respuesta directa de nuestro equipo</li>
                <li>Propuesta con alcance, tiempos y precio claros</li>
                <li>Integración con los sistemas que ya usas</li>
              </ul>
              <p className="contact__city">{CONTACT.city}</p>
            </Reveal>
            <Reveal delay={120}>
              <ContactForm />
            </Reveal>
          </div>
        </section>
      </main>

      {/* ───────── FOOTER ───────── */}
      <footer className="footer">
        <div className="container footer__in">
          <div className="footer__brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/nobusLogo.png" alt="NOVUS" height={64} />
            <p>Digitaliza. Automatiza. Crece.</p>
          </div>
          <nav aria-label="Pie de página" className="footer__nav">
            {NAV.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
            <a href="#contacto">Contacto</a>
          </nav>
        </div>
        <div className="container footer__bar">
          <span>
            © {new Date().getFullYear()} NOVUS · {CONTACT.city}
          </span>
        </div>
      </footer>

      {CONTACT.whatsapp && (
        <a
          className="wa"
          href={`https://wa.me/${CONTACT.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Escribir por WhatsApp"
        >
          <MessageCircle size={26} />
        </a>
      )}
    </>
  );
}
