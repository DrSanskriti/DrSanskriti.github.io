import { interests } from '../content/interests';
import { getPageNumber } from '../content/navigation';
import { usePageMeta } from '../hooks/usePageMeta';
import {
  Card,
  Container,
  EmptyState,
  EvidenceLinks,
  Grid,
  PageHero,
  Section,
} from '../components/ui';
import { cardStyles } from '../components/ui/styles';

export default function BeyondAcademics() {
  usePageMeta('/beyond-academics');

  return (
    <>
      <PageHero
        number={getPageNumber('/beyond-academics')}
        eyebrow="Beyond academics"
        title="Interests & activities"
        lead="The experiences outside the classroom and clinic that shape how I learn, lead and connect with people."
      />
      <Section>
        <Container>
          {interests.length === 0 ? (
            <EmptyState>This section is being updated. Please check back soon.</EmptyState>
          ) : (
            <Grid>
              {interests.map((item) => (
                <Card key={item.id} icon="sparkle">
                  <span className={cardStyles.meta}>{item.category}</span>
                  <h2 className={cardStyles.title}>{item.title}</h2>
                  <p className={cardStyles.body}>{item.description}</p>
                  <EvidenceLinks items={item.evidence} />
                </Card>
              ))}
            </Grid>
          )}
        </Container>
      </Section>
    </>
  );
}
