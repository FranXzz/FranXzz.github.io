export const languages = { es: 'Español', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'es';

export const ui = {
  es: {
    'meta.title': 'Franco Milazzo · Desarrollador de software',
    'meta.description':
      'Portfolio de Franco Milazzo, desarrollador de software junior en Cantabria (España): Java, Python, FastAPI, bases de datos SQL y videojuegos con Unity.',
    'skip': 'Saltar al contenido',
    'nav.label': 'Navegación principal',
    'nav.about': 'Sobre mí',
    'nav.projects': 'Proyectos',
    'nav.experience': 'Experiencia',
    'nav.skills': 'Habilidades',
    'nav.contact': 'Contacto',
    'lang.switch': 'English',
    'lang.switchLabel': 'Read this page in English',
    'hero.greeting': 'Hola, soy',
    'hero.role': 'Desarrollador de software',
    'hero.tagline':
      'Desarrollo aplicaciones, APIs y videojuegos con Java, Python y Unity, cuidando la experiencia de usuario. Técnico Superior en DAM, abierto a nuevas oportunidades.',
    'hero.location': 'Cantabria, España',
    'hero.available': 'Disponible para trabajar',
    'hero.ctaProjects': 'Ver proyectos',
    'hero.ctaContact': 'Contactar',
    'about.title': 'Sobre mí',
    'about.body': [
      'Soy Franco Milazzo, desarrollador de software en Cantabria. Me especializo en desarrollo de aplicaciones, diseño de videojuegos y gestión de bases de datos, siempre con un fuerte foco en UI/UX.',
      'Disfruto construyendo aplicaciones interactivas y experiencias de juego inmersivas, combinando creatividad y técnica para crear productos fluidos y agradables de usar.',
    ],
    'projects.title': 'Proyectos',
    'projects.intro': 'Una selección de lo que he construido: videojuegos, aplicaciones de escritorio y más.',
    'projects.tech': 'Tecnologías',
    'projects.code': 'Código',
    'projects.demo': 'Jugar',
    'projects.demoApp': 'Demo',
    'projects.video': 'Vídeo',
    'projects.website': 'Web',
    'projects.inProgress': 'En desarrollo',
    'projects.type.game': 'Videojuego',
    'projects.type.app': 'Aplicación',
    'projects.type.web': 'Web',
    'projects.type.tool': 'Herramienta',
    'projects.newTab': '(se abre en una pestaña nueva)',
    'experience.title': 'Experiencia',
    'education.title': 'Formación',
    'education.courses': 'Cursos',
    'education.current': 'En curso',
    'skills.title': 'Habilidades y tecnologías',
    'skills.languages': 'Idiomas',
    'projects.other': 'Otros proyectos',
    'contact.cv': 'Descargar CV',
    'contact.title': 'Hablemos',
    'contact.body':
      '¿Tienes una vacante, un proyecto o simplemente quieres saludar? Escríbeme y te responderé lo antes posible.',
    'contact.email': 'Escríbeme un email',
    'footer.rights': 'Todos los derechos reservados.',
    'footer.source': 'Código fuente',
  },
  en: {
    'meta.title': 'Franco Milazzo · Software Developer',
    'meta.description':
      'Portfolio of Franco Milazzo, a junior software developer based in Cantabria, Spain: Java, Python, FastAPI, SQL databases and Unity games.',
    'skip': 'Skip to content',
    'nav.label': 'Main navigation',
    'nav.about': 'About',
    'nav.projects': 'Projects',
    'nav.experience': 'Experience',
    'nav.skills': 'Skills',
    'nav.contact': 'Contact',
    'lang.switch': 'Español',
    'lang.switchLabel': 'Leer esta página en español',
    'hero.greeting': "Hi, I'm",
    'hero.role': 'Software Developer',
    'hero.tagline':
      'I build applications, APIs and games with Java, Python and Unity, with a focus on user experience. Multiplatform Application Development graduate, open to new opportunities.',
    'hero.location': 'Cantabria, Spain',
    'hero.available': 'Open to work',
    'hero.ctaProjects': 'See projects',
    'hero.ctaContact': 'Get in touch',
    'about.title': 'About me',
    'about.body': [
      "I'm Franco Milazzo, a software developer based in Cantabria, Spain. I specialise in application development, game design and database management, with a strong focus on UI/UX.",
      'I enjoy building interactive applications and immersive games, combining creativity with technical skill to craft smooth, enjoyable products.',
    ],
    'projects.title': 'Projects',
    'projects.intro': "A selection of what I've built: games, desktop applications and more.",
    'projects.tech': 'Technologies',
    'projects.code': 'Code',
    'projects.demo': 'Play',
    'projects.demoApp': 'Demo',
    'projects.video': 'Video',
    'projects.website': 'Website',
    'projects.inProgress': 'In development',
    'projects.type.game': 'Game',
    'projects.type.app': 'Application',
    'projects.type.web': 'Web',
    'projects.type.tool': 'Tool',
    'projects.newTab': '(opens in a new tab)',
    'experience.title': 'Experience',
    'education.title': 'Education',
    'education.courses': 'Courses',
    'education.current': 'In progress',
    'skills.title': 'Skills & technologies',
    'skills.languages': 'Languages',
    'projects.other': 'Other projects',
    'contact.cv': 'Download CV',
    'contact.title': "Let's talk",
    'contact.body':
      "Have a job opening, a project, or just want to say hi? Drop me a line and I'll get back to you as soon as I can.",
    'contact.email': 'Send me an email',
    'footer.rights': 'All rights reserved.',
    'footer.source': 'Source code',
  },
} as const;

export type UIKey = keyof (typeof ui)['es'];

export function useTranslations(lang: Lang) {
  return function t<K extends UIKey>(key: K): (typeof ui)['es'][K] {
    return (ui[lang][key] ?? ui[defaultLang][key]) as (typeof ui)['es'][K];
  };
}

/** Ruta de la home en cada idioma. */
export const homePath: Record<Lang, string> = { es: '/', en: '/en/' };
