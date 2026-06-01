export type SectionId =
  | "hero"
  | "quien-soy"
  | "modelo"
  | "pax-gic"
  | "hallazgos"
  | "design-ops"
  | "impacto"
  | "capacidades"
  | "noventa-dias"
  | "cierre";

export interface SectionMeta {
  id: SectionId;
  index: number;
  shortName: string;
  longName: string;
  durationSeconds: number;
}

export const sections: SectionMeta[] = [
  { id: "hero", index: 0, shortName: "Apertura", longName: "Apertura", durationSeconds: 45 },
  { id: "quien-soy", index: 1, shortName: "Quién soy", longName: "Quién soy", durationSeconds: 55 },
  { id: "modelo", index: 2, shortName: "Modelo", longName: "Modelo de trabajo", durationSeconds: 60 },
  { id: "pax-gic", index: 3, shortName: "PAX/GIC", longName: "Evidencia: PAX/GIC", durationSeconds: 120 },
  { id: "hallazgos", index: 4, shortName: "Hallazgos", longName: "Hallazgos clave", durationSeconds: 120 },
  { id: "design-ops", index: 5, shortName: "Design Ops", longName: "Research → Design Ops", durationSeconds: 60 },
  { id: "impacto", index: 6, shortName: "Impacto", longName: "Impacto", durationSeconds: 60 },
  { id: "capacidades", index: 7, shortName: "Capacidades", longName: "Capacidades del equipo", durationSeconds: 90 },
  { id: "noventa-dias", index: 8, shortName: "90 días", longName: "Primeros 90 días", durationSeconds: 60 },
  { id: "cierre", index: 9, shortName: "Cierre", longName: "Cierre", durationSeconds: 40 },
];

export const totalDuration = sections.reduce((acc, s) => acc + s.durationSeconds, 0);

// ─── Hero ───────────────────────────────────────────────────────────────
export const hero = {
  eyebrow: "Panel · Product Designer · 2026",
  headline: ["De la evidencia", "al impacto"],
  subheadline: "Conecto investigación, estrategia, interfaz y tecnología.",
  signature: "Alexis Valdez Cortez",
  primaryCta: "Iniciar presentación",
  secondaryCta: "Explorar resumen",
  orbits: [
    { id: "evidencia", label: "Evidencia" },
    { id: "usuario", label: "Usuario" },
    { id: "negocio", label: "Negocio" },
    { id: "tecnologia", label: "Tecnología" },
    { id: "interfaz", label: "Interfaz" },
    { id: "impacto", label: "Impacto" },
  ],
};

// ─── Sección 2 — Quién soy ──────────────────────────────────────────────
export const quienSoy = {
  eyebrow: "Quién soy",
  headline: "Cuatro frentes, un mismo lenguaje.",
  subheadline:
    "Conecto investigación, sistema, negocio e interfaz como un solo movimiento.",
};

export const capabilities = [
  {
    id: "usuario",
    label: "Usuario",
    micro: "Diseño desde el contexto real.",
    angle: 270,
  },
  {
    id: "negocio",
    label: "Negocio",
    micro: "Conecto diseño con impacto.",
    angle: 0,
  },
  {
    id: "tecnologia",
    label: "Tecnología",
    micro: "Traduzco complejidad en producto.",
    angle: 90,
  },
  {
    id: "interfaz",
    label: "Interfaz",
    micro: "Pantallas claras y accionables.",
    angle: 180,
  },
];

// ─── Sección 3 — Modelo de trabajo ──────────────────────────────────────
export const modelo = {
  eyebrow: "Modelo de trabajo",
  headline: ["Evidencia → solución → impacto."],
  subheadline:
    "Product Design cierra el ciclo entre investigación, validación y mejora continua.",
};

export const loopSteps = [
  { id: "discovery", label: "Discovery" },
  { id: "definicion", label: "Definición" },
  { id: "hipotesis", label: "Hipótesis" },
  { id: "prototipo", label: "Prototipo" },
  { id: "validacion", label: "Validación" },
  { id: "iteracion", label: "Iteración" },
  { id: "medicion", label: "Medición" },
  { id: "mejora", label: "Mejora continua" },
];

