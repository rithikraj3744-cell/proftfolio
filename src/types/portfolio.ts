export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  problem: string;
  solution: string;
  technologies: string[];
  keyFeatures: string[];
  image: string;
  githubUrl: string;
  liveUrl: string;
  category: 'AI/ML' | 'Full Stack' | 'Mobile & Web';
  featured?: boolean;
}

export interface SkillCategory {
  category: string;
  description: string;
  skills: {
    name: string;
    level: string; // e.g. "Proficient", "Intermediate", "Advanced"
    percentage: number;
    icon?: string;
  }[];
}

export interface Achievement {
  id: string;
  title: string;
  category: 'Hackathon' | 'Certification' | 'Workshop' | 'Academic' | 'Coding';
  organization: string;
  date: string;
  description: string;
  badgeText: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  field: string;
  period: string;
  status: string;
  grade: string;
  highlights: string[];
  isCurrent?: boolean;
}

export interface CodingStats {
  leetcode: {
    username: string;
    ranking: string;
    totalSolved: number;
    easy: number;
    medium: number;
    hard: number;
    acceptanceRate: string;
  };
  github: {
    username: string;
    totalRepos: number;
    contributionsThisYear: number;
    starsEarned: number;
    topLanguages: string[];
  };
}
