// Contenido y configuración del sitio. Edita aquí textos y datos de contacto.

export const CONTACT = {
  // Número en formato internacional sin "+" ni espacios. Ej: "5216671234567".
  // Si lo dejas vacío, el botón flotante de WhatsApp se oculta.
  whatsapp: "",
  // Correo que recibirá los mensajes del formulario si no hay WhatsApp.
  email: "",
  city: "Culiacán, Sinaloa — México",
};

export const NAV = [
  { href: "#soluciones", label: "Soluciones" },
  { href: "#nosotros", label: "Por qué NOVUS" },
  { href: "#proceso", label: "Proceso" },
  { href: "#industrias", label: "Industrias" },
  { href: "#faq", label: "Preguntas" },
];

// Barra que se desplaza en la portada (lenguaje sencillo).
export const STRIP = [
  "Aplicaciones móviles",
  "Aplicaciones web",
  "Páginas web",
  "Asistentes por WhatsApp",
  "Sistemas a la medida",
  "Automatización de tareas",
  "Reportes y tableros",
  "Inteligencia artificial",
  "Soporte continuo",
];

export type Category = "apps" | "automatizacion" | "datos" | "atencion";

export const CATEGORIES: { id: Category | "todas"; label: string }[] = [
  { id: "todas", label: "Todas" },
  { id: "apps", label: "Aplicaciones y sistemas" },
  { id: "automatizacion", label: "Automatización" },
  { id: "datos", label: "Datos e inteligencia" },
  { id: "atencion", label: "Atención y ventas" },
];

export const SERVICES: {
  icon: string;
  title: string;
  desc: string;
  category: Category;
  tags: string[];
}[] = [
  {
    icon: "Globe",
    category: "apps",
    title: "Aplicaciones web",
    desc: "Sistemas que usas desde el navegador: ventas, inventarios, clientes y administración, hechos a la medida de tu empresa.",
    tags: ["Ventas", "Inventarios", "Clientes"],
  },
  {
    icon: "Smartphone",
    category: "apps",
    title: "Aplicaciones móviles",
    desc: "Apps para tu equipo o tus clientes, en Android y iPhone: pedidos, rutas, citas, consultas y más.",
    tags: ["Android", "iPhone"],
  },
  {
    icon: "Boxes",
    category: "apps",
    title: "Sistemas de gestión a la medida",
    desc: "Un sistema completo para controlar la operación de tu empresa, tal como trabajas hoy y listo para crecer.",
    tags: ["Administración", "Control"],
  },
  {
    icon: "Cloud",
    category: "apps",
    title: "Sistemas en la nube",
    desc: "Tus sistemas funcionando de forma segura y sin interrupciones, con respaldos y vigilancia permanente.",
    tags: ["Seguridad", "Respaldos"],
  },
  {
    icon: "Plug",
    category: "apps",
    title: "Conexión entre tus sistemas",
    desc: "Hacemos que tus programas se comuniquen entre sí para que la información fluya sin capturarla dos veces.",
    tags: ["Sin doble captura"],
  },
  {
    icon: "DatabaseZap",
    category: "apps",
    title: "Modernización de tu información",
    desc: "Pasamos tus datos de Excel o sistemas antiguos a plataformas modernas, ordenados y listos para usarse.",
    tags: ["Excel", "Sistemas antiguos"],
  },
  {
    icon: "Workflow",
    category: "automatizacion",
    title: "Automatización de tareas",
    desc: "Facturación, conciliaciones, altas de clientes y aprobaciones que se hacen solas, sin errores humanos.",
    tags: ["Menos trabajo manual"],
  },
  {
    icon: "ScanText",
    category: "automatizacion",
    title: "Lectura automática de documentos",
    desc: "El sistema lee facturas, identificaciones y comprobantes y captura los datos por ti.",
    tags: ["Facturas", "Identificaciones"],
  },
  {
    icon: "LayoutDashboard",
    category: "datos",
    title: "Tableros de control",
    desc: "Mira el estado de tu empresa en una sola pantalla, siempre actualizado y fácil de entender.",
    tags: ["Gráficas", "Indicadores"],
  },
  {
    icon: "Mail",
    category: "datos",
    title: "Reportes automáticos",
    desc: "Cada día llegan a tu correo o WhatsApp los números clave, sin que nadie tenga que armar el reporte.",
    tags: ["Correo", "WhatsApp"],
  },
  {
    icon: "TrendingUp",
    category: "datos",
    title: "Pronóstico de ventas e inventario",
    desc: "Anticipa cuánto necesitarás comprar o producir para evitar faltantes y desperdicio.",
    tags: ["Inteligencia artificial"],
  },
  {
    icon: "BookOpenCheck",
    category: "datos",
    title: "Asistente inteligente interno",
    desc: "Tu equipo le pregunta sobre políticas y procesos, y responde con la información de tu propia empresa.",
    tags: ["Inteligencia artificial"],
  },
  {
    icon: "Headset",
    category: "atencion",
    title: "Atención al cliente 24/7",
    desc: "Un asistente que atiende a tus clientes por WhatsApp, web o Messenger a cualquier hora del día.",
    tags: ["WhatsApp", "Inteligencia artificial"],
  },
  {
    icon: "CalendarClock",
    category: "atencion",
    title: "Citas, reservaciones y pedidos",
    desc: "Agenda automática con recordatorios, menú digital y pago en línea conectados a tu calendario.",
    tags: ["Calendario", "Pago en línea"],
  },
];