// ─── Sección 4 — PAX/GIC ────────────────────────────────────────────────
export const paxGic = {
  eyebrow: "Evidencia · PAX/GIC",
  headline: "No era una pantalla rota.",
  subheadline: "Era una experiencia operativa fragmentada.",
  meta: {
    actors: ["Operación", "Asesores", "Gestores", "GIC", "Producto"],
    tools: ["PAX", "SRCC", "Visor de Rutas", "Bitácora"],
    methods: ["Shadowing", "Entrevistas", "Análisis", "Protocolos"],
  },
};

export const evidenceCards = [
  {
    id: "contexto",
    tag: "Contexto",
    title: "Operación distribuida",
    body: "Múltiples actores y herramientas decidiendo en paralelo.",
    detail:
      "Sucursales, asesores, gestores y operación central conviven en un mismo flujo. Las decisiones se toman bajo presión y con información parcial.",
  },
  {
    id: "problema",
    tag: "Problema",
    title: "Fricción más allá de la UI",
    body: "Falla de trazabilidad, calidad de dato y continuidad.",
    detail:
      "El cuello de botella no era visual: era de información, contexto y handoff entre etapas del caso.",
  },
  {
    id: "investigacion",
    tag: "Investigación",
    title: "Levantamiento en campo",
    body: "Sucursal, ruta, PAX, SRCC, Visor, Bitácora y GIC.",
    detail:
      "Combinamos shadowing, entrevistas contextuales, análisis de artefactos y revisión de protocolos de uso.",
  },
  {
    id: "cambio",
    tag: "Cambio",
    title: "De pantallas a capacidades",
    body: "El equipo discute trazabilidad y dato, no botones.",
    detail:
      "Trazabilidad, calidad de dato y contactabilidad pasaron a tratarse como capacidades del producto.",
  },
];

export type PaxCardColor = "electric" | "amber" | "violet" | "green";

export interface PaxCard {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  tags: string[];
  color: PaxCardColor;
  keyword: string;
  detailBody: string;
}

export const paxGicScene = {
  route: ["Sucursal", "Campo", "Sistemas", "Hallazgos", "Backlog"],
  keywords: [
    { word: "CAMPO",     top: "28%",  left: "2%",  delay: 0.3 },
    { word: "HALLAZGOS", top: "6%",   right: "3%", delay: 0.5 },
    { word: "SISTEMAS",  bottom: "30%", left: "16%", delay: 0.4 },
    { word: "BACKLOG",   bottom: "8%",  right: "3%", delay: 0.6 },
  ],
  cards: [
    {
      id: "contexto",
      eyebrow: "Contexto operativo",
      title: "Operación distribuida",
      description: "Múltiples actores decidiendo en paralelo.",
      tags: ["Sucursal", "Campo", "GIC"],
      color: "electric" as PaxCardColor,
      keyword: "CAMPO",
      detailBody:
        "Sucursales, asesores, gestores y operación central conviven en un mismo flujo. Las decisiones se toman bajo presión y con información parcial.",
    },
    {
      id: "investigacion",
      eyebrow: "Levantamiento en campo",
      title: "Evidencia real",
      description: "Observación directa del contexto operativo.",
      tags: ["Shadowing", "SRCC", "Bitácora"],
      color: "amber" as PaxCardColor,
      keyword: "HALLAZGOS",
      detailBody:
        "Combinamos shadowing, entrevistas contextuales, análisis de artefactos y revisión de protocolos de uso.",
    },
    {
      id: "problema",
      eyebrow: "Fricción sistémica",
      title: "Más allá de la UI",
      description: "El problema no vivía solo en la pantalla.",
      tags: ["Dato", "Continuidad", "Handoff"],
      color: "violet" as PaxCardColor,
      keyword: "SISTEMAS",
      detailBody:
        "El cuello de botella no era visual: era de información, contexto y handoff entre etapas del caso.",
    },
    {
      id: "cambio",
      eyebrow: "Cambio de conversación",
      title: "De pantallas a capacidades",
      description: "La conversación evolucionó hacia producto.",
      tags: ["Backlog", "Trazabilidad", "Dato"],
      color: "green" as PaxCardColor,
      keyword: "BACKLOG",
      detailBody:
        "Trazabilidad, calidad de dato y contactabilidad pasaron a tratarse como capacidades del producto.",
    },
  ] as PaxCard[],
};

