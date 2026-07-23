import { Project, Experience, SkillItem, ProjectTypeInfo } from '../types';

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'proj-1',
    title: 'Plataforma E-commerce Enterprise',
    description: 'Sistema completo de gestión comercial con sincronización de inventario en tiempo real, pasarela de pagos integrada y panel de administración avanzado para alta escala.',
    category: 'Fullstack Systems',
    tags: ['React', 'Tailwind CSS', 'Supabase', 'Node.js', 'Stripe'],
    image_url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop',
    live_url: 'https://example.com/ecommerce-enterprise',
    github_url: 'https://github.com/silvanaledezma/ecommerce-enterprise',
    featured: true,
    status: 'Publicado',
    views: 1420,
    created_at: '2024-01-15'
  },
  {
    id: 'proj-2',
    title: 'Dashboard SaaS Financiero',
    description: 'Visualización de datos complejos y gestión de activos para fintech, enfocado en la legibilidad, rendimiento optimizado y gráficos interactivos en tiempo real.',
    category: 'Frontend Architecture',
    tags: ['Next.js', 'Chart.js', 'Tailwind CSS', 'TypeScript'],
    image_url: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1200&auto=format&fit=crop',
    live_url: 'https://example.com/saas-financiero',
    github_url: 'https://github.com/silvanaledezma/saas-financial-dashboard',
    featured: false,
    status: 'Publicado',
    views: 890,
    created_at: '2024-02-10'
  },
  {
    id: 'proj-3',
    title: 'App de Productividad Ágil',
    description: 'Herramienta web y móvil para equipos de desarrollo con notificaciones push, tableros Kanban interactivos y sincronización offline en tiempo real.',
    category: 'Mobile & Web Systems',
    tags: ['React', 'Tailwind CSS', 'Supabase', 'PWA'],
    image_url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop',
    live_url: 'https://example.com/productivity-app',
    github_url: 'https://github.com/silvanaledezma/agile-productivity-app',
    featured: false,
    status: 'Publicado',
    views: 650,
    created_at: '2024-03-05'
  },
  {
    id: 'proj-4',
    title: 'Portfolio Arquitectónico Minimalista',
    description: 'Sitio web de alto rendimiento optimizado para SEO, con transiciones suaves, carga diferida de imágenes ultra-HD y diseño editorial minimalista.',
    category: 'Frontend Architecture',
    tags: ['React', 'Tailwind CSS', 'Framer Motion', 'SEO'],
    image_url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop',
    live_url: 'https://example.com/architectural-portfolio',
    github_url: 'https://github.com/silvanaledezma/minimalist-architecture-portfolio',
    featured: true,
    status: 'Publicado',
    views: 1120,
    created_at: '2024-03-20'
  },
  {
    id: 'proj-5',
    title: 'E-commerce API Gateway & microservicios',
    description: 'Microservicio distribuido en Node.js y Redis con autenticación JWT, rate-limiting y gestión centralizada de pasarelas de pago.',
    category: 'Backend Development',
    tags: ['Node.js', 'Express', 'Redis', 'Supabase', 'Docker'],
    image_url: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1200&auto=format&fit=crop',
    live_url: 'https://example.com/api-gateway',
    github_url: 'https://github.com/silvanaledezma/ecommerce-api-gateway',
    featured: false,
    status: 'Publicado',
    views: 452,
    created_at: '2024-04-12'
  },
  {
    id: 'proj-6',
    title: 'Nexus AI Analytics Engine',
    description: 'Motor analítico asistido por Inteligencia Artificial para resumir reportes de ventas y predecir tendencias de clientes.',
    category: 'AI & Data Engineering',
    tags: ['React', 'TypeScript', 'Gemini API', 'Tailwind CSS'],
    image_url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop',
    live_url: 'https://example.com/nexus-ai-analytics',
    github_url: 'https://github.com/silvanaledezma/nexus-ai-analytics',
    featured: true,
    status: 'Publicado',
    views: 980,
    created_at: '2024-05-01'
  }
];

