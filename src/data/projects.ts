import type { Project } from '@/types/content';

export const projects: Project[] = [
  {
    title: 'Billing Management System ERP',
    badge: 'Web · ERP',
    stack: 'Next.js · PrimeReact · GraphQL · Apollo Server',
    description:
      'Gathered complex requirements for employee data, timesheets, attendance, project tracking, billing and accounts, aligning HR, finance and operations teams. Translated multi-domain needs into a unified ERP backlog with stakeholder sign-off, and specified GraphQL subscriptions to solve the real-time data synchronisation gap across modules.',
  },
  {
    title: 'AI Workflow Automation Platform',
    badge: 'Web · Generative AI',
    stack: 'React.js · Material UI · Redux Toolkit · GenAI · WebSocket',
    description:
      'AI-powered workflow automation platform. Mapped user journeys, defined conversational interface requirements and scoped AI assistant feature boundaries against business goals. Specified real-time streaming over WebSocket to deliver instant AI responses.',
  },
  {
    title: 'Diagnostics Patient Portal',
    badge: 'Healthcare · Web',
    stack: 'ReactJS · Redux Toolkit · Material UI · Jest · HTML · SASS',
    description:
      'Responsive patient portal with RESTful API integration for blood sample collection, lab test processing and report sharing. Added activity tracking, visual dashboards, real-time slot availability and payment processing. Cross-browser testing and optimisation cut page load time by **30%**.',
  },
  {
    title: 'Headless CMS Content Platform',
    badge: 'Web, Android & iOS',
    stack: 'Next.js · Payload CMS (Headless) · Node.js · REST APIs',
    description:
      'Scalable full-stack application using Payload CMS as a headless backend. Built an admin panel to control fields and blog content without code deployment, with role-based authentication, content versioning and a secure API architecture. Reached **85% code coverage** with Jest and Enzyme.',
  },
  {
    title: 'Chronic Condition Patient App',
    badge: 'Healthcare · Android & iOS',
    stack: 'React Native',
    description:
      'Cross-platform mobile app for patients with Chronic Inflammatory Demyelinating Polyneuropathy. Implemented the TUG test, step count tracking, disease history, surveys, FAQs and medication reminders.',
  },
];
