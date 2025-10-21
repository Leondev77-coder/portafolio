export type Tech = 'React' | 'Node.js' | 'Python' | 'MongoDB' | 'PostgreSQL' | 'Git' | 'Express' | 'Chart.js' | 'Service Workers' | 'Vue.js' | 'Socket.io' | 'Redis' | 'Docker' | 'Next.js' | 'FastAPI' | 'TensorFlow' | 'Stripe API' | 'AWS S3' | 'GraphQL' | 'Apollo' | 'Elasticsearch' | 'Heroku' | 'Angular' | 'MySQL' | 'WebRTC' | 'Twilio API' | 'JWT Auth';

export type Project = {
  id: string;
  title: {
    en: string;
    es: string;
  };
  description: {
    en: string;
    es: string;
  };
  technologies: Tech[];
  link: string;
  image: string;
  isAIRelated?: boolean;
};

export const projects: Project[] = [
  {
    id: 'ecotracker',
    title: {
      en: "EcoTracker - Sustainability App",
      es: "EcoTracker - App de Sostenibilidad",
    },
    description: {
      en: "Progressive Web App (PWA) that helps users track their daily carbon footprint. Includes gamification with achievements and community challenges. Implements interactive charts with Chart.js and push notification system.",
      es: "Aplicación web progresiva (PWA) que ayuda a los usuarios a rastrear su huella de carbono diaria. Incluye gamificación con logros y desafíos comunitarios. Implementa gráficos interactivos con Chart.js y sistema de notificaciones push.",
    },
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Chart.js', 'Service Workers'],
    link: "https://ecotracker-demo.com",
    image: "ecotracker",
  },
  {
    id: 'taskmaster',
    title: {
      en: "TaskMaster Pro - Collaborative Task Manager",
      es: "TaskMaster Pro - Gestor de Tareas Colaborativo",
    },
    description: {
      en: "Project management platform with real-time Kanban boards. Allows team collaboration with instant updates via WebSockets, task assignment, comments, and a role-based permission system.",
      es: "Plataforma de gestión de proyectos con tableros Kanban en tiempo real. Permite colaboración en equipo con actualizaciones instantáneas mediante WebSockets, asignación de tareas, comentarios y sistema de permisos por roles.",
    },
    technologies: ['Vue.js', 'Socket.io', 'Node.js', 'PostgreSQL', 'Redis', 'Docker'],
    link: "https://taskmaster-pro.com",
    image: "taskmaster",
  },
  {
    id: 'smartshop',
    title: {
      en: "SmartShop - E-commerce with AI",
      es: "SmartShop - E-commerce con IA",
    },
    description: {
      en: "Online store with a personalized recommendation system using machine learning. Integrates Stripe payment gateway, persistent cart, advanced search with filters, and a complete admin panel with real-time analytics.",
      es: "Tienda online con sistema de recomendaciones personalizado usando machine learning. Integra pasarela de pagos Stripe, carrito persistente, búsqueda avanzada con filtros y panel de administración completo con analytics en tiempo real.",
    },
    technologies: ['Next.js', 'Python', 'FastAPI', 'TensorFlow', 'Stripe API', 'PostgreSQL', 'AWS S3'],
    link: "https://smartshop-ai.com",
    image: "smartshop",
    isAIRelated: true,
  },
  {
    id: 'devconnect',
    title: {
      en: "DevConnect - Social Network for Programmers",
      es: "DevConnect - Red Social para Programadores",
    },
    description: {
      en: "Specialized social platform where developers share code, solve problems, and collaborate on open source projects. Includes an integrated code editor with syntax highlighting, a reputation system, and thematic forums.",
      es: "Plataforma social especializada donde desarrolladores comparten código, resuelven dudas y colaboran en proyectos open source. Incluye editor de código integrado con syntax highlighting, sistema de reputación y foros temáticos.",
    },
    technologies: ['React', 'GraphQL', 'Apollo', 'Node.js', 'MongoDB', 'Elasticsearch', 'Heroku'],
    link: "https://devconnect-network.com",
    image: "devconnect",
  },
  {
    id: 'healthsync',
    title: {
      en: "HealthSync - Medical Management System",
      es: "HealthSync - Sistema de Gestión Médica",
    },
    description: {
      en: "Web application for clinics that manages appointments, medical records, electronic prescriptions, and telemedicine. Complies with HIPAA security standards, includes integrated video conferencing, and an automatic reminder system via email/SMS.",
      es: "Aplicación web para clínicas que gestiona citas, historiales médicos, recetas electrónicas y telemedicina. Cumple con estándares HIPAA de seguridad, incluye videoconferencia integrada y sistema de recordatorios automáticos vía email/SMS.",
    },
    technologies: ['Angular', 'Node.js', 'Express', 'MySQL', 'WebRTC', 'Twilio API', 'JWT Auth'],
    link: "https://healthsync-medical.com",
    image: "healthsync",
  },
];
