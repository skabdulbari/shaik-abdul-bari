import type { PmPhase, PmPhaseTag } from '@/types/content';

export const pmProcessIntro = 'From idea to handover, this is how I plan, track and deliver software projects.';

export const pmTagLabels: Record<PmPhaseTag, string> = {
  'hands-on': 'Hands-on experience',
  learned: 'Learned and practiced',
};

export const pmLegend =
  'Hands-on = from my work experience. Learned and practiced = from my PM training, case studies and sample documents.';

export const pmPhases: PmPhase[] = [
  {
    name: 'Initiate',
    tag: 'learned',
    whatIDo: 'Understand the business problem, identify stakeholders, check feasibility, define success.',
    documents: ['Business case', 'Stakeholder list', 'Project charter'],
    workWith: 'Sponsor, business owners',
  },
  {
    name: 'Requirements',
    tag: 'hands-on',
    whatIDo:
      'Run client sessions, turn vague needs into scoped deliverables and user stories, run gap analysis before development.',
    documents: ['BRD', 'PRD', 'FRD', 'User stories with acceptance criteria'],
    workWith: 'Clients, Product, BA, Developers',
  },
  {
    name: 'Plan',
    tag: 'learned',
    whatIDo:
      'Break work into tasks, estimate, set milestones, map dependencies, build the risk register, agree the plan.',
    documents: ['WBS', 'Timeline', 'Risk register', 'RACI', 'Communication plan'],
    workWith: 'Tech lead, QA lead, Product',
  },
  {
    name: 'Design',
    tag: 'hands-on',
    whatIDo:
      'Review wireframes and Figma prototypes, give feasibility input, flag UX gaps early, check API and data contracts.',
    documents: ['Wireframes review notes', 'Design sign-off', 'API contract checks'],
    workWith: 'UI/UX, Product, Developers',
  },
  {
    name: 'Build',
    tag: 'hands-on',
    whatIDo:
      'Sprint planning, daily stand-ups, retrospectives, backlog grooming, remove blockers, scope trade-off decisions.',
    documents: ['Sprint backlog', 'Sprint goals', 'Burndown', 'Retro notes'],
    workWith: 'Developers, Product Owner, QA',
  },
  {
    name: 'Test',
    tag: 'hands-on',
    whatIDo: 'Support QA and UAT cycles, triage bugs by severity and priority, confirm acceptance criteria are met.',
    documents: ['Test cases', 'Bug reports', 'UAT plan', 'Sign-off'],
    workWith: 'QA, Business users, Developers',
  },
  {
    name: 'Release',
    tag: 'learned',
    whatIDo:
      'Plan the release, run the go/no-go check, prepare rollback, communicate the launch, plan go-to-market and training.',
    documents: ['Release plan', 'Go/No-Go checklist', 'Release notes', 'GTM plan'],
    workWith: 'DevOps, Support, Business owners',
  },
  {
    name: 'Support and Close',
    tag: 'learned',
    whatIDo:
      'Hypercare after go-live, track incidents against SLAs, hand over to support, run lessons learned, formally close.',
    documents: ['Handover document', 'Status and closure report', 'Lessons learned'],
    workWith: 'Support team, Sponsor, Stakeholders',
  },
];

/** Shown as a slim strip under the timeline. */
export const pmTrackingTools: string[] = [
  'Status reports',
  'RAG status',
  'Risk and issue log',
  'Change requests',
  'Escalation path',
];