// ─── Sección 5 — Hallazgos clave ────────────────────────────────────────
export const hallazgos = {
  eyebrow: "Hallazgos",
  headline: "De observación a oportunidad.",
  subheadline:
    "Cuatro hallazgos cambiaron la conversación: de pantallas a capacidades.",
};

export const insights = [
  {
    id: "calidad-dato",
    icon: "data",
    title: "Calidad del dato",
    observation: "El usuario compensa información ambigua con criterio propio.",
    opportunity: "Validar, contextualizar y priorizar antes de actuar.",
  },
  {
    id: "trazabilidad",
    icon: "trace",
    title: "Trazabilidad",
    observation: "El historial vive entre herramientas y depende de personas.",
    opportunity: "Hacer la línea de tiempo del caso un objeto del producto.",
  },
  {
    id: "contactabilidad",
    icon: "signal",
    title: "Contactabilidad",
    observation: "Depende del cuándo, cómo y con qué contexto se contacta.",
    opportunity: "Modelarla como capacidad medible, no como botón.",
  },
  {
    id: "incertidumbre",
    icon: "shield",
    title: "Incertidumbre",
    observation: "Confirmar lo ya cargado antes de avanzar consume tiempo.",
    opportunity: "Señales de confianza, defaults y guías en el flujo.",
  },
];

// ─── Sección 6 — Design Ops ─────────────────────────────────────────────
export const designOps = {
  eyebrow: "Research → Design Ops",
  headline: "Research no terminó en hallazgos.",
  subheadline: "Se convirtió en un sistema de mejora continua.",
};

export const transformationFlow = [
  { id: "hallazgo", label: "Hallazgo" },
  { id: "decision", label: "Decisión" },
  { id: "backlog", label: "Backlog" },
  { id: "validacion", label: "Validación" },
  { id: "evolucion", label: "Evolución" },
];

export const maturityLevels = [
  {
    id: "quick",
    level: "01",
    title: "Quick fixes",
    body: "Reducir fricción inmediata.",
    examples: [
      "Limpieza de jerarquía",
      "Eliminación de pasos redundantes",
      "Microcopy accionable",
    ],
  },
  {
    id: "estructural",
    level: "02",
    title: "Mejoras estructurales",
    body: "Cambios en flujos y componentes.",
    examples: [
      "Rediseño de flujos críticos",
      "Criterios compartidos de dato",
      "Componentes alineados al modelo",
    ],
  },
  {
    id: "continua",
    level: "03",
    title: "Mejora continua",
    body: "Hallazgos en backlog, validación y evolución.",
    examples: [
      "Backlog de oportunidades vivo",
      "Ritmo de validación con usuarios",
      "Documentación que evoluciona",
    ],
  },
];

// ─── Sección 7 — Impacto ────────────────────────────────────────────────
export const impacto = {
  eyebrow: "Impacto",
  headline: "Diseño que mejora decisiones.",
  subheadline:
    "Cuatro dimensiones donde Product Design contribuye con outcomes observables.",
};

export const impactDimensions = [
  {
    id: "usuario-op",
    title: "Usuario operativo",
    metric: "Claridad",
    items: ["Más claridad", "Menos incertidumbre", "Mejor guía"],
  },
  {
    id: "producto",
    title: "Producto",
    metric: "Accionable",
    items: ["Backlog accionable", "Hipótesis claras", "Soluciones contextualizadas"],
  },
  {
    id: "negocio",
    title: "Negocio",
    metric: "Continuidad",
    items: ["Menos retrabajo", "Mejor continuidad", "Decisiones con evidencia"],
  },
  {
    id: "organizacion",
    title: "Organización",
    metric: "Lenguaje común",
    items: ["Alineación", "Lenguaje común", "Cultura de mejora continua"],
  },
];

