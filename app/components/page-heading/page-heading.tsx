import { Crayon } from '~/components/crayon/crayon';
import type { DrawingName } from '~/components/crayon/strokes';
import styles from './page-heading.module.css';

type PageHeadingProps = {
  children: string;
  /** Each underline is drawn to fit its word. */
  underline: Extract<
    DrawingName,
    'underlineAbout' | 'underlineWork' | 'underlineProjects'
  >;
};

export function PageHeading({ children, underline }: PageHeadingProps) {
  return (
    <h1 className={styles.heading}>
      {children}
      <Crayon name={underline} className={styles[underline]} />
    </h1>
  );
}
