import { getPageNumber } from '../content/navigation';
import { profile, story } from '../content/profile';
import { qualifications } from '../content/education';
import { usePageMeta } from '../hooks/usePageMeta';
import { ButtonLink, Card, Container, PageHero, Section } from '../components/ui';
import styles from './pages.module.css';

export default function About() {
  usePageMeta('/about');
  const degree = qualifications[0];

  return (
    <>
      <PageHero
        number={getPageNumber('/about')}
        eyebrow="About me"
        title="My journey so far"
        lead="The story behind my path — from Ayurvedic medicine to a growing interest in public health."
      />
      <Section>
        <Container className={styles.story}>
          <div className={styles.storyText}>
            {story.map((paragraph) => (
              <p key={paragraph.id}>{paragraph.text}</p>
            ))}
          </div>

          <aside className={styles.aside} aria-label="At a glance">
            <Card>
              <dl className={styles.factList}>
                <div>
                  <dt>Qualification</dt>
                  <dd>{profile.qualification}</dd>
                </div>
                {degree && (
                  <div>
                    <dt>University</dt>
                    <dd>{degree.institution}</dd>
                  </div>
                )}
                <div>
                  <dt>From</dt>
                  <dd>{profile.location}</dd>
                </div>
                <div>
                  <dt>Interests</dt>
                  <dd>Public health · Preventive care · Women&apos;s health</dd>
                </div>
              </dl>
            </Card>
            <ButtonLink to="/education" variant="outline" icon="arrowRight">
              Education & achievements
            </ButtonLink>
          </aside>
        </Container>
      </Section>
    </>
  );
}
