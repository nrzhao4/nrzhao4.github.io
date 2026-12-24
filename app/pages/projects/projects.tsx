import { CardGrid } from '~/components/card-grid/card-grid';
import { PageHeading } from '~/components/page-heading/page-heading';
import { pageMeta } from '~/content/meta';
import { projects } from '~/content/projects';
import styles from '~/styles/page.module.css';

export const meta = () =>
  pageMeta({
    title: 'Projects',
    description: 'Projects by Nina Zhao.',
    path: '/projects/',
  });

export default function ProjectsPage() {
  return (
    <main id="content" className={styles.page}>
      <PageHeading underline="underlineProjects">Projects</PageHeading>
      <CardGrid cards={projects} photoPlaceholder="[Project photo]" />
    </main>
  );
}
