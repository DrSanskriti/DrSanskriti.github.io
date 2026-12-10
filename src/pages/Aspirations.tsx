import { aspirations } from '../content/aspirations';
import { getPageNumber } from '../content/navigation';
import { usePageMeta } from '../hooks/usePageMeta';
import { ButtonLink, Container, PageHero, Section, SectionHeader, TagList } from '../components/ui';
import styles from './pages.module.css';

export default function Aspirations() {
  usePageMeta('/aspirations');

  return (
    <>
      <PageHero
        number={getPageNumber('/aspirations')}
        eyebrow="Future aspirations"
        title={aspirations.heading}
        lead="Connecting my clinical and community experience with a broader understanding of health at the population level."
      />
      <Section>
        <Container narrow>
          <div className={styles.aspirationText}>
            {aspirations.paragraphs.map((paragraph) => (
              <p key={paragraph.id}>{paragraph.text}</p>
            ))}
          </div>
        </Container>
      </Section>
      <Section tone="sage">
        <Container narrow>
          <SectionHeader eyebrow="Focus areas" title="What I hope to learn" />
          <TagList tags={aspirations.focusAreas} label="Focus areas" />
          <div className={styles.subsection}>
            <div className={styles.actions}>
              <ButtonLink to="/contact?type=academic" icon="arrowRight">
                Discuss an academic opportunity
              </ButtonLink>
              <ButtonLink to="/clinical-experience" variant="outline">
                See my clinical experience
              </ButtonLink>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
