import { Project, Skill, Experience } from '../types';

export const skills: Skill[] = [
  // Frontend
  { name: 'React', category: 'frontend' },
  { name: 'Angular', category: 'frontend' },
  { name: 'TypeScript', category: 'frontend' },
  { name: 'JavaScript', category: 'frontend' },
  { name: 'Ant Design', category: 'frontend' },
  { name: 'HTML/CSS', category: 'frontend' },
  
  // Backend
  { name: 'Node.js', category: 'backend' },
  { name: 'Express', category: 'backend' },
  { name: 'NestJS', category: 'backend' },
  { name: 'Go (Golang)', category: 'backend' },
  
  // Databases
  { name: 'PostgreSQL', category: 'database' },
  { name: 'Oracle', category: 'database' },
  { name: 'MongoDB', category: 'database' },
  
  // Architecture
  { name: 'Arquitectura Hexagonal', category: 'architecture' },
  { name: 'Vertical Slice', category: 'architecture' },
  { name: 'Clean Architecture', category: 'architecture' },
];

export const skillCategories = {
  frontend: {
    title: 'Frontend',
    icon: '💻',
    description: 'Desarrollo de interfaces de usuario con buenas prácticas',
  },
  backend: {
    title: 'Backend',
    icon: '⚙️',
    description: 'APIs robustas y escalables',
  },
  database: {
    title: 'Bases de Datos',
    icon: '🗄️',
    description: 'Gestión eficiente de datos',
  },
  architecture: {
    title: 'Arquitectura',
    icon: '🏗️',
    description: 'Diseño de sistemas escalables y mantenibles',
  },
};

export const projects: Project[] = [
  // Agregar proyectos personales aquí
  // Ejemplo:
  // {
  //   id: '1',
  //   title: 'Proyecto Ejemplo',
  //   description: 'Descripción del proyecto',
  //   technologies: ['React', 'Node.js', 'PostgreSQL'],
  //   githubUrl: 'https://github.com/usuario/proyecto',
  //   demoUrl: 'https://demo.com',
  // },
];

export const experiences: Experience[] = [
  {
    id: '1',
    title: 'Desarrollador de back-end',
    company: 'Devitech',
    period: 'Septiembre 2021 - Presente',
    description: 'Desarrollo de soluciones backend escalables utilizando arquitectura hexagonal con vertical slice. Implementación de APIs robustas con Node.js, Express, NestJS y Go.',
    technologies: ['Node.js', 'Express', 'NestJS', 'Go', 'PostgreSQL', 'MongoDB', 'Arquitectura Hexagonal'],
  },
  {
    id: '2',
    title: 'Ingeniero de desarrollo de software',
    company: 'TRANSPORTES SANCHEZ POLO S.A.',
    period: 'Junio 2019 - Septiembre 2021',
    description: 'Desarrollo de software para sistemas de transporte. Implementación de soluciones backend y frontend con buenas prácticas de desarrollo.',
    technologies: ['Node.js', 'React', 'PostgreSQL', 'Oracle'],
  },
  {
    id: '3',
    title: 'Ingeniero de desarrollo de software',
    company: 'KOROZO COMPANY S.A.S',
    period: 'Marzo 2019 - Junio 2019',
    description: 'Desarrollo de aplicaciones web y sistemas de gestión empresarial.',
    technologies: ['Node.js', 'React', 'PostgreSQL'],
  },
  {
    id: '4',
    title: 'Ingeniero de desarrollo de software',
    company: 'HORBATH TECHNOLOGIES S.A.S.',
    period: 'Mayo 2018 - Febrero 2019',
    description: 'Desarrollo de software empresarial y soluciones tecnológicas personalizadas.',
    technologies: ['Node.js', 'Angular', 'MongoDB'],
  },
  {
    id: '5',
    title: 'Ingeniero de sistemas practicante',
    company: 'Clínica de la Costa',
    period: 'Enero 2018 - Mayo 2018',
    description: 'Práctica profesional en desarrollo de sistemas de información para el sector salud.',
    technologies: ['JavaScript', 'HTML/CSS', 'Bases de Datos'],
  },
];

export const personalInfo = {
  name: 'Anthony Ortiz',
  title: 'Ingeniero de Software',
  experience: '6+ años',
  description: 'Desarrollador de software apasionado por crear soluciones tecnológicas eficientes y escalables. Mi experiencia abarca tanto el desarrollo backend como frontend, siempre siguiendo las mejores prácticas y patrones de diseño modernos.',
  detailedDescription: 'En mis desarrollos backend, implemento arquitectura hexagonal con vertical slice para mantener un código limpio, mantenible y desacoplado. En el frontend, me especializo en React y Angular, organizando el código siguiendo los principios de Atomic Design para una estructura modular y reutilizable.',
};

