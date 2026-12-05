import type { AchievementItem, CertificationItem } from '../types/portfolio';

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'oracle-java',
    title: 'Oracle Certified Foundations Associate — Java Certified Foundations Associate',
    issuer: 'Oracle University',
    date: 'July 13, 2026',
    credentialId: '103487150JAVA8OJA',
    certificatePdfUrl: '/Oracle_Java_Foundations_Certificate.pdf',
  },
  {
    id: 'nielit-rpa',
    title: 'Robotic Process Automation (RPA)',
    issuer: 'NIELIT Chennai (Ministry of Electronics and IT) with VIT',
    date: '2025',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'mp-birla',
    title: 'MP Birla Award for Excellence',
    context: 'South Point High School, Kolkata',
    year: '2024',
    badgeText: 'Academic Excellence',
    description:
      'Awarded for sustained academic performance and overall excellence upon graduating Class XII (AISSCE).',
  },
  {
    id: 'hackathons',
    title: 'Three-Time Hackathon Builder',
    context: 'VIT Chennai & National Internal Tracks',
    year: '2025 – 2026',
    badgeText: '3 Hackathons',
    description:
      'Designed and shipped full-stack AI prototypes across Smart India Hackathon 2025 (Internal), SolvaThon, and VITISH 2026 (SIH Internal).',
  },
  {
    id: 'leetcode-milestone',
    title: 'Consistent Algorithmic Problem Solver',
    context: 'LeetCode (Sashank_Pandey009)',
    year: 'Ongoing',
    badgeText: '340+ Baseline · Live Synced',
    description:
      'Maintains disciplined daily problem solving in Java, Python, C++, and SQL covering trees, graphs, dynamic programming, and system fundamentals.',
  },
];
