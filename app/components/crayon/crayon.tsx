import { drawings, type DrawingName } from './strokes';
import styles from './crayon.module.css';

const FILTER_ID = 'crayon-grain';

type CrayonProps = { name: DrawingName; className?: string | undefined };

/** A decorative hand-drawn mark. Its size comes from `className`, its color from the tokens. */
export function Crayon({ name, className }: CrayonProps) {
  const { width, height, strokes } = drawings[name];
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${width} ${height}`}
      className={[styles.mark, className].filter(Boolean).join(' ')}
    >
      <g filter={`url(#${FILTER_ID})`}>
        {strokes.map(([path, strokeWidth]) => (
          <path key={path} d={path} strokeWidth={strokeWidth} />
        ))}
      </g>
    </svg>
  );
}

/** The waxy, uneven texture shared by every mark. Rendered once, in the page layout. */
export function CrayonFilter() {
  return (
    <svg aria-hidden="true" width="0" height="0" className={styles.definitions}>
      <filter id={FILTER_ID} x="-10%" y="-90%" width="120%" height="280%">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.35 0.6"
          numOctaves="3"
          seed="4"
          result="noise"
        />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="4" result="rough" />
        <feColorMatrix
          in="noise"
          type="matrix"
          values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 -7 0 0 5"
          result="grain"
        />
        <feComposite in="rough" in2="grain" operator="in" />
      </filter>
    </svg>
  );
}
