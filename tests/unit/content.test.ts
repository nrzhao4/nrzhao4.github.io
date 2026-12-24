import { describe, expect, it } from 'vitest';
import { projects } from '~/content/projects';
import { work } from '~/content/work';

describe.each([
  ['work', work],
  ['projects', projects],
])('%s content', (_name, cards) => {
  it('gives every card its own id', () => {
    expect(new Set(cards.map((card) => card.id)).size).toBe(cards.length);
  });

  it('gives every card at least one skill', () => {
    for (const card of cards) expect(card.skills.length).toBeGreaterThan(0);
  });
});
