export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  demoUrl?: string;
  imageUrl?: string;
}

export interface Skill {
  name: string;
  category: 'frontend' | 'backend' | 'database' | 'architecture';
}

export interface Experience {
  id: string;
  title: string;
  company?: string;
  period: string;
  description: string;
  technologies?: string[];
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