export const EXPERIENCES: Experience[] = [
  {
    id: 'exp-1',
    period: '2023 - PRESENTE',
    role: 'Desarrolladora Web Full Stack Senior',
    company: 'TechVision Studio',
    description: 'Liderazgo técnico en el desarrollo de aplicaciones web complejas, dashboards analíticos y portales e-commerce de alto rendimiento. Optimización de Core Web Vitals y diseño de arquitecturas de componentes reutilizables.',
    highlights: [
      'Reducción del tiempo de carga inicial en un 45% utilizando carga diferida y bundle splitting.',
      'Implementación de autenticación de usuarios y bases de datos relacionales con Supabase.',
      'Diseño e integración de APIs RESTful escalables con Node.js y Express.'
    ]
  },
  {
    id: 'exp-2',
    period: '2022 - 2023',
    role: 'Frontend & Full Stack Engineer',
    company: 'InnovaCode Agency',
    description: 'Desarrollo integral de plataformas web dinámicas para clientes internacionales en sectores de e-commerce, fintech y SaaS.',
    highlights: [
      'Creación de más de 15 sitios web responsive utilizando React y Tailwind CSS.',
      'Sincronización en tiempo real e integración con pasarelas de pago (Stripe, PayPal).',
      'Colaboración activa con diseñadores UI/UX para implementar sistemas de diseño rigurosos.'
    ]
  },
  {
    id: 'exp-3',
    period: '2021 - 2022',
    role: 'Desarrolladora Web Junior',
    company: 'Digital Spark Lab',
    description: 'Desarrollo de interfaces de usuario modernas, landing pages interactivas y mantenimiento de código frontend con estándares de accesibilidad.',
    highlights: [
      'Maquetación semántica HTML5 / CSS3 / JavaScript con cumplimiento de accesibilidad WCAG AA.',
      'Integración con CMS headless y optimización SEO básica.'
    ]
  }
];

export const SKILL_BARS: SkillItem[] = [
  { name: 'DESARROLLO WEB FULL STACK', level: 95, icon: 'code' },
  { name: 'JAVASCRIPT (ES6+) / TYPESCRIPT', level: 90, icon: 'javascript' },
  { name: 'REACT / NEXT.JS', level: 88, icon: 'token' },
  { name: 'TAILWIND CSS / DISEÑO RESPONSIVE', level: 98, icon: 'style' },
  { name: 'SUPABASE / NODE.JS / BASES DE DATOS', level: 85, icon: 'database' },
  { name: 'DESARROLLO CON IA & PROMPTING', level: 82, icon: 'psychology' }
];

export const PROGRAMMING_LANGUAGES = [
  { name: 'JavaScript (ES6+)', level: 'Avanzado', icon: 'code' },
  { name: 'TypeScript', level: 'Avanzado', icon: 'code_blocks' },
  { name: 'HTML5 Semántico', level: 'Experto', icon: 'html' },
  { name: 'CSS3 / SCSS', level: 'Experto', icon: 'css' },
  { name: 'SQL / PostgreSQL', level: 'Intermedio - Avanzado', icon: 'database' }
];

export const FRAMEWORKS_AND_TOOLS = [
  { name: 'React 18/19', category: 'Frontend', desc: 'Librería principal para SPA y UIs dinámicas' },
  { name: 'Tailwind CSS v4', category: 'Styling', desc: 'Estilizado de alto rendimiento y diseño técnico' },
  { name: 'Supabase', category: 'Backend & DB', desc: 'Bases de datos PostgreSQL, Auth & Realtime' },
  { name: 'Node.js & Express', category: 'Backend', desc: 'Servicios REST API y backend middleware' },
  { name: 'Vite & esbuild', category: 'Build Tool', desc: 'Bundling ultrarrápido y desarrollo fluido' },
  { name: 'Git & GitHub', category: 'Control de versiones', desc: 'Flujos Git, Pull Requests y CI/CD' }
];

export const PROJECT_TYPES: ProjectTypeInfo[] = [
  {
    title: 'Plataformas E-Commerce Enterprise',
    description: 'Catálogos dinámicos, pasarelas de pago, carritos persistentes y paneles de administración de inventario.',
    icon: 'shopping_cart',
    tags: ['React', 'Supabase', 'Stripe', 'Tailwind']
  },
  {
    title: 'Dashboards SaaS & Analíticos',
    description: 'Visualización de datos complejos en tiempo real con gráficos, filtros dinámicos y exportación de reportes.',
    icon: 'analytics',
    tags: ['React', 'Chart.js', 'TypeScript', 'Node.js']
  },
  {
    title: 'Portafolios & Sitios Corporativos SEO',
    description: 'Sitios web de alto rendimiento optimizados para posicionamiento en motores de búsqueda y diseño fluido.',
    icon: 'web',
    tags: ['React', 'SEO', 'Tailwind', 'Performance']
  },
  {
    title: 'Aplicaciones Web e Integraciones con IA',
    description: 'Herramientas interactivas potenciadas por LLMs, motores de recomendación y búsqueda inteligente.',
    icon: 'smart_toy',
    tags: ['React', 'Gemini API', 'REST APIs', 'Supabase']
  }
];
