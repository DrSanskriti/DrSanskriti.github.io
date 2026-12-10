import { clinicalPostings, confidentialityNote } from '../content/experience';
import { getPageNumber } from '../content/navigation';
import { usePageMeta } from '../hooks/usePageMeta';
import {
  Card,
  Container,
  EvidenceLinks,
  Grid,
  Icon,
  PageHero,
  Section,
  TagList,
} from '../components/ui';
import { cardStyles } from '../components/ui/styles';
import styles from './pages.module.css';

export default function ClinicalExperience() {
  usePageMeta('/clinical-experience');

  return (
    <>
      <PageHero
        number={getPageNumber('/clinical-experience')}
        eyebrow="Clinical experience & practice"
        title="Learning at the bedside"
        lead="Hospital postings and clinical practice across departments — the foundation of my professional credibility as a BAMS graduate."
      />
      <Section>
        <Container>
          <Grid>
            {clinicalPostings.map((posting) => (
              <Card key={posting.id} icon="stethoscope">
                <span className={cardStyles.meta}>
                  {[posting.focus, posting.period].filter(Boolean).join(' · ')}
                </span>
                <h2 className={cardStyles.title}>{posting.setting}</h2>
                <p className={cardStyles.body}>{posting.description}</p>
                {posting.skills && <TagList tags={posting.skills} label="Skills developed" />}
                <EvidenceLinks items={posting.evidence} />
              </Card>
            ))}
          </Grid>
          <p className={styles.note}>
            <Icon name="check" size={18} />
            {confidentialityNote}
          </p>
        </Container>
      </Section>
    </>
  );
}
