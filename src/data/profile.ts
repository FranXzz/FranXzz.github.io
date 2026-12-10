import type { Lang } from '../i18n/ui';

type L = Record<Lang, string>;

/** Datos personales y enlaces. Cámbialos aquí y se actualizan en todo el sitio. */
export const profile = {
  name: 'Franco Milazzo',
  email: 'franquimilazzo@icloud.com',
  avatar: 'https://avatars.githubusercontent.com/u/165948545?v=4',
  /** Pon la ruta de tu CV (p. ej. '/cv-franco-milazzo.pdf' dentro de public/) para mostrar el botón de descarga. */
  cv: null as L | null,
  social: {
    github: 'https://github.com/FranXzz',
    linkedin: 'https://www.linkedin.com/in/francorubenmilazzo',
    itch: 'https://fraanxzz.itch.io',
  },
};

export interface Experience {
  company: string;
  location?: L;
  role: L;
  start: string; // AAAA-MM
  end: string; // AAAA-MM
  highlights: Record<Lang, string[]>;
}

/** Experiencia. Se ordena sola por fecha de inicio (la más reciente primero). */
export const experience: Experience[] = [
  {
    company: 'MediaMarkt',
    location: { es: 'Santander, España', en: 'Santander, Spain' },
    role: { es: 'Asistente de almacén', en: 'Warehouse Assistant' },
    start: '2025-10',
    end: '2026-01',
    highlights: {
      es: [
        'Gestión y preparación de pedidos en el entorno logístico.',
        'Control de stock y verificación de mercancía mediante sistemas internos.',
        'Coordinación con otros equipos para asegurar tiempos y procesos.',
      ],
      en: [
        'Managed and prepared orders in a logistics environment.',
        'Stock control and goods verification using internal systems.',
        'Coordinated with other teams to meet deadlines and processes.',
      ],
    },
  },
  {
    company: 'Lis Data',
    role: { es: 'Desarrollador de software', en: 'Software Developer' },
    start: '2026-04',
    end: '2026-05',
    highlights: {
      es: [
        'Desarrollo de APIs con Python y FastAPI.',
        'Trabajo con bases de datos PostgreSQL.',
        'Uso de Docker para el entorno de desarrollo y despliegue.',
      ],
      en: [
        'Built APIs with Python and FastAPI.',
        'Worked with PostgreSQL databases.',
        'Used Docker for development and deployment environments.',
      ],
    },
  },
  {
    company: 'Insetec',
    location: { es: 'Astillero, España', en: 'Astillero, Spain' },
    role: { es: 'Desarrollador de software (prácticas FCT)', en: 'Software Developer (internship)' },
    start: '2024-04',
    end: '2024-06',
    highlights: {
      es: [
        'Desarrollo de interfaces gráficas interactivas con JavaFX, mejorando la usabilidad.',
        'Conexión y gestión de bases de datos MySQL, optimizando consultas y reduciendo tiempos de carga.',
        'Creación de prototipos funcionales de videojuegos en Unity (C#).',
        'Uso de GitHub para control de versiones y trabajo colaborativo.',
      ],
      en: [
        'Built interactive JavaFX user interfaces, improving usability.',
        'Connected and managed MySQL databases, optimising queries and reducing load times.',
        'Created working game prototypes in Unity (C#).',
        'Used GitHub for version control and team collaboration.',
      ],
    },
  },
];

export interface Education {
  title: L;
  school: string;
  place?: L;
  years: string;
  /** true muestra la etiqueta «En curso». */
  current?: boolean;
}

export const education: Education[] = [
  {
    title: {
      es: 'Curso Universitario de Formación Permanente de Desarrollo e Industria del Videojuego',
      en: 'University Continuing Education Course in Video Game Development and Industry',
    },
    school: 'PlayStation Talents',
    years: '2026 – 2027',
    current: true,
  },
  {
    title: {
      es: 'Técnico Superior en Desarrollo de Aplicaciones Multiplataforma (DAM)',
      en: 'Higher Technician in Multiplatform Application Development',
    },
    school: 'IES Augusto González de Linares',
    place: { es: 'Santander, España', en: 'Santander, Spain' },
    years: '2022 – 2024',
  },
  {
    title: { es: 'Bachillerato en Economía', en: 'High School Diploma (Economics)' },
    school: 'Instituto Manuel Belgrano',
    place: { es: 'Quilmes, Argentina', en: 'Quilmes, Argentina' },
    years: '2013 – 2019',
  },
];

export interface Course {
  title: L;
  /** Plataforma o centro, si lo sabes (p. ej. 'Udemy'). */
  provider?: string;
  year: string;
}

/** Cursos y formación complementaria, del más reciente al más antiguo. */
export const courses: Course[] = [
  { title: { es: 'Python avanzado', en: 'Advanced Python' }, provider: 'Udemy', year: '2026' },
  { title: { es: 'Desarrollo de APIs con FastAPI', en: 'API development with FastAPI' }, provider: 'Udemy', year: '2026' },
  { title: { es: 'Docker', en: 'Docker' }, provider: 'Udemy', year: '2026' },
];

export const skills: { category: L; items: string[] }[] = [
  { category: { es: 'Lenguajes', en: 'Languages' }, items: ['Java', 'Python', 'C#', 'JavaScript', 'SQL'] },
  { category: { es: 'Frontend', en: 'Frontend' }, items: ['HTML', 'CSS', 'JavaFX'] },
  { category: { es: 'Frameworks y motores', en: 'Frameworks & engines' }, items: ['FastAPI', 'Spring', 'Unity', 'Unreal Engine'] },
  { category: { es: 'Bases de datos', en: 'Databases' }, items: ['PostgreSQL', 'MySQL', 'MongoDB'] },
  {
    category: { es: 'DevOps y metodologías', en: 'DevOps & workflow' },
    items: ['Git', 'GitHub', 'Docker', 'Agile', 'Scrum', 'Kanban'],
  },
  {
    category: { es: 'Sistemas y herramientas', en: 'Systems & tools' },
    items: ['Linux', 'Windows', 'Odoo', 'Photoshop', 'Sony Vegas'],
  },
];

/** Idiomas. */
export const spokenLanguages: { name: L; level: L }[] = [
  { name: { es: 'Español', en: 'Spanish' }, level: { es: 'Nativo', en: 'Native' } },
  { name: { es: 'Inglés', en: 'English' }, level: { es: 'Avanzado (B2)', en: 'Upper-intermediate (B2)' } },
  { name: { es: 'Portugués', en: 'Portuguese' }, level: { es: 'Avanzado', en: 'Advanced' } },
];

export function formatMonth(ym: string, lang: Lang) {
  const [y, m] = ym.split('-').map(Number);
  const s = new Intl.DateTimeFormat(lang === 'es' ? 'es-ES' : 'en-GB', {
    month: 'short',
    year: 'numeric',
  }).format(new Date(Date.UTC(y, m - 1, 1)));
  return s.charAt(0).toUpperCase() + s.slice(1);
}
