import { CardGrid } from '~/components/card-grid/card-grid';
import { PageHeading } from '~/components/page-heading/page-heading';
import { work } from '~/content/work';
import { pageMeta } from '~/content/meta';
import styles from '~/styles/page.module.css';

export const meta = () =>
  pageMeta({
    title: 'Work',
    description: 'Companies Nina Zhao has worked with as a software engineer.',
    path: '/work/',
  });

export default function WorkPage() {
  return (
    <main id="content" className={styles.page}>
      <PageHeading underline="underlineWork">Work</PageHeading>
      <CardGrid cards={work} photoPlaceholder="[Photo or logo]" />
    </main>
  );
}
