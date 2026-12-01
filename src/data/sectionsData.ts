export type ActiveSection = 'inicio' | 'enfoque' | 'casos' | 'perfil' | 'contacto';

export interface SectionConfig {
  id: ActiveSection;
  index: string;
  navLabel: string;
  code: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  metricsSnippet: string;
  nextId: ActiveSection;
  nextLabel: string;
  prevId: ActiveSection;
  prevLabel: string;
}

export const SECTIONS_CONFIG: Record<ActiveSection, SectionConfig> = {
  inicio: {
    id: 'inicio',
    index: '00',
    navLabel: 'Inicio',
    code: '// 00_PANORAMA_GENERAL',
    badge: 'Visión & Metodología',
    title: 'Transformación & Digitalización de Servicios',
    subtitle: 'Service Design con Enfoque AI First',
    description: '“Diseño experiencias”, la clave para transformar y digitalizar servicios o descubrir productos optimizando el beneficio para quienes lo usan y el negocio.',
    tags: ['Service Design', 'AI First', 'Discovery', 'Lean Inception', 'Delivery MVP'],
    metricsSnippet: '10+ Años · 5 Casos Reales · 4 Desafíos',
    nextId: 'enfoque',
    nextLabel: '01. Enfoque & Diagnóstico',
    prevId: 'contacto',
    prevLabel: '04. Contacto',
  },
  enfoque: {
    id: 'enfoque',
    index: '01',
    navLabel: 'Enfoque',
    code: '// 01_METODOLOGÍA_Y_DIAGNÓSTICO',
    badge: 'Diagnóstico en Terreno',
    title: 'Diagnóstico Colaborativo & Modelo AS-IS',
    subtitle: 'Articulación con Focal Point y los 4 Desafíos de Servicio',
    description: 'Frente a la incertidumbre, estructura. Diagnóstico en terreno mediante shadowing operativo, entrevistas en profundidad y modelo AS-IS para transformar dolores en oportunidades.',
    tags: ['Focal Point Estratégico', 'Shadowing Operativo', 'Modelo AS-IS', 'Discovery', 'Lean Inception'],
    metricsSnippet: '3 Pilares Clave · 4 Modalidades de Acompañamiento',
    nextId: 'casos',
    nextLabel: '02. Casos de Estudio',
    prevId: 'inicio',
    prevLabel: '00. Inicio',
  },
  casos: {
    id: 'casos',
    index: '02',
    navLabel: 'Casos',
    code: '// 02_PORTAFOLIO_Y_CASOS',
    badge: 'Evidencia & Resultados',
    title: 'Casos de Estudio & Proyectos Clave',
    subtitle: 'Soluciones reales en Banca, Telecomunicaciones y Servicios Críticos',
    description: 'Proyectos documentados de punta a punta: desde la inmersión en terreno y Service Blueprints hasta la arquitectura funcional y métricas ROI de negocio.',
    tags: ['Service Blueprints', 'Customer Journey Mapping', 'Métricas ROI', 'Fintech', 'Telecom'],
    metricsSnippet: '5 Proyectos Documentados · 100% Casos Reales',
    nextId: 'perfil',
    nextLabel: '03. Perfil & Trayectoria',
    prevId: 'enfoque',
    prevLabel: '01. Enfoque',
  },
  perfil: {
    id: 'perfil',
    index: '03',
    navLabel: 'Perfil',
    code: '// 03_COMPETENCIAS_Y_PERFIL',
    badge: 'Trayectoria Profesional',
    title: 'Competencias Técnicas & Trayectoria',
    subtitle: 'Diseñadora de Servicios & Estratega de Experiencias',
    description: 'Más de una década liderando la transformación de servicios digitales en LATAM, facilitando Lean Inception, articulando equipos multidisciplinarios y aplicando AI First.',
    tags: ['Facilitación Lean', 'Arquitectura de Información', 'Research Ops', 'AI Integration'],
    metricsSnippet: '10+ Años de Experiencia · Stack Integral',
    nextId: 'contacto',
    nextLabel: '04. Contacto & Alianzas',
    prevId: 'casos',
    prevLabel: '02. Casos',
  },
  contacto: {
    id: 'contacto',
    index: '04',
    navLabel: 'Contacto',
    code: '// 04_TERMINAL_DE_CONTACTO',
    badge: 'Disponibilidad Inmediata',
    title: 'Inicia un Diagnóstico o Alianza Estratégica',
    subtitle: 'Conversación directa para evaluar tu servicio o proyecto digital',
    description: 'Disponible para liderar diagnósticos estratégicos, product discovery, facilitación de Lean Inception o acompañamiento continuo de delivery.',
    tags: ['misotoar@gmail.com', 'Santiago, Chile', 'Remoto / Global', 'vCard'],
    metricsSnippet: 'Respuesta < 24 Horas · Consultoría Directa',
    nextId: 'inicio',
    nextLabel: '00. Volver a Inicio',
    prevId: 'perfil',
    prevLabel: '03. Perfil',
  },
};

export const SECTIONS_LIST: ActiveSection[] = ['inicio', 'enfoque', 'casos', 'perfil', 'contacto'];
