import type { AiFocusItem, FloatingWord } from '@/types/content';

export const aiFocusItems: AiFocusItem[] = [
  {
    icon: '✨',
    title: 'Generative AI',
    text: 'Scoped Generative AI features: evaluated AI tools, defined use-case boundaries and aligned AI features with business goals.',
    tag: 'Applied · Client project',
  },
  {
    icon: '🧠',
    title: 'LLMs',
    text: 'Scoping LLM-powered assistants: conversational interface requirements, response expectations and real-time streaming for instant answers.',
    tag: 'Product & UX',
  },
  {
    icon: '🤖',
    title: 'Agentic AI',
    text: 'Focused on AI agents that plan, use tools and automate multi-step workflows, building on workflow automation product experience.',
    tag: 'Focus Area',
  },
  {
    icon: '🔍',
    title: 'RAG',
    text: 'Retrieval-Augmented Generation to ground AI answers in trusted business data for accurate, context-aware and explainable responses.',
    tag: 'Focus Area',
  },
];

/** Steps of the animated pipeline under the AI cards. */
export const pipelineSteps: string[] = ['Data', 'Retrieve', 'LLM', 'Agent', 'Action'];

export const aiWords: FloatingWord[] = [
  { text: 'GenAI', top: '8%', left: '4%', delay: '0s' },
  { text: 'LLMs', top: '18%', right: '6%', delay: '-2s' },
  { text: 'RAG', top: '46%', left: '2%', delay: '-4s' },
  { text: 'Agentic AI', top: '60%', right: '3%', delay: '-6s' },
  { text: 'Embeddings', bottom: '6%', left: '30%', delay: '-8s' },
  { text: 'Vector DB', top: '34%', right: '30%', delay: '-1s' },
  { text: 'Prompts', bottom: '14%', right: '22%', delay: '-5s' },
];
