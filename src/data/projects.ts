import type { ProjectCaseStudy } from "@/types/portfolio";

export const PROJECTS_DATA: ProjectCaseStudy[] = [
  {
    slug: "yape-track-ai",
    featured: true,
    badge: "2º Puesto Internacional · Hackathon ITBA",
    badgeTone: "amber",
    category: "Ciberseguridad Aplicada & Agentes Autónomos de IA",
    title: "Yape Track AI – Agente Autónomo Antifraude para Billeteras Digitales",
    shortSummary:
      "Co-desarrollé en Buenos Aires (ITBA) un motor inteligente capaz de evaluar señales de fraude transaccional e ingeniería social en tiempo real, alcanzando el 2º Puesto entre 6 equipos internacionales.",
    challenge:
      "El crecimiento explosivo de pagos inmediatos en Latinoamérica incrementó los vectores de fraude por suplantación, comprobantes falsos e ingeniería social, donde las reglas estáticas tradicionales reaccionan demasiado tarde.",
    architecture:
      "Diseñamos una arquitectura modular en Python basada en agentes autónomos especializados: ingesta y normalización de eventos transaccionales, análisis heurístico y contextual asistido por IA para puntuar riesgo en milisegundos, y generación explicable de alertas accionables para el usuario y el equipo antifraude.",
    impact:
      "Obtuvimos el 2º Puesto en la Hackathon de Ciberseguridad e IA del Instituto Tecnológico de Buenos Aires (ITBA), destacando por unir viabilidad técnica, baja fricción UX y prevención centrada en el usuario.",
    metrics: [
      { label: "Reconocimiento", value: "2º Puesto ITBA" },
      { label: "Enfoque", value: "Antifraude Real-Time" },
      { label: "Arquitectura", value: "Agentes Python" },
    ],
    highlights: [
      "Correlacioné patrones anómalos de comportamiento e indicadores de ingeniería social antes de consolidar el fraude.",
      "Diseñé respuestas explicables para reducir falsos positivos y alertar con claridad cognitiva al usuario final.",
      "Presenté y defendí la solución técnica ante jurado especializado durante nuestra misión académica en Buenos Aires, Argentina.",
    ],
    technologies: [
      "Python",
      "Autonomous AI Agents",
      "Anti-Fraud Heuristics",
      "Prompt Guardrails",
      "Behavioral Risk Scoring",
    ],
    githubUrl: "https://github.com/paulmr2704/yape-sentinel-ai-agent",
    institution: "Instituto Tecnológico de Buenos Aires (ITBA) & UPC",
  },
  {
    slug: "arquitectura-zero-trust-stride",
    featured: true,
    badge: "Caso de Estudio · Javeriana & UPC",
    badgeTone: "terracotta",
    category: "Arquitectura de Ciberseguridad, STRIDE & Gestión de Riesgos",
    title: "Diseño Zero Trust (TO-BE) & Modelado de Amenazas STRIDE",
    shortSummary:
      "Evalué de forma integral vulnerabilidades críticas (SQLi, Broken Auth) para un portal transaccional corporativo y diseñé la arquitectura objetivo con 5 anillos de Defensa en Profundidad y 13 controles.",
    challenge:
      "Una plataforma transaccional corporativa exponía vectores críticos de inyección SQL, autenticación débil y movimiento lateral por ausencia de segmentación interna y trazabilidad inmutable.",
    architecture:
      "Diseñé la arquitectura TO-BE bajo principios Zero Trust ('Never Trust, Always Verify') estructurada en 5 anillos defensivos con 13 controles integrados: WAF Capa 7, ZTNA, autenticación multifactor robusta, microsegmentación, mTLS entre servicios, EDR en endpoints y SIEM con almacenamiento inmutable.",
    impact:
      "Traduje el riesgo técnico (matriz STRIDE) a escenarios ejecutivos C-Suite orientados a continuidad de negocio, cumplimiento ISO/IEC 27001 y mitigación OWASP Top 10.",
    metrics: [
      { label: "Anillos de Defensa", value: "5 Capas" },
      { label: "Controles Integrados", value: "13 Controles" },
      { label: "Marco de Riesgo", value: "STRIDE + ISO 27001" },
    ],
    highlights: [
      "Mapeé sistemáticamente amenazas de Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service y Elevation of Privilege.",
      "Diseñé la arquitectura objetivo (TO-BE) eliminando la confianza implícita en red interna mediante ZTNA y mTLS.",
      "Redacté el reporte ejecutivo de riesgos para directorio (C-Suite) conectando impacto técnico, financiero y reputacional.",
    ],
    technologies: [
      "Zero Trust (ZTNA)",
      "STRIDE Framework",
      "WAF L7",
      "mTLS & Microsegmentación",
      "SIEM Inmutable",
      "ISO/IEC 27001",
      "OWASP Top 10",
    ],
    institution: "Pontificia Universidad Javeriana & UPC (Winter School 2026)",
    evidences: [
      {
        id: "zerotrust",
        tabLabel: "1. Arquitectura Zero Trust (TO-BE)",
        title: "Arquitectura Objetivo (TO-BE) — Zero Trust con 13 Controles Integrados",
        caption: "Diseño de Defensa en Profundidad en 5 anillos para portal transaccional corporativo.",
        src: "/images/projects/javeriana-zerotrust.jpg",
        width: 1400,
        height: 900,
      },
      {
        id: "stride",
        tabLabel: "2. Matriz STRIDE",
        title: "Modelado de Amenazas y Controles — Framework STRIDE",
        caption: "Identificación estructurada de vectores de ataque y controles mitigantes por activo.",
        src: "/images/projects/javeriana-stride.jpg",
        width: 1400,
        height: 900,
      },
      {
        id: "riesgos",
        tabLabel: "3. Reporte Ejecutivo C-Suite",
        title: "Escritura de Riesgos en Formato Gerencial / C-Suite",
        caption: "Comunicación estratégica del riesgo técnico para toma de decisiones de alta dirección.",
        src: "/images/projects/javeriana-riesgos.jpg",
        width: 1400,
        height: 900,
      },
    ],
  },
  {
    slug: "ecosistema-portafolio-soc",
    featured: false,
    badge: "Producción · Fullstack & AppSec",
    badgeTone: "slate",
    category: "Ingeniería Web Segura, UX/UI & Arquitectura Next.js 16",
    title: "Ecosistema Portafolio Profesional con Arquitectura Zero Trust",
    shortSummary:
      "Construí mi aplicación web Server-First en Next.js 16 con sistema de diseño accesible (WCAG 2.1 AA), perímetro CSP/HSTS, Rate Limiting HTTP 429 en servidor, validación Zod y capa DAL en Neon PostgreSQL.",
    challenge:
      "Me propuse construir una plataforma de marca personal que no solo enumere mis habilidades de ciberseguridad, UX y desarrollo, sino que demuestre ingeniería limpia, rendimiento óptimo, SEO semántico y controles reales de seguridad en producción.",
    architecture:
      "Implementé una arquitectura modular en capas sobre Next.js 16 App Router: React Server Components por defecto, datos estáticos tipados como única fuente de verdad, proxy perimetral con cabeceras de seguridad HTTP, validación estricta con Zod, filtro anti-bot Honeypot, limitador de tasa en servidor y Data Access Layer aislada con 'server-only' hacia Neon Serverless Postgres.",
    impact:
      "Eliminé deuda técnica, protegí el canal de contacto contra abuso automatizado y logré una experiencia de lectura ultrarrápida tanto para reclutadores humanos como para motores de búsqueda e IA (JSON-LD + llms.txt).",
    metrics: [
      { label: "Stack Base", value: "Next.js 16 + RSC" },
      { label: "Seguridad API", value: "CSP + 429 + Zod" },
      { label: "Accesibilidad", value: "WCAG 2.1 AA" },
    ],
    highlights: [
      "Separé estrictamente la configuración, los datos de dominio, las islas interactivas de cliente y los módulos exclusivos de servidor ('server-only').",
      "Endurecí la capa HTTP con Content-Security-Policy, HSTS, verificación de Origin, protección OPSEC anti-doxxing y estándar RFC 9116 (security.txt).",
      "Implementé posicionamiento SEO/GEO con páginas dedicadas por caso de estudio, grafo Schema.org JSON-LD, OpenGraph dinámico y llms.txt.",
    ],
    technologies: [
      "Next.js 16",
      "TypeScript Strict",
      "Tailwind CSS v4",
      "Zod Validation",
      "Neon PostgreSQL",
      "CSP & Security Headers",
      "Schema.org JSON-LD",
    ],
    githubUrl: "https://github.com/paulmr2704/portafolio-main",
  },
  {
    slug: "plataforma-ux-salon-belleza",
    featured: false,
    badge: "Caso de Estudio · Google UX Design",
    badgeTone: "emerald",
    category: "Investigación UX, Design Thinking & Prototipado Frontend",
    title: "Plataforma Web de Gestión y Reserva de Citas — Salón de Belleza",
    shortSummary:
      "Desarrollé un proyecto end-to-end aplicando las 5 fases de Design Thinking (Google UX): investigación de usuarios, arquitectura de flujos sin fricción, wireframes Low-Fi, diseño Hi-Fi en Figma y prototipo en React + Vite.",
    challenge:
      "Los clientes enfrentaban alta tasa de abandono al agendar citas por teléfono o mensajería informal debido a falta de visibilidad horaria, precios poco claros y ausencia de historial de servicios.",
    architecture:
      "Estructuré un flujo centrado en el usuario en 4 módulos clave (Descubrimiento de Servicios, Reserva Guiada en 3 pasos por fecha/hora/estilista, Catálogo Visual de Trabajos y Panel de Citas del Cliente), validándolo con pruebas de usabilidad antes de construirlo en React y Vite.",
    impact:
      "Logré reducir los pasos cognitivos en el flujo de reserva, con una jerarquía visual accesible y una base de componentes reutilizables lista para integración backend.",
    metrics: [
      { label: "Metodología", value: "Design Thinking (5 fases)" },
      { label: "Vistas Clave", value: "4 Flujos Hi-Fi" },
      { label: "Avance Prototipo", value: "75% Frontend" },
    ],
    highlights: [
      "Realicé empatía y definición mediante arquetipos de usuario, mapas de recorrido (User Journey Maps) e identificación de puntos de dolor.",
      "Iteré desde bocetos rápidos y wireframes de baja fidelidad hasta construir un sistema visual consistente en Figma.",
      "Traduje fielmente el diseño a componentes interactivos en React + Vite con feedback inmediato en cada paso.",
    ],
    technologies: [
      "Google UX Methodology",
      "Figma Hi-Fi",
      "User Research",
      "Wireframing",
      "React",
      "Vite",
    ],
    progress: {
      label: "Prototipo interactivo en desarrollo local",
      percent: 75,
    },
    evidences: [
      {
        id: "inicio",
        tabLabel: "1. Inicio y Servicios",
        title: "Pantalla de Inicio — Catálogo Claro de Servicios Disponibles",
        caption: "Jerarquía visual orientada a selección rápida y transparencia de precios.",
        src: "/images/projects/salon-inicio.png",
        width: 900,
        height: 1600,
      },
      {
        id: "reservar",
        tabLabel: "2. Flujo de Reserva",
        title: "Formulario Guiado — Selección de Fecha, Hora y Especialista",
        caption: "Diseño sin fricción que minimiza errores de entrada y carga cognitiva.",
        src: "/images/projects/salon-reservar.png",
        width: 900,
        height: 1600,
      },
      {
        id: "portafolio",
        tabLabel: "3. Galería de Trabajos",
        title: "Portafolio Visual — Evidencia Social y Resultados",
        caption: "Construcción de confianza previa a la conversión de la cita.",
        src: "/images/projects/salon-portafolio.png",
        width: 900,
        height: 1600,
      },
      {
        id: "perfil",
        tabLabel: "4. Panel del Cliente",
        title: "Perfil de Usuario — Gestión Autónoma de Citas Agendadas",
        caption: "Control claro de próximas reservas, estado e historial personal.",
        src: "/images/projects/salon-perfil.png",
        width: 900,
        height: 1600,
      },
    ],
  },
  {
    slug: "anchorpoint-nfl-big-data-bowl",
    featured: false,
    badge: "Kaggle · NFL Big Data Bowl 2027",
    badgeTone: "amber",
    category: "Data Science, Biomecánica Deportiva & Modelado Estadístico",
    title: "AnchorPoint – Latencia Lateral y Apalancamiento en Linieros IOL (10 Hz)",
    shortSummary:
      "Analicé a 71 linieros ofensivos interiores (Guards y Centers) del NFL Scouting Combine 2023–2025, vinculando cinemática de tracking a 10 Hz con 47,359 jugadas limpias en temporada regular NFL.",
    challenge:
      "Los cronómetros tradicionales omiten hasta el 46.5% de la clase IOL en 3-Cone y no capturan la reactividad lateral en los primeros 0.2 s ni la fuerza de frenado en espacios reducidos.",
    architecture:
      "Construí un pipeline modular en Python (Polars, Pandas, SciPy, Scikit-learn) con filtrado Savitzky-Golay de fase cero (residual de 0.0088 yd), corrección euclidiana de trayectoria, métricas newtonianas propias y validación Empirical Bayes libre de fuga (LOOCV).",
    impact:
      "Logré cobertura del 98.6%–100% en drills posicionales frente a las brechas del cronómetro y demostré estadísticamente que la asimetría bilateral en kick-slide predice mayor presión permitida (r parcial = +0.441, p = 0.0035).",
    metrics: [
      { label: "Cohorte", value: "71 IOL / 54 NFL" },
      { label: "Tracking 10 Hz", value: "3.56M+ Frames" },
      { label: "Hallazgo Clave", value: "r = +0.441 (p=0.0035)" },
    ],
    highlights: [
      "Audité la regularidad temporal del 100.0% a 10 Hz y apliqué una corrección euclidiana que evita sub-reportar 2.5x la distancia en drills de pull.",
      "Implementé segmentación automática de fase lateral pura elevando la linealidad PCA en Mirror a 0.970 ± 0.040 con auditoría psicométrica de repetibilidad.",
      "Validé fuera de muestra (LOOCV) sobre objetivos ajustados por contexto (pppoe_eb, paoe_eb) y definí tipologías de scouting para gerencia deportiva.",
    ],
    technologies: [
      "Python",
      "Polars",
      "Pandas",
      "SciPy",
      "Scikit-learn",
      "Matplotlib",
      "Seaborn",
      "Jupyter",
    ],
    liveUrl: "https://kaggle.com/competitions/nfl-big-data-bowl-2027/writeups/anchorpoint-iol-10hz-combine-nfl",
    liveLabel: "Ver Writeup",
    institution: "Kaggle · NFL Big Data Bowl 2027",
    evidences: [
      {
        id: "coverage",
        tabLabel: "1. Cobertura & Cohorte",
        title: "Brecha de Cobertura: Cronómetro Tradicional vs. Tracking 10 Hz",
        caption: "Embudo desde N = 71 IOL en el Combine hacia n = 54 activos y 47,359 jugadas limpias NFL.",
        src: "/images/projects/anchorpoint-01-coverage.png",
        width: 3625,
        height: 1452,
      },
      {
        id: "newtonian",
        tabLabel: "2. Trazas Newtonianas",
        title: "Segmentación de Fase Lateral y Trazas de Fuerza/Potencia a 10 Hz",
        caption: "Aislamiento de LATERAL_MAIN, fuerza lateral en cambio de dirección y corrección euclidiana.",
        src: "/images/projects/anchorpoint-02-newtonian.png",
        width: 4046,
        height: 1360,
      },
      {
        id: "pass-protection",
        tabLabel: "3. Puente Combine–NFL",
        title: "Física de 10 Hz en el Combine vs. Protección de Pase NFL",
        caption: "Relación entre asimetría bilateral en kick-slide y presión permitida sobre lo esperado (pppoe_eb).",
        src: "/images/projects/anchorpoint-03-pass-protection.png",
        width: 4109,
        height: 1387,
      },
      {
        id: "loocv",
        tabLabel: "4. Validación LOOCV",
        title: "Ganancia Incremental de R² y Validación Cruzada Leave-One-Out",
        caption: "Evaluación transparente de poder predictivo fuera de muestra frente a baselines antropométricos.",
        src: "/images/projects/anchorpoint-04-loocv.png",
        width: 3924,
        height: 1513,
      },
      {
        id: "archetypes",
        tabLabel: "5. Arquetipos Scouting",
        title: "Arquetipos de Linieros IOL y Dossiers de Evaluación",
        caption: "Síntesis multidimensional orientada a toma de decisiones en Draft y oficinas centrales.",
        src: "/images/projects/anchorpoint-05-archetypes.png",
        width: 4255,
        height: 1932,
      },
    ],
  },
  {
    slug: "financiera-sol-peru",
    featured: false,
    badge: "Proyecto Concepto · Fintech & AppSec",
    badgeTone: "emerald",
    category: "Ingeniería Web Fullstack, Fintech & Seguridad API",
    title: "Financiera Sol Perú (Concepto) – Portal Web, Simulador de Créditos & API REST",
    shortSummary:
      "Desarrollé un proyecto conceptual fullstack (no corresponde a una entidad financiera real) que modela un portal institucional con simulador de cuotas en Next.js 16 y una API REST modular en NestJS 12 con PostgreSQL.",
    challenge:
      "Me propuse diseñar desde cero la arquitectura segura de un flujo crediticio simulado con cronogramas transparentes, protegiendo formularios y endpoints frente a bots automatizados, abuso de tasa y exposición de datos KYC.",
    architecture:
      "Implementé un frontend Server-First en Next.js 16 + React 19 + Tailwind CSS con Cloudflare Turnstile y panel /admin, conectado a un backend NestJS 12 que desarrollé (repo web-sol-peru-backend) con módulos de simulador, solicitudes, audit y health, PostgreSQL, Helmet, Throttler y class-validator.",
    impact:
      "Consolidé una demostración técnica end-to-end de un ecosistema fintech simulado con protección antibot, trazabilidad de auditoría y arquitectura modular desacoplada.",
    metrics: [
      { label: "Frontend", value: "Next.js 16 + Turnstile" },
      { label: "Backend", value: "NestJS 12 + Postgres" },
      { label: "Seguridad", value: "Helmet + Throttler" },
    ],
    highlights: [
      "Proyecto práctico/académico (entidad ficticia): diseñé el simulador interactivo de créditos y portafolio de soluciones con diseño responsivo en modo claro controlado.",
      "Protegí la pre-evaluación con Cloudflare Turnstile en frontend y validación estricta de DTOs más rate limiting en NestJS.",
      "Modelé el dominio financiero completo (solicitud, cronograma, evaluación de riesgo, KYC, transacciones y auditoría) en el repositorio backend web-sol-peru-backend.",
    ],
    technologies: [
      "Next.js 16",
      "TypeScript",
      "NestJS 12",
      "PostgreSQL",
      "TypeORM / Prisma",
      "Cloudflare Turnstile",
      "Helmet",
      "Tailwind CSS",
    ],
    githubUrl: "https://github.com/paulmr2704/web-sol-peru-front",
    liveUrl: "https://web-sol-peru-front.vercel.app",
    liveLabel: "Ver Demo",
    institution: "Proyecto Concepto · Entidad Ficticia",
  },
  {
    slug: "fundo-meza-web",
    featured: false,
    badge: "Fullstack & AppSec · Next.js 16",
    badgeTone: "terracotta",
    category: "Ingeniería Web Segura, E-Commerce Agrícola & Base de Datos",
    title: "Fundo Meza – Plataforma Web Comercial, Catálogo & Panel Admin Seguro",
    shortSummary:
      "Desarrollé la aplicación web para nuestro fundo agrícola familiar en Puerto Súngaro (Huánuco, Perú), especializado en caimito amarillo amazónico y cacao fino (0% herbicidas), con vitrina pública y panel administrativo sobre Neon PostgreSQL y Drizzle ORM.",
    challenge:
      "Necesitaba construir una plataforma comercial ágil para envíos directos a Lima junto con un panel privado de administración endurecido contra secuestro de sesión, fuerza bruta y bots.",
    architecture:
      "Implementé Next.js 16.4 App Router separando rutas públicas (public) y privadas (admin) con módulos server-only, esquema tipado en Drizzle ORM + Neon Serverless PostgreSQL, sesiones JWT con jose, hashing seguro, Cloudflare Turnstile, rate limiting, validación Zod y cabeceras HTTP endurecidas.",
    impact:
      "Desplegué una plataforma en producción respaldada por una suite automatizada de pruebas de seguridad que escribí (test-security-suite.mjs), control estricto de privilegios y UI accesible con Radix UI / shadcn.",
    metrics: [
      { label: "Stack Base", value: "Next.js 16 + Drizzle" },
      { label: "Base de Datos", value: "Neon PostgreSQL" },
      { label: "Seguridad", value: "JWT (jose) + Turnstile" },
    ],
    highlights: [
      "Separé la superficie pública de catálogo/pedidos del panel administrativo protegido por autenticación y cookies firmadas.",
      "Integré controles AppSec en núcleo propio: rate-limit.ts, headers.ts, password.ts, session-token.ts y turnstile.ts.",
      "Automaticé la verificación de controles defensivos y flujo de navegación mediante scripts de prueba dedicados.",
    ],
    technologies: [
      "Next.js 16",
      "TypeScript",
      "Drizzle ORM",
      "Neon PostgreSQL",
      "Tailwind CSS v4",
      "Radix UI",
      "Zod",
      "Jose JWT",
    ],
    liveUrl: "https://fundofrutalesmeza.vercel.app",
    institution: "Fundo Meza · Puerto Súngaro, Huánuco",
  },
  {
    slug: "north-pole-ctf-hackfury",
    featured: false,
    badge: "HackFury #12/1,545 · CTF #34/68",
    badgeTone: "slate",
    category: "Ciberseguridad Ofensiva, Cloud, OT/IoT, DFIR & Reversing",
    title: "HackFury (@kairos!) & North Pole CTF 2026 – Ranking Global y Desempeño Solo",
    shortSummary:
      "Posicioné mi cuenta @kairos! en el puesto #12 de 1,545 usuarios en el leaderboard global de HackFury con 13 labs prácticos resueltos en la plataforma, y competí en solitario durante 19 horas en el evento North Pole CTF 24h (Top 7–10 parcial sin pistas y cierre #34 de 68 equipos).",
    challenge:
      "Busqué poner a prueba mis habilidades prácticas en escenarios multidisciplinarios reales (Kubernetes, Firmware, OT/Modbus, AI Security, DFIR y Reversing) y afrontar en solitario (FURY.sh) un CTF internacional de 24 horas diseñado para equipos de 2 a 5 integrantes.",
    architecture:
      "Combiné práctica continua en HackFury resolviendo 13 labs independientes (Kube Audit, Firmware Autopsy, Modbus Mayhem, Prompt Heist, Hunter's Log, Vault Jar, Shell History) con triaje forense ágil, reversing y explotación web durante la competencia North Pole CTF.",
    impact:
      "Alcancé el Top 1% en la plataforma HackFury (#12 / 1,545 · Nivel 6 Squire · 872 XP) y logré mantenerme en el Top 7–10 en vivo (0 hints) durante North Pole CTF 2026, cerrando en el puesto #34 de 68 equipos internacionales (1,242 pts) jugando solo.",
    metrics: [
      { label: "Ranking Plataforma", value: "#12 / 1,545 (13 Labs)" },
      { label: "CTF 24h (En Vivo)", value: "Top 7–10 (0 Hints)" },
      { label: "Cierre CTF Global", value: "#34 de 68 (1,242 pts)" },
    ],
    highlights: [
      "Resolví 13 labs independientes en la plataforma HackFury cubriendo Kubernetes (Kube Audit), OT/ICS (Modbus Mayhem), Firmware IoT (Firmware Autopsy), AI Security (Prompt Heist), DFIR (Shell History, Hunter's Log) y Java Reversing (Vault Jar).",
      "Competí en solitario durante 19 horas continuas en North Pole CTF 2026 frente a 68 equipos internacionales de 2 a 5 jugadores, manteniendo Top 7–10 sin usar pistas en las rondas en vivo.",
      "Cerré oficialmente en mitad superior (#34 / 68 con 1,242 puntos), respaldado por certificado internacional verificable y capturas del leaderboard.",
    ],
    technologies: [
      "CTF & DFIR",
      "Kubernetes Security",
      "Firmware / OT (Modbus)",
      "Reverse Engineering",
      "AI Security",
      "Web Security",
      "OSINT",
    ],
    liveUrl: "https://www.hackfury.com/verify/6a2d00b412e24a4bd8f1a8a7ec28ea9f",
    liveLabel: "Verificar Certificado",
    institution: "HackFury & CyberDune (@kairos!)",
    evidences: [
      {
        id: "profile",
        tabLabel: "1. Perfil (#12 / 1,545)",
        title: "Mi Perfil Global en HackFury (@kairos!) — Puesto #12 de 1,545 y 13 Labs Resueltos",
        caption: "Leaderboard general de la plataforma (872 XP · Nivel 6 Squire) y listado de labs técnicos que resolví.",
        src: "/images/projects/hackfury-01-profile-v2.jpg",
        width: 1917,
        height: 877,
      },
      {
        id: "ctf-live",
        tabLabel: "2. CTF En Vivo (Top 7)",
        title: "North Pole CTF 2026 — Scoreboard en Vivo en Puesto #7 (0 Hints)",
        caption: "Mi desempeño individual (FURY.sh · MVP kairos!) con 688 pts y 0 pistas consumidas.",
        src: "/images/projects/hackfury-02-ctf-live-v2.jpg",
        width: 540,
        height: 456,
      },
      {
        id: "ctf-final",
        tabLabel: "3. Cierre (#34 / 68)",
        title: "Scoreboard Final Oficial — Puesto #34 de 68 Equipos Internacionales",
        caption: "Mi cierre con 1,242 puntos tras 19 horas de competencia en solitario.",
        src: "/images/projects/hackfury-03-ctf-final-v2.jpg",
        width: 1917,
        height: 972,
      },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PROJECTS_DATA.find((project) => project.slug === slug);
}

