import { achievements, qualifications } from '../content/education';
import { getPageNumber } from '../content/navigation';
import { usePageMeta } from '../hooks/usePageMeta';
import { Card, Container, EvidenceLinks, Grid, PageHero, Section } from '../components/ui';
import { cardStyles } from '../components/ui/styles';
import styles from './pages.module.css';

export default function Education() {
  usePageMeta('/education');

  return (
    <>
      <PageHero
        number={getPageNumber('/education')}
        eyebrow="Education & achievements"
        title="Academic foundations"
        lead="Formal training in Ayurvedic medicine, complemented by continued study in nutrition and health education."
      />
      <Section>
        <Container narrow>
          <ol className={styles.timeline} aria-label="Qualifications">
            {qualifications.map((item) => (
              <li key={item.id} className={styles.timelineItem}>
                <Card icon="graduation">
                  {item.period && <span className={cardStyles.meta}>{item.period}</span>}
                  <h2 className={cardStyles.title}>{item.title}</h2>
                  <p className={cardStyles.body}>{item.institution}</p>
                  {item.status && <span className={styles.status}>{item.status}</span>}
                  {item.details && item.details.length > 0 && (
                    <ul className={styles.detailList}>
                      {item.details.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>
                  )}
                  <EvidenceLinks items={item.evidence} />
                </Card>
              </li>
            ))}
          </ol>
        </Container>

        {achievements.length > 0 && (
          <Container className={styles.subsection}>
            <h2 className={styles.subheading}>Certificates, awards & training</h2>
            <Grid>
              {achievements.map((item) => (
                <Card key={item.id} icon="file">
                  {(item.issuer ?? item.date) && (
                    <span className={cardStyles.meta}>
                      {[item.issuer, item.date].filter(Boolean).join(' · ')}
                    </span>
                  )}
                  <h3 className={cardStyles.title}>{item.title}</h3>
                  {item.description && <p className={cardStyles.body}>{item.description}</p>}
                  <EvidenceLinks items={item.evidence} />
                </Card>
              ))}
            </Grid>
          </Container>
        )}
      </Section>
    </>
  );
}
