import type { CardContent } from './types';

// Text in [square brackets] is a placeholder. The site cannot be published until it is replaced.
const placeholder = {
  name: '[Project name]',
  subtitle: '[One-line subtitle]',
  photo: null,
  skills: ['[Skill or topic]', '[Skill or topic]', '[Skill or topic]'],
  summary:
    '[A slightly longer summary: what you made, the problem it solved, and how it turned out. Two or three sentences fit here.]',
};

export const projects: readonly CardContent[] = [
  { id: 'project-1', ...placeholder },
  { id: 'project-2', ...placeholder },
  { id: 'project-3', ...placeholder },
  { id: 'project-4', ...placeholder },
];
