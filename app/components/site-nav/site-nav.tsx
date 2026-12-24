import { useRef } from 'react';
import { Link, NavLink } from 'react-router';
import { site } from '~/content/site';
import styles from './site-nav.module.css';

const slash = <span aria-hidden="true">/</span>;

function PageLinks({ onChoose }: { onChoose?: () => void }) {
  const props = onChoose ? { onClick: onChoose } : {};
  return (
    <>
      <NavLink to="/" end {...props}>
        Home{slash}
      </NavLink>
      <NavLink to="/about" {...props}>
        About{slash}
      </NavLink>
      <NavLink to="/work" {...props}>
        Work{slash}
      </NavLink>
      <NavLink to="/projects" {...props}>
        Projects{slash}
      </NavLink>
    </>
  );
}

function ContactLink() {
  if (!site.contactUrl) return <span title="[LinkedIn address]">Contact</span>;
  return <a href={site.contactUrl}>Contact</a>;
}

export function SiteNav() {
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();

  return (
    <header className={styles.header}>
      <nav aria-label="Main" className={styles.wide}>
        <div className={styles.pages}>
          <PageLinks />
        </div>
        <ContactLink />
      </nav>

      <div className={styles.narrow}>
        <Link to="/">Home{slash}</Link>
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => menu.current?.showModal()}
        >
          Menu
        </button>
      </div>
      <dialog ref={menu} aria-label="Menu" className={styles.menu}>
        <button type="button" className={styles.close} onClick={close}>
          Close
        </button>
        <nav aria-label="Main" className={styles.menuLinks}>
          <PageLinks onChoose={close} />
          <ContactLink />
        </nav>
      </dialog>
    </header>
  );
}
