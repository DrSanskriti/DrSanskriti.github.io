import { useEffect } from 'react';
import { ButtonLink, Container } from '../components/ui';
import { profile } from '../content/profile';
import styles from './pages.module.css';

export default function NotFound() {
  useEffect(() => {
    document.title = `Page not found | ${profile.name}`;
  }, []);

  return (
    <Container className={styles.notFound}>
      <p className={styles.notFoundCode} aria-hidden="true">
        404
      </p>
      <h1>This page could not be found</h1>
      <p className={styles.panelMuted}>The link may be broken, or the page may have moved.</p>
      <ButtonLink to="/" icon="arrowRight">
        Back to home
      </ButtonLink>
    </Container>
  );
}
