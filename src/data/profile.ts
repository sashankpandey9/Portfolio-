import type { EducationItem, NavItem } from '../types/portfolio';

export const PERSONAL_PROFILE = {
  name: 'Sashank Sekhar Pandey',
  monogram: 'SSP',
  roleTitle: 'Software Engineer | AI Application Developer | Problem Solver',
  availability: 'Open to Software Engineering Internships',
  headline: 'Building intelligent solutions through code.',
  heroSummary:
    "I'm Sashank Sekhar Pandey, a Computer Software Engineering student at VIT Chennai, passionate about software development, AI-powered applications and solving real-world problems through technology.",
  locationHome: 'Kolkata, West Bengal, India',
  locationStudy: 'Chennai, Tamil Nadu, India',
  email: 'sashankpandey9@gmail.com',
  resumePath: '/Sashank_Sekhar_Pandey_Resume.pdf',
  resumeFilename: 'Sashank_Sekhar_Pandey_Resume.pdf',
  githubUsername: 'sashankpandey9',
  leetcodeUsername: 'Sashank_Pandey009',
  links: {
    github: 'https://github.com/sashankpandey9',
    linkedin: 'https://www.linkedin.com/in/sashank-sekhar-pandey-9067b52b9/',
    leetcode: 'https://leetcode.com/u/Sashank_Pandey009/',
    email: 'mailto:sashankpandey9@gmail.com',
  },
  interests: [
    'Software Engineering',
    'Full-Stack Development',
    'Artificial Intelligence & GenAI',
    'RAG & GraphRAG Systems',
    'Backend Systems',
    'Data Structures & Algorithms',
    'Cloud Computing & DevOps',
  ],
  aboutParagraphs: [
    "I'm currently pursuing an Integrated M.Tech in Computer Software Engineering at Vellore Institute of Technology, Chennai, where I combine strong CS fundamentals with hands-on systems building. Growing up in Kolkata and now studying in Chennai, I enjoy turning ambiguous real-world problems into dependable, well-engineered software.",
    'Much of my recent engineering work sits at the intersection of backend systems and applied AI—architecting Hybrid GraphRAG pipelines, async FastAPI services, and Chrome Manifest V3 extensions in fast-paced hackathons like Smart India Hackathon (Internal), SolvaThon, and VITISH 2026.',
    'Beyond shipping full-stack products, I stay sharp through daily algorithmic problem solving on LeetCode and serve my campus community as Program Representative and Management Executive of the Culture IT Club.',
  ],
} as const;

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    institution: 'Vellore Institute of Technology, Chennai',
    shortName: 'VIT Chennai',
    degree: 'Integrated M.Tech – Computer Software Engineering',
    period: '2024 – 2029 (Expected)',
    scoreLabel: 'CGPA',
    scoreValue: '8.84',
    location: 'Chennai, Tamil Nadu',
  },
  {
    institution: 'South Point High School, Kolkata',
    shortName: 'SPHS Kolkata',
    degree: 'AISSCE (Class XII)',
    period: '2024',
    scoreLabel: 'Honour',
    scoreValue: 'MP Birla Award for Excellence',
    location: 'Kolkata, West Bengal',
  },
];

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];
