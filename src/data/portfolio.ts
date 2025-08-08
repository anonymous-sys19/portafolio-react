import { Project, Certificate, Skill, Experience } from '../types';

export const personalInfo = {
  name: "Greyvin Mayorga",
  title: "Full-Stack Developer",
  location: "Costa Rica",
  email: "estudiosrg5@gmail.com",
  phone: "+506 6222-8271",
  linkedin: "https://www.linkedin.com/in/greyvin-mayorga-02066a252/",
  github: "https://github.com/anonymous-sys19",
  experience: "3+ años",
  description:
    "Desarrollador Full-Stack apasionado con más de 3 años de experiencia creando aplicaciones web modernas y escalables. Especializado en React, Node.js y tecnologías cloud.",
};

export const skills: Skill[] = [
  { name: "HTML", level: 90, category: "frontend" },
  { name: "CSS", level: 90, category: "frontend" },
  { name: "JavaScript", level: 95, category: "frontend" },
  { name: "React", level: 95, category: "frontend" },
  { name: "TypeScript", level: 90, category: "frontend" },
  { name: "Node.js", level: 90, category: "backend" },
  { name: "Python", level: 85, category: "backend" },
  { name: "Flask", level: 80, category: "backend" },
  { name: "Django", level: 75, category: "backend" },
  { name: "PHP", level: 80, category: "backend" },
  { name: "MySQL", level: 85, category: "database" },
  { name: "PostgreSQL", level: 82, category: "database" },
  { name: "MongoDB", level: 80, category: "database" },
  { name: "Git", level: 92, category: "tools" },
  { name: "Next.js", level: 87, category: "frontend" },
  { name: "Express.js", level: 95, category: "backend" },
  { name: "Bootstrap", level: 85, category: "frontend" },
  { name: "Tailwind CSS", level: 90, category: "frontend" }
];

export const experiences: Experience[] = [
  {
    id: "1",
    company: "Tech Solutions CR",
    position: "Senior Full-Stack Developer",
    startDate: "2023-01",
    description: [
      "Lideré el desarrollo de aplicaciones web usando React y Node.js",
      "Mentoré a desarrolladores junior y revisé código",
      "Optimicé el rendimiento de aplicaciones existentes en un 40%"

    ],
    technologies: ["Reactjs","Nextjs", "Node.js", "PostgreSQL", "Express.js", "Git"]
  },
  {
    id: "2",
    company: "Digital Innovations",
    position: "Full-Stack Developer",
    startDate: "2022-03",
    endDate: "2022-12",
    description: [
      "Desarrollé APIs RESTful robustas con Node.js y Express",
      "Creé interfaces de usuario responsivas con React y TypeScript",
      "Integré sistemas de pago usando Stripe y PayPal",
      "Colaboré en equipo usando metodologías ágiles"
    ],
    technologies: ["React", "TypeScript", "Node.js", "MongoDB", "Stripe"]
  },
  {
    id: "3",
    company: "StartupCR",
    position: "Junior Developer",
    startDate: "2021-06",
    endDate: "2022-03",
    description: [
      "Desarrollé componentes reutilizables en React",
      "Participé en el diseño de bases de datos relacionales",
      "Implementé pruebas unitarias y de integración",
      "Apoyé en el mantenimiento de aplicaciones legacy"
    ],
    technologies: ["React", "JavaScript", "MySQL", "PHP", "Jest"]
  }
];

export const projects: Project[] = [
  {
    id: "1",
    title: "E-commerce Platform",
    description:
      "Plataforma de comercio electrónico completa con panel de administración, gestión de inventario y pasarela de pagos integrada.",
    image:
      "https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800",
    technologies: ["React", "Node.js", "PostgreSQL", "Stripe", "AWS"],
    liveUrl: "https://demo-ecommerce.com",
    githubUrl: "https://github.com/greyvin/ecommerce-platform",
    featured: true,
  },
  {
    id: "2",
    title: "AGENDA YEAR - ORGANIZA TU FUTURO 🚀",
    description:
      "Aplicación de gestión de tareas con colaboración en tiempo real, notificaciones push y sincronización multi-dispositivo.",
    image:
      "https://raw.githubusercontent.com/anonymous-sys19/Agenda-year/main/Imagen%20de%20WhatsApp%202025-02-25%20a%20las%2018.05.21_a79f37a7.jpg?auto=compress&cs=tinysrgb&w=800",
    technologies: ["React", "TypeScript", "Supabase", "Shadcn", "Tailwind"],
    liveUrl: "https://tu-agenda-dev.vercel.app",
    githubUrl: "https://github.com/anonymous-sys19/Agenda-year.git",
    featured: true,
  },
  {
    id: "3",
    title: "Weather Dashboard",
    description:
      "Dashboard meteorológico con pronósticos en tiempo real, mapas interactivos y alertas personalizadas para múltiples ubicaciones.",
    image:
      "https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg?auto=compress&cs=tinysrgb&w=800",
    technologies: ["React", "D3.js", "OpenWeatherMap API", "Tailwind"],
    liveUrl: "https://weather-dashboard-cr.com",
    githubUrl: "https://github.com/greyvin/weather-dashboard",
    featured: false,
  },
  {
    id: "4",
    title: "Restaurant POS System",
    description:
      "Sistema de punto de venta para restaurantes con gestión de mesas, inventario, reportes y integración con delivery apps.",
    image:
      "https://images.pexels.com/photos/67468/pexels-photo-67468.jpeg?auto=compress&cs=tinysrgb&w=800",
    technologies: ["React Native", "Node.js", "MySQL", "Express", "React"],
    githubUrl: "https://github.com/greyvin/restaurant-pos",
    featured: true,
  },
];

export const certificates: Certificate[] = [
  {
    id: "1",
    title: "AWS Certified Solutions Architect",
    issuer: "Amazon Web Services",
    date: "2023-08",
    credentialUrl: "https://aws.amazon.com/certification/",
    image: "https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg?auto=compress&cs=tinysrgb&w=400"
  },
  {
    id: "2",
    title: "MongoDB Certified Developer",
    issuer: "MongoDB Inc.",
    date: "2023-05",
    credentialUrl: "https://university.mongodb.com/",
    image: "https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=400"
  },
  {
    id: "3",
    title: "React Advanced Certification",
    issuer: "Meta",
    date: "2023-02",
    credentialUrl: "https://developers.facebook.com/",
    image: "https://images.pexels.com/photos/270404/pexels-photo-270404.jpeg?auto=compress&cs=tinysrgb&w=400"
  },
  {
    id: "4",
    title: "Node.js Professional Certificate",
    issuer: "OpenJS Foundation",
    date: "2022-11",
    credentialUrl: "https://nodejs.org/",
    image: "https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=400"
  }
];