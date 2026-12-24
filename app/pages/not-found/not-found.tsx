import { Link } from 'react-router';
import styles from './not-found.module.css';

export const meta = () => [{ title: 'Page not found | Nina Zhao' }];

export default function NotFoundPage() {
  return (
    <main id="content" className={styles.page}>
      <h1 className={styles.heading}>Page not found</h1>
      <Link to="/" className={styles.link}>
        Go to the home page
      </Link>
    </main>
  );
}
