export const HERO_IMG =
  "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=900&h=1100&fit=crop";

export const BRAND = {
  name: "B&C",
  tag: "Odontología",
  phone: "+52 55 4421 8890",
  whatsapp: "+525544218890",
  email: "contacto@bycodontologia.mx",
  address: "Av. Insurgentes Sur 1234, Col. Del Valle, CDMX",
  hours: "Lun–Vie 9:00–20:00 · Sáb 9:00–14:00",
  instagram: "@bycodontologia",
};

export type Servicio = {
  cat: "estetica" | "ortodoncia" | "general" | "implantes";
  icon: string;
  title: string;
  desc: string;
  price: string;
  unit: string;
  featured?: boolean;
};

export const SERVICIOS: Servicio[] = [
  {
    cat: "estetica",
    icon: "✦",
    title: "Carillas de porcelana",
    desc: "Transforma tu sonrisa con carillas ultrafinas. Resultado natural y duradero en 2 visitas.",
    price: "8,500",
    unit: "por pieza",
    featured: true,
  },
  {
    cat: "estetica",
    icon: "☀",
    title: "Blanqueamiento LED",
    desc: "Blanquea hasta 8 tonos en una sola sesión con tecnología de luz fría profesional.",
    price: "3,200",
    unit: "sesión 60 min",
  },
  {
    cat: "ortodoncia",
    icon: "◇",
    title: "Alineadores invisibles",
    desc: "Endereza tus dientes sin brackets. Plan personalizado con escáner 3D incluido.",
    price: "28,500",
    unit: "tratamiento completo",
  },
  {
    cat: "ortodoncia",
    icon: "⊟",
    title: "Brackets estéticos",
    desc: "Brackets de zafiro y cerámica, casi invisibles. Ideal para adolescentes y adultos.",
    price: "18,900",
    unit: "tratamiento completo",
  },
  {
    cat: "general",
    icon: "◐",
    title: "Limpieza profunda",
    desc: "Eliminación de sarro, pulido y fluorización. Tu chequeo semestral esencial.",
    price: "890",
    unit: "sesión 45 min",
  },
  {
    cat: "general",
    icon: "◎",
    title: "Endodoncia",
    desc: "Tratamiento de conducto con microscopio. Salva tu diente sin dolor.",
    price: "4,500",
    unit: "por pieza",
  },
  {
    cat: "implantes",
    icon: "◉",
    title: "Implantes dentales",
    desc: "Implantes de titanio con corona de porcelana. Garantía de por vida del implante.",
    price: "19,800",
    unit: "implante + corona",
    featured: true,
  },
  {
    cat: "implantes",
    icon: "▣",
    title: "Prótesis fija",
    desc: "Puentes y prótesis hechas a medida. Estética y funcionalidad de primer nivel.",
    price: "12,400",
    unit: "por unidad",
  },
  {
    cat: "general",
    icon: "☺",
    title: "Odontopediatría",
    desc: "Consultas especiales para niños en un ambiente amigable y sin miedo.",
    price: "650",
    unit: "consulta",
  },
];

export const FILTROS = [
  { id: "todos", label: "Todos" },
  { id: "general", label: "General" },
  { id: "estetica", label: "Estética" },
  { id: "ortodoncia", label: "Ortodoncia" },
  { id: "implantes", label: "Implantes" },
] as const;

export type FiltroId = (typeof FILTROS)[number]["id"];

