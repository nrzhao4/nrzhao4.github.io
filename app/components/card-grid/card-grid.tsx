import { FlipCard } from '~/components/flip-card/flip-card';
import type { CardContent } from '~/content/types';
import styles from './card-grid.module.css';

type CardGridProps = { cards: readonly CardContent[]; photoPlaceholder: string };

export function CardGrid({ cards, photoPlaceholder }: CardGridProps) {
  return (
    <div className={styles.grid}>
      {cards.map((card) => (
        <FlipCard key={card.id} card={card} photoPlaceholder={photoPlaceholder} />
      ))}
    </div>
  );
}