// ─── Sección 8 — Capacidades del equipo ─────────────────────────────────
export const capacidades = {
  eyebrow: "Capacidades del equipo",
  headline: "Nuevas formas de investigar y decidir.",
  subheadline:
    "IA aplicada, observación estructurada y conversaciones técnicas que ampliaron la visión.",
};

export const flywheelNodes = [
  { id: "ia", label: "IA aplicada" },
  { id: "observacion", label: "Observación" },
  { id: "sintesis", label: "Síntesis" },
  { id: "decision", label: "Decisión" },
  { id: "mejora", label: "Mejora" },
];

export const capabilityBlocks = [
  {
    id: "ia",
    eyebrow: "8A",
    title: "IA aplicada al negocio",
    what: "Capacidad de análisis y síntesis acelerada.",
    changed: "El equipo dejó de ver IA como moda y la usa como herramienta.",
    enables: "Detectar patrones y oportunidades antes invisibles.",
    bullets: ["Análisis", "Síntesis", "Investigación", "Oportunidades"],
  },
  {
    id: "tool",
    eyebrow: "8B",
    title: "Observación estructurada",
    what: "Herramienta para registrar y trazar hallazgos.",
    changed: "La observación dejó de vivir sólo en notas dispersas.",
    enables: "Trazabilidad real del análisis.",
    href: "https://protocolo.torrax.cloud/",
    cta: "Explorar herramienta",
  },
];

export const researchCards = [
  {
    id: "ia-negocio",
    title: "IA aplicada al negocio",
    what: "Mapeo de cómo la IA apoya análisis y síntesis.",
    changed: "Visualizar el rol de IA dentro del producto.",
    href: "https://www.figma.com/design/xX8fnq5WM56QD5zeGbBk4X/UX-Research-TC---PAX?node-id=1952-27941&t=GCy7gXd9tsva6uZx-1",
    cta: "Ver investigación",
  },
  {
    id: "osint",
    title: "OSINT y geolocalización",
    what: "Validación, contexto y riesgo operativo.",
    changed: "Abrió conversaciones nuevas sobre tecnología y proceso.",
    href: "https://www.figma.com/design/xX8fnq5WM56QD5zeGbBk4X/UX-Research-TC---PAX?node-id=4742-5188&t=GCy7gXd9tsva6uZx-1",
    cta: "Ver investigación",
  },
];

// ─── Sección 9 — 90 días ────────────────────────────────────────────────
export const noventaDias = {
  eyebrow: "Primeros 90 días",
  headline: "Diseño visible, medible y conectado.",
  subheadline:
    "Tres fases: diagnosticar, priorizar, validar y escalar.",
};

export const roadmapPhases = [
  {
    id: "diagnosticar",
    range: "0–30",
    title: "Diagnosticar",
    items: ["Mapear flujos", "Detectar fricciones", "Entender stakeholders", "Revisar métricas"],
  },
  {
    id: "priorizar",
    range: "31–60",
    title: "Priorizar",
    items: ["Quick wins", "Capacidades estructurales", "Hipótesis", "Alineación"],
  },
  {
    id: "validar",
    range: "61–90",
    title: "Validar y escalar",
    items: ["Prototipos", "Validación con usuarios", "Documentación viva", "Mejora continua"],
  },
];

// ─── Sección 10 — Cierre ────────────────────────────────────────────────
export const cierre = {
  eyebrow: "Cierre",
  headline: "¿UX/UI o Product Designer?",
  subheadline: "No es una etiqueta. Es alcance, método e impacto.",
  manifesto: ["Convierto evidencia", "en decisiones de producto."],
  ending:
    "Estoy listo para formalizar una forma de trabajo que ya estoy ejerciendo: diseñar producto con evidencia, visión sistémica e impacto.",
  thanks: "Gracias · Continuemos la conversación",
};

export const comparison = {
  uxui: {
    title: "UX/UI Designer",
    items: ["Pantallas", "Usabilidad", "Interfaz"],
  },
  product: {
    title: "Product Designer",
    items: ["Problemas", "Evidencia", "Validación", "Impacto", "Negocio"],
  },
};
