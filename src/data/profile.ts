import type { ContactLink, FloatingWord, InfoCard, NavLink, Stat } from '@/types/content';
import { assetPath } from '@/lib/assetPath';

export const profile = {
  firstName: 'Shaik Abdul',
  lastName: 'Bari',
  fullName: 'Shaik Abdul Bari',
  location: 'Hyderabad, India',
  email: 'skabdulbari075@gmail.com',
  phone: '+91 93980 86614',
  phoneHref: '+919398086614',
  linkedin: 'https://www.linkedin.com/in/shaik-abdul-bari-87ba65212',
  github: 'https://github.com/skabdulbari',
  resume: assetPath('/Shaik_Abdul_Bari_Resume.pdf'),
  heroSummary:
    'Product-minded Engineer turned Project Manager with hands-on experience in requirement gathering, sprint delivery, UAT and stakeholder coordination across 5 concurrent client projects. Skilled at turning business needs into clear scope, user stories and delivery plans. Transitioning into Project / Product Management.',
};

/** Roles cycled by the typing effect in the hero. */
export const roles = [
  'Product Analyst',
  'Technical Business Analyst',
  'Product Manager',
  'GenAI & Agentic AI Enthusiast',
  'CSPO® Certified',
];

export const navLinks: NavLink[] = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'My PM Process', href: '#pm-process' },
  { label: 'Case Studies', href: '#case-studies' },
  { label: 'PM Documents', href: '#pm-documents' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
  { label: "Let's Connect", href: '#contact', cta: true },
];

export const heroWords: FloatingWord[] = [
  { text: 'GenAI', top: '14%', left: '6%', delay: '0s' },
  { text: 'LLMs', top: '24%', right: '8%', delay: '-3s' },
  { text: 'Agentic AI', bottom: '20%', left: '10%', delay: '-6s' },
  { text: 'RAG', bottom: '12%', right: '12%', delay: '-9s' },
  { text: 'Prompt Engineering', top: '52%', left: '44%', delay: '-4s' },
];

export const stats: Stat[] = [
  { value: 4, suffix: '+', label: 'Years Experience' },
  { value: 50, suffix: '%', label: 'Less Back-and-Forth' },
  { value: 40, suffix: '%', label: 'Performance Gain' },
  { value: 5, suffix: '+',label: 'Concurrent Projects' },
];

export const aboutParagraphs: string[] = [
  '**Product-minded Engineer turned Project Manager** with hands-on experience in requirement gathering, sprint delivery, UAT and stakeholder coordination across **5 concurrent client projects**. Skilled at turning business needs into clear scope, user stories and delivery plans. Transitioning into **Project / Product Management**.',
  'I turn business needs into scoped deliverables, user stories and testable requirements, backed by hands-on knowledge of REST/GraphQL APIs, SQL and React. I work in Agile/Scrum with engineering, QA and design teams, and have scoped Generative AI features aligned to business goals.',
];

export const aboutChips: string[] = [
  'Requirement Gathering',
  'User Stories',
  'Gap Analysis',
  'Backlog Management',
  'Sprint Planning',
  'Stakeholder Communication',
  'UAT Support',
  'Agile / Scrum',
  'AI Feature Scoping',
  'Jira',
];

export const aboutCards: InfoCard[] = [
 
  {
    icon: '🤖',
    title: 'AI-First Product Management',
    text: 'Airtribe',
    image: assetPath('/badges/airtribe-badge.png'),
    details: ['Started Sep 2026 · In progress'],
    tags: [
      'AI for Product Management',
      'AI Product Strategy',
      'Product Discovery',
      'Workflow Automation',
      'AI Automation',
      'Large Language Models (LLM)',
      'Generative AI',
      'AI/ML',
      'AI Agents',
    ],
  },
  {
    icon: '🏆',
    title: 'Certified Scrum Product Owner (CSPO®)',
    text: 'Scrum Alliance',
    image: assetPath('/badges/cspo-badge.png'),
    details: ['Issued May 2026 · Expires May 2028', 'Credential ID 001831450'],
    link: {
      label: 'Show credential',
      href: 'https://certification.scrumalliance.org/accounts/1831450/certifications/2194187',
    },
  },
   {
    icon: '🎓',
    title: 'B.Tech, Computer Science and Engineering',
    text: 'JNTUH · CMR Institute of Technology, Medchal · 2020 · First Class',
  },
];

export const contactLinks: ContactLink[] = [
  { icon: '✉', label: profile.email, href: `mailto:${profile.email}` },
  { icon: '☎', label: profile.phone, href: `tel:${profile.phoneHref}` },
  { brand: 'linkedin', label: 'LinkedIn', href: profile.linkedin, external: true },
  { brand: 'github', label: 'GitHub', href: profile.github, external: true },
  { label: 'Download Resume', href: profile.resume, external: true, isDownload: true },
];
