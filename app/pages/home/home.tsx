import { ChevronLink } from '~/components/chevron-link/chevron-link';
import { Crayon } from '~/components/crayon/crayon';
import { pageMeta } from '~/content/meta';
import { site } from '~/content/site';
import { Landing } from './landing';
import styles from './home.module.css';

export const meta = () => pageMeta({ description: site.description, path: '/' });

export default function HomePage() {
  return (
    <main id="content" data-smooth-scroll>
      <Landing />
      <section id="description" className={styles.summary}>
        <h2 className={styles.statement}>
          {site.statement.map((line, index) => (
            <span key={line} className={styles.line}>
              {line}{' '}
              {index === site.statement.length - 1 && (
                <>
                  <span className={styles.highlight}>
                    {site.statementHighlight}
                    <Crayon name="underlineCreative" className={styles.underline} />
                  </span>
                  .
                </>
              )}
            </span>
          ))}
        </h2>
        <p className={styles.description}>{site.description}</p>
        <p className={styles.location}>Currently based in {site.location}</p>
        <div className={styles.more}>
          <ChevronLink to="/work">More about my work</ChevronLink>
        </div>
      </section>
    </main>
  );
}
