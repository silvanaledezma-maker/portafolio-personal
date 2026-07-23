export interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  image_url: string;
  live_url?: string;
  github_url?: string;
  featured?: boolean;
  status: 'Publicado' | 'Borrador';
  views: number;
  created_at?: string;
}

export interface Experience {
  id: string;
  period: string;
  role: string;
  company: string;
  description: string;
  highlights: string[];
}

export interface SkillItem {
  name: string;
  level: number; // 0 - 100
  icon?: string;
}

export interface SkillGroup {
  category: string;
  skills: SkillItem[];
}

export interface ProjectTypeInfo {
  title: string;
  description: string;
  icon: string;
  tags: string[];
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  created_at: string;
}

export interface UserSession {
  email: string;
  isAuthenticated: boolean;
  role: 'admin' | 'guest';
}
