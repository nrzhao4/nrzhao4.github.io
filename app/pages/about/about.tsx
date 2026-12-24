import { Link } from 'react-router';
import { PageHeading } from '~/components/page-heading/page-heading';
import { about } from '~/content/about';
import { pageMeta } from '~/content/meta';
import page from '~/styles/page.module.css';
import styles from './about.module.css';

export const meta = () =>
  pageMeta({
    title: 'About',
    description: 'About Nina Zhao, a software engineer based in Porto, Portugal.',
    path: '/about/',
  });

export default function AboutPage() {
  return (
    <main id="content" className={page.page}>
      <PageHeading underline="underlineAbout">About</PageHeading>
      <div className={styles.text}>
        {about.map((paragraph, index) => (
          <p key={index}>
            {paragraph.map((part) =>
              typeof part === 'string' ? (
                part
              ) : (
                <Link key={part.to} to={part.to}>
                  {part.text}
                </Link>
              ),
            )}
          </p>
        ))}
      </div>
    </main>
  );
}
