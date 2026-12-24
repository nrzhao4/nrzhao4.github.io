import { Link } from 'react-router';
import photoFallback from '~/assets/nina-1280.jpg';
import photoLarge from '~/assets/nina-2048.webp';
import photoMedium from '~/assets/nina-1280.webp';
import photoSmall from '~/assets/nina-768.webp';
import { Crayon } from '~/components/crayon/crayon';
import { site } from '~/content/site';
import styles from './landing.module.css';

const [firstName, lastName] = site.name.split(' ');

export function Landing() {
  return (
    <section aria-label="Introduction" className={styles.landing}>
      <div className={styles.stage}>
        <picture>
          <source
            type="image/webp"
            srcSet={`${photoSmall} 768w, ${photoMedium} 1280w, ${photoLarge} 2048w`}
            sizes="(orientation: landscape) 80vw, 200vw"
          />
          <img
            className={styles.photo}
            src={photoFallback}
            width={1280}
            height={853}
            alt="Nina Zhao sitting on a pebble beach with waves behind"
            fetchPriority="high"
          />
        </picture>
        <div className={styles.corners}>
          <Crayon name="cornerTopLeft" className={styles.topLeft} />
          <Crayon name="cornerTopRight" className={styles.topRight} />
          <Crayon name="cornerBottomLeft" className={styles.bottomLeft} />
          <Crayon name="cornerBottomRight" className={styles.bottomRight} />
        </div>
        <h1 className={styles.name}>
          <span className={styles.first}>{firstName}</span>{' '}
          <span className={styles.last}>{lastName}</span>
        </h1>
        <Crayon name="scribble" className={styles.scribble} />
        <Crayon name="scribbleShort" className={styles.scribbleShort} />
      </div>
      <p className={styles.location}>{site.location}</p>
      <Link to="/#description" className={styles.scroll}>
        Scroll down
      </Link>
    </section>
  );
}
