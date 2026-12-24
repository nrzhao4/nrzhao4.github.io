import type { CardContent } from './types';

// Text in [square brackets] is a placeholder. The site cannot be published until it is replaced.
const skills = ['[Skill or topic]', '[Skill or topic]', '[Skill or topic]'];
const summary =
  '[A short summary of the role: what the product does, what you built and what changed because of it. Two or three sentences fit here.]';

export const work: readonly CardContent[] = [
  {
    id: 'fintech',
    name: '[Company name]',
    subtitle: '[Your role], fintech',
    photo: null,
    skills,
    summary,
  },
  {
    id: 'manufacturing',
    name: '[Company name]',
    subtitle: '[Your role], AI-powered manufacturing startup',
    photo: null,
    skills,
    summary,
  },
];
