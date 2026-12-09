import type { JourneyStep } from '@/types/content';

export const journeySteps: JourneyStep[] = [
  {
    icon: '💻',
    title: 'Product Engineer',
    tag: 'Build',
    text: 'Hands-on frontend engineering with React, Next.js and React Native. Shipped responsive web and mobile apps with clean, tested code.',
  },
  {
    icon: '👥',
    title: 'Team Lead',
    tag: 'Lead',
    text: 'Mentored 5 junior developers, ran knowledge-transfer sessions, and drove code reviews and QA cycles for consistent delivery.',
  },
  {
    icon: '📊',
    title: 'Product Analyst',
    tag: 'Analyse',
    text: 'Led requirement gathering and gap analysis across 5 concurrent projects, bridging stakeholders and engineering. CSPO® certified.',
  },
  {
    icon: '🚀',
    title: 'Product Manager',
    tag: 'Outcome-driven',
    text: 'Owning product vision, roadmap and outcomes, with AI-powered products at the centre.',
    isNext: true,
  },
];
