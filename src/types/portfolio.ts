export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  fullDescription: string;
  category: 'ml' | 'fullstack' | 'frontend' | 'backend';
  tags: string[];
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  featured: boolean;
  metrics: { label: string; value: string }[];
  keyFeatures: string[];
  architectureOverview?: string;
  codeSnippet?: {
    filename: string;
    language: string;
    code: string;
  };
}

export interface SkillItem {
  name: string;
  category: 'languages' | 'frontend' | 'backend' | 'databases' | 'aiml' | 'tools';
  proficiency: number; // 0 to 100
  experienceLevel: 'Advanced' | 'Proficient' | 'Familiar';
  iconName: string;
  highlight?: boolean;
}

export interface EducationMilestone {
  institution: string;
  degree: string;
  period: string;
  status: string;
  isCurrent?: boolean;
  grade: string;
  gradeSubtext?: string;
  points: string[];
  tags: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  duration: string;
  cgpa: string;
  details: string[];
  coursework: string[];
}

export interface StatItem {
  label: string;
  value: string;
  subtext: string;
}

