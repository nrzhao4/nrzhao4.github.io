import type { CardContent } from './types';

// Text in [square brackets] is a placeholder. The site cannot be published until it is replaced.
const skills = ['[Skill or topic]', '[Skill or topic]', '[Skill or topic]'];
const summary =
  '[A short summary of the role: what the product does, what you built and what changed because of it. Two or three sentences fit here.]';

export const work: readonly CardContent[] = [
  {
    id: 'teya',
    name: 'Teya',
    subtitle: '[Your role], fintech',
    photo: null,
    skills,
    summary,
  },
  {
    id: 'smartex',
    name: 'Smartex.ai',
    subtitle: '[Your role], AI-powered manufacturing startup',
    photo: null,
    skills,
    summary,
  },
];
