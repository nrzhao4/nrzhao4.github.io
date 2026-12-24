import { PageHeading } from '~/components/page-heading/page-heading';
import { pageMeta } from '~/content/meta';
import page from '~/styles/page.module.css';
import styles from './blog.module.css';

export const meta = () =>
  pageMeta({
    title: 'Blog',
    description: 'Writing and photography by Nina Zhao. Coming soon.',
    path: '/blog/',
  });

export default function BlogPage() {
  return (
    <main id="content" className={page.page}>
      <PageHeading underline="underlineBlog">Blog</PageHeading>
      <p className={styles.note}>Coming soon...stay tuned</p>
    </main>
  );
}
