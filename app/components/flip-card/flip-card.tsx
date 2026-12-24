import { useId, useState } from 'react';
import type { CardContent } from '~/content/types';
import styles from './flip-card.module.css';

type FlipCardProps = { card: CardContent; photoPlaceholder: string };

/**
 * A photo that turns over to show skills and a summary.
 * A mouse turns it by hovering and a keyboard by focusing (both in CSS). Touch turns it by tapping.
 */
export function FlipCard({ card, photoPlaceholder }: FlipCardProps) {
  const [turned, setTurned] = useState(false);
  const backId = useId();

  function handleClick() {
    // With a mouse the card is already turned by hovering, so a click must not turn it back.
    if (window.matchMedia('(hover: hover)').matches) return;
    setTurned((current) => !current);
  }

  return (
    <article>
      <div className={styles.card} data-turned={turned}>
        <div className={styles.turner}>
          <div className={styles.front}>
            {card.photo ? (
              <img
                className={styles.photo}
                src={card.photo.src}
                alt={card.photo.alt}
                loading="lazy"
              />
            ) : (
              photoPlaceholder
            )}
          </div>
          <div id={backId} className={styles.back}>
            <ul className={styles.skills}>
              {card.skills.map((skill, index) => (
                <li key={`${index}-${skill}`}>{skill}</li>
              ))}
            </ul>
            <p className={styles.summary}>{card.summary}</p>
          </div>
        </div>
        <button
          type="button"
          className={styles.button}
          aria-label={`Turn over ${card.name}`}
          aria-describedby={backId}
          onClick={handleClick}
        />
      </div>
      <h2 className={styles.name}>{card.name}</h2>
      <p className={styles.subtitle}>{card.subtitle}</p>
    </article>
  );
}