export const WHY = [
  {
    icon: "Layers",
    title: "Hecho para crecer contigo",
    desc: "Construimos sobre bases sólidas para que tu sistema crezca con tu empresa, sin rehacerlo cada año.",
  },
  {
    icon: "ShieldCheck",
    title: "Siempre funcionando",
    desc: "Lo vigilamos y mantenemos de forma continua para que tu operación no se detenga por una falla.",
  },
  {
    icon: "Plug",
    title: "Se conecta con lo que ya usas",
    desc: "Trabajamos con tus sistemas actuales. No tienes que empezar de cero.",
  },
  {
    icon: "LifeBuoy",
    title: "Soporte directo",
    desc: "Hablas con quien construyó tu solución, sin tickets perdidos ni respuestas automáticas.",
  },
];

export const PROCESS = [
  {
    n: "01",
    icon: "Search",
    title: "Te escuchamos",
    desc: "Entendemos cómo funciona tu empresa y detectamos dónde puedes ganar más tiempo y dinero.",
  },
  {
    n: "02",
    icon: "ClipboardList",
    title: "Propuesta clara",
    desc: "Qué haremos, en cuánto tiempo y a qué costo, antes de que te comprometas con nada.",
  },
  {
    n: "03",
    icon: "Rocket",
    title: "Lo construimos",
    desc: "Trabajamos por etapas, conectado a tus herramientas, y lo probamos contigo antes de lanzarlo.",
  },
  {
    n: "04",
    icon: "TrendingUp",
    title: "Te acompañamos",
    desc: "Lo cuidamos, lo mantenemos y lo mejoramos conforme tu empresa crece.",
  },
];

export const INDUSTRIES = [
  { icon: "Store", title: "Comercio y distribución", desc: "Inventarios, ventas y pronóstico de compras." },
  { icon: "Stethoscope", title: "Salud", desc: "Citas, atención a pacientes y reportes." },
  { icon: "UtensilsCrossed", title: "Restaurantes y hospitalidad", desc: "Reservaciones, pedidos y cobro en línea." },
  { icon: "Truck", title: "Logística y operaciones", desc: "Control de procesos y tableros en tiempo real." },
  { icon: "Landmark", title: "Servicios financieros", desc: "Documentos, conciliaciones y reportes automáticos." },
  { icon: "Briefcase", title: "Servicios profesionales", desc: "Automatización administrativa y conocimiento interno." },
];

export const FAQ = [
  {
    q: "¿Trabajan con empresas pequeñas?",
    a: "Con empresas pequeñas, medianas y grandes, sin límite de tamaño ni de industria. Hay soluciones para cada etapa, y puedes empezar con algo sencillo e ir creciendo.",
  },
  {
    q: "¿Tengo que cambiar los sistemas que ya uso?",
    a: "No. Nos conectamos con lo que ya tienes: tus programas, tus hojas de Excel, WhatsApp, tu calendario y tus medios de pago.",
  },
  {
    q: "¿Qué pasa si algo falla después de la entrega?",
    a: "Lo vigilamos y lo mantenemos. Si algo necesita atención, lo resolvemos directo con quien construyó la solución.",
  },
  {
    q: "¿Cuánto tiempo toma un proyecto?",
    a: "Depende de lo que necesites. Antes de empezar te damos un plazo concreto y trabajamos por etapas para que veas avances desde el principio.",
  },
  {
    q: "¿Cuánto cuesta?",
    a: "Cada proyecto es distinto, por eso cotizamos después de platicar contigo. Recibirás una propuesta con alcance, tiempos y precio claros.",
  },
];
