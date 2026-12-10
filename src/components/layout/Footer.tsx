import { Link } from 'react-router';
import { consultation } from '../../content/consultation';
import { listedPages } from '../../content/navigation';
import { profile } from '../../content/profile';
import { Container, Icon } from '../ui';
import styles from './Footer.module.css';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.top}>
          <div className={styles.about}>
            <p className={styles.brand}>{profile.brand}</p>
            <p className={styles.tagline}>{profile.tagline}</p>
            <p className={styles.location}>
              <Icon name="mapPin" size={16} />
              {profile.location}
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className={styles.heading}>Explore</h2>
            <ul className={styles.links}>
              {listedPages.map((page) => (
                <li key={page.path}>
                  <Link to={page.path}>{page.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className={styles.heading}>Get in touch</h2>
            <ul className={styles.contact}>
              <li>
                <a href={`mailto:${profile.email}`}>
                  <Icon name="mail" size={18} />
                  {profile.email}
                </a>
              </li>
              {profile.linkedinUrl && (
                <li>
                  <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer">
                    <Icon name="linkedin" size={18} />
                    LinkedIn
                  </a>
                </li>
              )}
              {profile.cvUrl && (
                <li>
                  <a href={profile.cvUrl} download>
                    <Icon name="download" size={18} />
                    Download CV
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>
            © {year} {profile.name}. All rights reserved.
          </p>
          <p className={styles.disclaimer}>{consultation.disclaimer}</p>
        </div>
      </Container>
    </footer>
  );
}