export const EQUIPO = [
  {
    name: "Dra. Valentina Ríos",
    role: "Ortodoncia",
    tag: "Fundadora",
    bio: "12 años transformando sonrisas. Especialista en alineadores invisibles.",
    inits: "VR",
    img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=600&h=800&fit=crop&crop=faces",
  },
  {
    name: "Dr. Mateo Herrera",
    role: "Estética dental",
    tag: "Carillas",
    bio: "Maestro en carillas y diseño de sonrisa digital. +800 casos.",
    inits: "MH",
    img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600&h=800&fit=crop&crop=faces",
  },
  {
    name: "Dra. Luna Campos",
    role: "Odontopediatría",
    tag: "Niños",
    bio: "Hace que cada niño ame venir al dentista. 8 años de experiencia.",
    inits: "LC",
    img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&h=800&fit=crop&crop=faces",
  },
  {
    name: "Dr. Iker Molina",
    role: "Implantología",
    tag: "Implantes",
    bio: "Certificado en Suiza. Implantes inmediatos y cirugía guiada 3D.",
    inits: "IM",
    img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=600&h=800&fit=crop&crop=faces",
  },
];

export const CASOS = [
  {
    cat: "Blanqueamiento LED",
    paciente: "María P. · 28 años",
    trat: "1 sesión · 45 min · +7 tonos",
    notas:
      "Manchas por café y vino. Se combinó limpieza profunda previa + blanqueamiento con luz fría LED. Resultado inmediato el mismo día.",
    before:
      "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=1400&h=875&fit=crop&q=80",
    after:
      "https://images.unsplash.com/photo-1581585099522-f3899bfadc7f?w=1400&h=875&fit=crop&q=80",
  },
  {
    cat: "Diseño de sonrisa con carillas",
    paciente: "Juan G. · 34 años",
    trat: "8 carillas de porcelana · 3 visitas",
    notas:
      "Dientes desgastados, separaciones y forma irregular. Diseño digital previo con DSD. Porcelana feldespática hecha a medida en Alemania.",
    before:
      "https://images.unsplash.com/photo-1616391182219-e080b4d1043a?w=1400&h=875&fit=crop&q=80",
    after:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=1400&h=875&fit=crop&q=80",
  },
  {
    cat: "Ortodoncia invisible",
    paciente: "Ana R. · 22 años",
    trat: "Alineadores Invisalign · 14 meses · 28 ajustes",
    notas:
      "Apretamiento anterior y mordida cruzada. Plan virtual 3D con escáner iTero. Revisiones cada 6 semanas y retención nocturna indefinida.",
    before:
      "https://images.unsplash.com/photo-1570554886111-e80fcac6a029?w=1400&h=875&fit=crop&q=80",
    after:
      "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=1400&h=875&fit=crop&q=80",
  },
  {
    cat: "Implantes dentales",
    paciente: "Carlos L. · 56 años",
    trat: "2 implantes + coronas de zirconia · 4 meses",
    notas:
      "Pérdida de molares superiores hace 3 años. Cirugía guiada por tomografía 3D, injerto óseo mínimo y corona definitiva a los 90 días.",
    before:
      "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=1400&h=875&fit=crop&q=80",
    after:
      "https://images.unsplash.com/photo-1588776813677-77aaf5595b83?w=1400&h=875&fit=crop&q=80",
  },
  {
    cat: "Rehabilitación completa",
    paciente: "Laura M. · 48 años",
    trat: "12 coronas + 2 implantes · 6 meses",
    notas:
      "Desgaste severo por bruxismo. Levantamiento de mordida con coronas de cerámica full-contour y férula de descarga nocturna para protección.",
    before:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=1400&h=875&fit=crop&q=80",
    after:
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1400&h=875&fit=crop&q=80",
  },
  {
    cat: "Apertura de espacios",
    paciente: "Sofía T. · 19 años",
    trat: "Brackets estéticos de zafiro · 18 meses",
    notas:
      "Apertura de espacios para caninos incluidos. Tratamiento interdisciplinario con cirujano maxilofacial y ortodoncista. Retenedor fijo inferior.",
    before:
      "https://images.unsplash.com/photo-1571772996211-2f02c9727629?w=1400&h=875&fit=crop&q=80",
    after:
      "https://images.unsplash.com/photo-1598531228433-d9f0cb960816?w=1400&h=875&fit=crop&q=80",
  },
];

