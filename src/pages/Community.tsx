import { communityActivities, communityHeadline, communityIntro } from '../content/community';
import { getPageNumber } from '../content/navigation';
import { usePageMeta } from '../hooks/usePageMeta';
import { Card, Container, EvidenceLinks, PageHero, Section } from '../components/ui';
import { cardStyles } from '../components/ui/styles';
import styles from './pages.module.css';

export default function Community() {
  usePageMeta('/community');

  return (
    <>
      <PageHero
        number={getPageNumber('/community')}
        eyebrow="Community engagement"
        title="Healthcare beyond the hospital"
        lead={communityIntro}
      />
      <Section>
        <Container narrow>
          <div className={styles.statBand}>
            <span className={styles.statValue}>{communityHeadline.value}</span>
            <p className={styles.statText}>{communityHeadline.text}</p>
          </div>

          <div className={styles.timeline} role="list" aria-label="Community activities">
            {communityActivities.map((activity) => (
              <div key={activity.id} role="listitem" className={styles.timelineItem}>
                <Card icon="users">
                  <h2 className={cardStyles.title}>{activity.name}</h2>
                  <dl className={styles.record}>
                    <div>
                      <dt>Role</dt>
                      <dd>{activity.role}</dd>
                    </div>
                    {activity.location && (
                      <div>
                        <dt>Location</dt>
                        <dd>{activity.location}</dd>
                      </div>
                    )}
                    {activity.date && (
                      <div>
                        <dt>Date</dt>
                        <dd>{activity.date}</dd>
                      </div>
                    )}
                    <div className={styles.recordWide}>
                      <dt>Contribution</dt>
                      <dd>{activity.contribution}</dd>
                    </div>
                  </dl>
                  <EvidenceLinks items={activity.evidence} />
                </Card>
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
