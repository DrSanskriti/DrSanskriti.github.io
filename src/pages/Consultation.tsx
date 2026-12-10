import { consultation } from '../content/consultation';
import { getPageNumber } from '../content/navigation';
import { profile } from '../content/profile';
import { usePageMeta } from '../hooks/usePageMeta';
import { ButtonLink, Container, Icon, PageHero, Section, SectionHeader } from '../components/ui';
import styles from './pages.module.css';

export default function Consultation() {
  usePageMeta('/consultation');

  return (
    <>
      <PageHero
        number={getPageNumber('/consultation')}
        eyebrow="Professional services"
        title={consultation.heading}
        lead={consultation.summary}
      />
      <Section>
        <Container className={styles.split}>
          <div>
            <SectionHeader eyebrow="Areas of professional interest" title="How I can help" />
            <ul className={styles.checkList}>
              {consultation.areasOfInterest.map((area) => (
                <li key={area}>
                  <Icon name="check" size={20} />
                  {area}
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.panel}>
            <h2>Interested in a consultation?</h2>
            <p className={styles.panelMuted}>
              Contact me to enquire about availability and appointment details. I&apos;ll reply by
              email to arrange a suitable time.
            </p>
            {profile.registrationNumber && (
              <p className={styles.panelMuted}>
                Registration no.: <strong>{profile.registrationNumber}</strong>
              </p>
            )}
            <div className={styles.actions}>
              <ButtonLink to="/contact?type=consultation" variant="accent" icon="arrowRight">
                Request an appointment
              </ButtonLink>
            </div>
            <p className={styles.disclaimer}>{consultation.disclaimer}</p>
          </div>
        </Container>
      </Section>
    </>
  );
}