export const FAQS = [
  {
    q: "¿Atienden por urgencias?",
    a: "Sí. Tenemos guardia de lunes a domingo de 9 a 22 hs. Llámanos o escríbenos por WhatsApp y te atendemos el mismo día.",
  },
  {
    q: "¿Aceptan seguros dentales?",
    a: "Trabajamos con GNP, AXA, MetLife, BBVA Seguros y varios más. Consulta tu póliza antes de agendar para confirmar cobertura.",
  },
  {
    q: "¿Manejan financiamiento sin intereses?",
    a: "Sí, en todos los tratamientos arriba de $5,000 MXN ofrecemos 3, 6 y 12 meses sin intereses con tarjetas participantes.",
  },
  {
    q: "¿Cuánto dura un tratamiento con alineadores?",
    a: "Depende del caso. Los casos leves se resuelven en 6–9 meses; los más complejos entre 12–18 meses. En la primera cita te damos el plan exacto con escáner 3D.",
  },
  {
    q: "¿La primera consulta es gratis?",
    a: "La valoración estética y de ortodoncia es gratuita. Incluye revisión, diagnóstico y plan de tratamiento personalizado.",
  },
  {
    q: "¿Atienden a niños?",
    a: "Por supuesto. Contamos con la Dra. Luna Campos, especialista en odontopediatría. Trabajamos sin miedo, con técnicas amigables y ambiente divertido.",
  },
];

export const RESENAS = {
  rating: 4.9,
  total: 847,
  avatars: ["MP", "JG", "AR", "CL"],
  cita: "Atención de otro nivel",
};

export const TRUST_BADGES = [
  { icon: "◈", label: "3, 6 y 12 MSI" },
  { icon: "◐", label: "GNP · AXA · MetLife" },
  { icon: "✦", label: "Escáner 3D gratis" },
  { icon: "◉", label: "12 años en CDMX" },
];

export const MARQUEE_ITEMS = [
  "Recomendado por +4,800 pacientes",
  "Certificación ADA · AMO",
  "12 años en CDMX",
  "Tecnología alemana",
  "Garantía de por vida en implantes",
  "Financiamiento sin intereses",
];

export const TESTIMONIOS = [
  {
    inits: "MP",
    nombre: "María Paredes",
    edad: "32 años",
    trat: "Carillas de porcelana · 8 piezas",
    quote:
      "Pasé años escondiendo mi sonrisa. Hoy no me reconozco en las fotos — pero en el mejor sentido. El Dr. Herrera explicó cada paso y el resultado superó lo que imaginé.",
    rating: 5,
    fuente: "Google",
  },
  {
    inits: "JG",
    nombre: "Juan Gutiérrez",
    edad: "41 años",
    trat: "Implantes dentales · 2 piezas",
    quote:
      "Tenía miedo del procedimiento porque había leído horrores. En B&C todo fue guiado, con tomografía 3D y sin dolor. A los 3 meses ya mastico como antes. Inversión que valió cada peso.",
    rating: 5,
    fuente: "Doctoralia",
  },
  {
    inits: "AR",
    nombre: "Ana Rodríguez",
    edad: "24 años",
    trat: "Ortodoncia invisible · 14 meses",
    quote:
      "La Dra. Ríos me dio el plan con escáner 3D desde la primera visita y se cumplió al mes exacto. Además financiamiento a 12 meses sin intereses — invisible para mi trabajo y para mi bolsillo.",
    rating: 5,
    fuente: "Google",
  },
];

// Embed público de Google Maps — sin API key. Cambiar el q= a la dirección real.
export const MAP_EMBED_SRC =
  "https://maps.google.com/maps?q=" +
  encodeURIComponent("Av. Insurgentes Sur 1234, Col. Del Valle, CDMX") +
  "&t=&z=15&ie=UTF8&iwloc=&output=embed";
