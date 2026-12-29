export interface LeaderProfile {
  id: string;
  name: string;
  role: string;
  quote: string;
  bio: string;
  focus: string;
  imageUrl: string;
  imageAlt: string;
}

export const LEADERSHIP_TEAM: LeaderProfile[] = [
  {
    id: 'jahnavi',
    name: 'Ms. I. Jahnavi Sankirtana',
    role: 'Founder & CSO – SkillNiva',
    quote: 'Empowering learners with future-ready skills in the age of AI.',
    bio: 'Leads vision, strategy, and AI-era curriculum direction at SKILLNIVA, and coaches learners across Interview Coach, Communication Skills Trainer, and Placement Trainer programs.',
    focus: 'Vision · Interviews · Communication · Placements',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-29_at_9.00.38_PM_c8ac5193.jpeg',
    imageAlt: 'Ms. I. Jahnavi Sankirtana, Founder & CSO – SkillNiva'
  },
  {
    id: 'ram-mohan-midde',
    name: 'Mr. Ram Mohan Midde',
    role: 'CEO – SkillNiva',
    quote: 'Building Skills, Shaping Futures with SkillNiva.',
    bio: 'Oversees organizational growth, learner operations, and academy partnerships to deliver accessible, high-impact online technical education across all online tracks.',
    focus: 'Operations · Growth · Partnerships',
    imageUrl: '/assets/aistudio/SkillNiva_CEO_Promotional_Profile_Poster_ce76b71c.png',
    imageAlt: 'Mr. Ram Mohan Midde, CEO of SKILLNIVA'
  },
  {
    id: 'jahnavi-alumuri',
    name: 'Ms. Jahnavi Alumuri',
    role: 'CTO – SkillNiva',
    quote: 'Building Smarter Solutions with SkillNiva.',
    bio: 'Leads technical architecture, platform engineering, and hands-on instruction across Python Programming, Frontend, Backend, and Python Full Stack Development.',
    focus: 'Technology · Full Stack · Python',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-29_at_2.37.25_PM_0bed12ed.jpeg',
    imageAlt: 'Ms. Jahnavi Alumuri, CTO – SkillNiva'
  },
  {
    id: 'vasudeva',
    name: 'Mr. Vasudeva',
    role: 'Master Trainer – SkillNiva',
    quote: 'Building Skills, Shaping Futures with SkillNiva.',
    bio: 'Spearheads hands-on online instruction, live coding workshops, and capstone mentoring across programming languages, databases, generative AI, and cybersecurity.',
    focus: 'Live Training · Code Labs · Mentoring',
    imageUrl: '/assets/aistudio/SkillNiva_Master_Trainer_Poster_06675c82.png',
    imageAlt: 'Mr. Vasudeva, Master Trainer at SKILLNIVA'
  }
];
