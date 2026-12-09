import type { Skill, SkillGroup } from '@/types/content';

/** Top marquee row (moves left → right). */
export const productSkills: Skill[] = [
  { icon: '📋', name: 'Requirement Gathering' },
  { icon: '🧩', name: 'User Stories' },
  { icon: '🔍', name: 'Gap Analysis' },
  { icon: '📌', name: 'Product Backlog' },
  { icon: '🔄', name: 'Agile / Scrum' },
  { icon: '✅', name: 'UAT Support' },
  { icon: 'J', name: 'JIRA' },
  { icon: '🎨', name: 'Figma' },
  { icon: '🤝', name: 'Stakeholder Management' },
  { icon: '✨', name: 'Generative AI' },
];

/** Bottom marquee row (moves right → left). */
export const techSkills: Skill[] = [
  { icon: '⚛', name: 'React.js' },
  { icon: '▲', name: 'Next.js' },
  { icon: '📱', name: 'React Native' },
  { icon: 'TS', name: 'TypeScript' },
  { icon: '◆', name: 'GraphQL' },
  { icon: '📡', name: 'REST APIs' },
  { icon: '✉', name: 'Postman' },
  { icon: '🗃', name: 'SQL' },
  { icon: '☕', name: 'Java' },
  { icon: '🧪', name: 'Jest' },
  { icon: '☁', name: 'AWS' },
  { icon: '🐙', name: 'Git & GitHub' },
];

export const skillGroups: SkillGroup[] = [
  {
    icon: '📋',
    title: 'Business Analysis',
    items:
      'Requirement Gathering and Analysis, Business Analysis and Documentation, User Stories, Gap Analysis, Risk Assessment, Wireframe and Prototype Review, UAT Support',
  },
  {
    icon: '📊',
    title: 'Product & Agile',
    items:
      'Agile / Scrum, Product Backlog, Sprint Planning, Stakeholder Management, Cross-Functional Collaboration, Product-Technology Alignment, Incident Resolution',
  },
  { icon: '🔌', title: 'Data & APIs', items: 'SQL, PostgreSQL, MySQL, REST APIs, GraphQL, Postman API Testing' },
  { icon: '🤖', title: 'AI', items: 'Generative AI Integration, AI Use-Case Scoping, AI-Enabled SDLC' },
  { icon: '🛠', title: 'Tools', items: 'JIRA, Figma, Git, GitHub, SonarQube, Payload CMS' },
  {
    icon: '💻',
    title: 'Engineering',
    items:
      'React.js, Next.js, React Native, JavaScript, TypeScript, Java, HTML5, CSS3, SCSS, Redux Toolkit, Jest, AWS, CI/CD',
  },
];
