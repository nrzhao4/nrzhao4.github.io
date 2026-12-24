import { Link } from 'react-router';
import styles from './chevron-link.module.css';

type ChevronLinkProps = { to: string; children: string };

export function ChevronLink({ to, children }: ChevronLinkProps) {
  return (
    <Link to={to} className={styles.link}>
      {children}
      <svg aria-hidden="true" viewBox="0 0 10 16" className={styles.chevron}>
        <path d="M2 2l6 6-6 6" />
      </svg>
    </Link>
  );
}
