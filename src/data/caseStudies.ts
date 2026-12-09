import type { CaseStudy } from '@/types/content';

export const caseStudiesIntro =
  'Four case studies from my Airtribe product management program. Each one shows how I frame a problem, separate evidence from assumptions, prioritise, and plan delivery.';

const AIRTRIBE_BADGE = 'Course Case Study - Airtribe AI-First Product Management';

/**
 * Shown in this order. A field starting with "TODO" appears on the site
 * as a dashed placeholder; replace it with your own real facts.
 */
export const caseStudies: CaseStudy[] = [
  {
    badge: AIRTRIBE_BADGE,
    title: 'QuickBite goes national: architecture plan',
    oneLiner:
      'A plan to grow QuickBite from 5,000 to 2,000,000 users in 12 months without losing orders or double-charging.',
    whatIDid:
      'Sized the load from stated assumptions and found the real bottleneck: live driver tracking (about 4,200 updates a second at a 3x surge), not orders (about 10 a second). Recommended a phased plan with measured triggers, a trade-off register, failure handling and a risk table.',
    keyInsight: "Don't rebuild. Harden the app, split only what hurts, and treat data by how exact it must be.",
    skills: ['Trade-off analysis', 'Risk management', 'Phased roadmap', 'Stakeholder Q&A'],
    evidenceNote: 'All traffic numbers are my assumptions, with a plan to validate them in the first 30 days.',
    pdf: '/case-studies/quickbite-architecture-plan.pdf',
  },
  {
    badge: AIRTRIBE_BADGE,
    title: "Improving Zomato's food delivery in Tier-1 cities",
    oneLiner: 'Funnel, cohort and North Star analysis to find where Zomato loses orders and what to fix first.',
    whatIDid:
      'Mapped the customer journey, found the biggest leak (menu view to add-to-cart), analysed new, existing and reactivated cohorts, defined the North Star "Monthly Successful Orders", and ranked 5 recommendations with RICE and a 26-week roadmap.',
    keyInsight:
      'Start with cheap, high-confidence fixes (all-in price clarity, one-tap reorder) and pilot the bigger bets with A/B tests and guardrails.',
    skills: ['Metrics and KPIs', 'RICE prioritisation', 'Experiment planning', 'Roadmapping'],
    evidenceNote:
      'Funnel and cohort figures are illustrative assumptions, not Zomato data. Published facts come from the Eternal Q2 FY27 shareholder letter.',
    pdf: '/case-studies/zomato-growth-analysis.pdf',
  },
  {
    badge: AIRTRIBE_BADGE,
    title: 'Airbnb Host Trip Kit',
    oneLiner: 'A host-led layer that connects the stay, local experiences and trip logistics into one trip.',
    whatIDid:
      'Analysed the market and competitors, built personas and Jobs-To-Be-Done, defined the product, prioritised with RICE, scoped a 3-city MVP, and set a north-star metric (connected-trip rate) with quality guardrails, a roadmap and a risk register.',
    keyInsight: 'The host is the interface. AI only organises what hosts say, with sources shown.',
    skills: ['Product strategy', 'MVP scoping', 'Go-to-market', 'Risk register', 'Roadmapping'],
    evidenceNote: 'No primary interviews were conducted. Personas and RICE inputs are assumptions to validate.',
    pdf: '/case-studies/airbnb-host-trip-kit.pdf',
  },
  {
    badge: AIRTRIBE_BADGE,
    title: 'Uber pickup experience: problem discovery',
    oneLiner: 'Tested whether riders really struggle to meet their driver, instead of assuming it.',
    whatIDid:
      'Ran one rider interview and used 12 secondary sources. Separated what is known from what is assumed, wrote a problem statement with no solution, listed 6 root-cause hypotheses, and designed a 5-step validation plan with candidate metrics and guardrails.',
    keyInsight:
      'Two specific leads (a pickup gap and a vehicle mismatch), both low confidence. A compelling anecdote is not a validated problem.',
    skills: ['User research', 'Hypothesis thinking', 'Problem framing', 'Validation planning'],
    evidenceNote: 'Based on one informal interview (n=1). Frequency and causes are not yet validated.',
    pdf: '/case-studies/uber-pickup-discovery.pdf',
  },
];
