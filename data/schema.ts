export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  status: 'live' | 'wip' | 'archived';
  url?: string;
  githubUrl?: string;
  accentColor: string;
  year: number;
}

export interface Writing {
  id: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  readingTime: string;
  tags: string[];
  url?: string;
  platform?: 'medium' | 'devto' | 'personal' | 'hashnode';
}

export interface OtherWork {
  id: string;
  title: string;
  category: 'talk' | 'open-source' | 'contribution' | 'tool' | 'side-project';
  description: string;
  url?: string;
  year: number;
}

export interface StackItem {
  name: string;
  category: 'language' | 'framework' | 'devops' | 'cloud' | 'database' | 'tool';
  proficiency: 'expert' | 'proficient' | 'familiar';
  iconSlug: string;
}
