export interface Project {
  id: string;
  name: string;
  category: string;
  image: string;
  description: string;
  tags: string[];
  challenge: string;
  solution: string;
  results: string[];
  link?: string;
  year?: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  current?: boolean;
  bulletPoints: string[];
  technologies: string[];
}

export interface Skill {
  id: string;
  name: string;
  proficiency: number;
  category: 'strategy' | 'talent' | 'culture' | 'development' | 'operations';
  iconType: string;
}

export interface Testimonial {
  id: string;
  author: string;
  position: string;
  company: string;
  content: string;
  rating: number;
  image: string;
}
