import { expect, it } from 'vitest';
import { work } from '~/content/work';

it('gives every work card its own id', () => {
  expect(new Set(work.map((card) => card.id)).size).toBe(work.length);
});

it('gives every work card at least one skill', () => {
  for (const card of work) expect(card.skills.length).toBeGreaterThan(0);
});
