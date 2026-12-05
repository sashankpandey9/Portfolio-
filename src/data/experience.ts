import type { ExperienceItem } from '../types/portfolio';

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'program-rep',
    role: 'Program Representative',
    organization: 'Vellore Institute of Technology, Chennai',
    location: 'Chennai, Tamil Nadu',
    period: 'August 2024 – September 2026',
    type: 'leadership',
    highlights: [
      'Acted as the primary communication bridge between the Integrated M.Tech CSE student cohort and faculty.',
      'Collected, synthesized, and raised student academic and logistical concerns in formal review meetings.',
      'Supported coordination of academic schedules, curriculum feedback, and departmental administrative activities.',
    ],
  },
  {
    id: 'culture-it',
    role: 'Management Executive',
    organization: 'Culture IT Club, VIT Chennai',
    location: 'Chennai, Tamil Nadu',
    period: '2025 – Present',
    type: 'club',
    highlights: [
      'Planned and executed technical and cultural campus events from ideation through post-event wrap-up.',
      'Collaborated with cross-functional student teams across design, outreach, logistics, and technical operations.',
      'Contributed to campus-wide event promotion, participant onboarding, and smooth on-ground execution.',
    ],
  },
  {
    id: 'isro-volunteer',
    role: "Student Volunteer – 75 Students' Satellites Mission",
    organization: 'Indian Space Research Organisation (ISRO)',
    location: 'Bengaluru, Karnataka',
    period: '2022',
    type: 'technical',
    highlights: [
      'Represented the school technical team at ISRO, gaining direct exposure to space technology and nano-satellite engineering.',
      'Worked alongside a technical team on satellite hardware fundamentals including PCB design, subsystem integration, and communication modules.',
    ],
  },
];
