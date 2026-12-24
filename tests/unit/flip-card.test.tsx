import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { FlipCard } from '~/components/flip-card/flip-card';
import type { CardContent } from '~/content/types';

const card: CardContent = {
  id: 'example',
  name: 'Example project',
  subtitle: 'A subtitle',
  photo: { src: '/example.jpg', alt: 'An example' },
  skills: ['Prototyping', 'Mechanical design'],
  summary: 'What it does.',
};

function useScreenWith({ hover }: { hover: boolean }) {
  vi.stubGlobal('matchMedia', () => ({ matches: hover }));
}

function renderCard(content = card) {
  const { container } = render(<FlipCard card={content} photoPlaceholder="[Photo]" />);
  return container.querySelector('[data-turned]');
}

afterEach(() => vi.unstubAllGlobals());

describe('FlipCard', () => {
  it('turns over and back when tapped on a touch screen', async () => {
    useScreenWith({ hover: false });
    const element = renderCard();
    const button = screen.getByRole('button', { name: 'Turn over Example project' });

    await userEvent.click(button);
    expect(element).toHaveAttribute('data-turned', 'true');
    await userEvent.click(button);
    expect(element).toHaveAttribute('data-turned', 'false');
  });

  it('ignores mouse clicks, because hovering already turns it', async () => {
    useScreenWith({ hover: true });
    const element = renderCard();

    await userEvent.click(screen.getByRole('button'));
    expect(element).toHaveAttribute('data-turned', 'false');
  });

  it('shows the skills above the summary', () => {
    renderCard();
    const skills = screen.getByRole('list');
    const summary = screen.getByText(card.summary);
    expect(skills.compareDocumentPosition(summary)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
  });

  it('marks a missing photo with the placeholder', () => {
    renderCard({ ...card, photo: null });
    expect(screen.getByText('[Photo]')).toBeInTheDocument();
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });
});
