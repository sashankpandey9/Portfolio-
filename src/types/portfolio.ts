export interface NavItem {
  id: string;
  label: string;
}

export interface EducationItem {
  institution: string;
  shortName: string;
  degree: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
  location: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  iconName: 'code' | 'globe' | 'database' | 'brain' | 'cpu' | 'wrench';
  items: string[];
}

export type ProjectVisualType = 'nirmansetu' | 'floatchat' | 'ecoaudit' | 'eqwell';

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  eventOrContext: string;
  ownershipLabel: string;
  isCollaborativeFork?: boolean;
  forkSourceLabel?: string;
  description: string;
  problemSolved: string;
  contributions: string[];
  stack: string[];
  githubUrl?: string;
  liveUrl?: string;
  visualType: ProjectVisualType;
  featured: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  type: 'leadership' | 'club' | 'technical';
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  certificatePdfUrl?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  context: string;
  year: string;
  description: string;
  badgeText: string;
}

export interface GitHubUser {
  login: string;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  homepage: string | null;
  description: string | null;
  fork: boolean;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  pushed_at: string;
}

export interface LeetCodeStats {
  username: string;
  profile: {
    realName: string | null;
    ranking: number | null;
    school: string | null;
    countryName: string | null;
  };
  submitStats: {
    acSubmissionNum: Array<{
      difficulty: 'All' | 'Easy' | 'Medium' | 'Hard';
      count: number;
      submissions: number;
    }>;
  };
  badges: Array<{
    id: string;
    displayName: string;
    icon: string;
    creationDate: string;
  }>;
  languageProblemCount: Array<{
    languageName: string;
    problemsSolved: number;
  }>;
  userCalendar: {
    streak: number;
    totalActiveDays: number;
  } | null;
}
