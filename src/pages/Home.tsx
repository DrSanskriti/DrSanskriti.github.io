import { Link } from 'react-router';
import { aspirations } from '../content/aspirations';
import { listedPages, type RoutePath } from '../content/navigation';
import { highlights, profile } from '../content/profile';
import { usePageMeta } from '../hooks/usePageMeta';
import {
  ButtonLink,
  Container,
  Icon,
  Section,
  SectionHeader,
  type IconName,
} from '../components/ui';
import { Motif } from '../components/ui/Motif';
import styles from './Home.module.css';

const sectionIcons: Partial<Record<RoutePath, IconName>> = {
  '/about': 'compass',
  '/education': 'graduation',
  '/clinical-experience': 'stethoscope',
  '/community': 'users',
  '/beyond-academics': 'sparkle',
  '/aspirations': 'leaf',
  '/consultation': 'calendar',
};

const portfolioPages = listedPages
  .map((page, index) => ({ ...page, number: String(index + 1).padStart(2, '0') }))
  .filter((page) => page.path !== '/' && page.path !== '/contact');

export default function Home() {
  usePageMeta('/');
  const [firstAspiration] = aspirations.paragraphs;

  return (
    <>
      <section className={styles.hero} aria-labelledby="hero-title">
        <Container className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>{profile.eyebrow}</p>
            <h1 id="hero-title" className={styles.title}>
              {profile.greeting}
            </h1>
            <p className={styles.tagline}>{profile.tagline}</p>
            <p className={styles.intro}>{profile.introduction}</p>
            <div className={styles.heroActions}>
              <ButtonLink to="/about" icon="arrowRight">
                Explore my journey
              </ButtonLink>
              <ButtonLink to="/contact" variant="outline">
                Contact me
              </ButtonLink>
            </div>
          </div>

          <figure className={styles.portrait}>
            <Motif className={styles.motif} />
            <div className={styles.portraitFrame}>
              {profile.photo ? (
                <img
                  src={profile.photo.src}
                  alt={profile.photo.alt}
                  width={360}
                  height={440}
                  fetchPriority="high"
                />
              ) : (
                <div className={styles.monogram} aria-hidden="true">
                  S
                </div>
              )}
            </div>
            <figcaption className={styles.portraitCaption}>
              <strong>{profile.name}</strong>
              <span>BAMS · Ayurvedic Physician</span>
              <span className={styles.location}>
                <Icon name="mapPin" size={14} />
                {profile.location}
              </span>
            </figcaption>
          </figure>
        </Container>
      </section>

      <section aria-label="Highlights" className={styles.highlights}>
        <Container>
          <dl className={styles.highlightList}>
            {highlights.map((item) => (
              <div key={item.label} className={styles.highlight}>
                <dt className="visually-hidden">{item.label}</dt>
                <dd>
                  <span className={styles.highlightValue}>{item.value}</span>
                  <span className={styles.highlightLabel}>{item.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <Section aria-labelledby="portfolio-title">
        <Container>
          <SectionHeader
            eyebrow="Portfolio"
            title="Explore my journey"
            titleId="portfolio-title"
            lead="From clinical postings and community health camps to my aspirations in public health — each section is supported by real experience."
          />
          <ul className={styles.portfolioGrid}>
            {portfolioPages.map((page) => (
              <li key={page.path}>
                <Link to={page.path} className={styles.portfolioCard}>
                  <span className={styles.portfolioTop}>
                    <span className={styles.portfolioIcon}>
                      <Icon name={sectionIcons[page.path] ?? 'leaf'} size={22} />
                    </span>
                    <span className={styles.portfolioNumber}>{page.number}</span>
                  </span>
                  <span className={styles.portfolioTitle}>{page.label}</span>
                  <span className={styles.portfolioText}>{page.description}</span>
                  <span className={styles.portfolioMore}>
                    View section <Icon name="arrowRight" size={16} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section tone="forest" className={styles.quoteSection} aria-labelledby="aspiration-title">
        <Container className={styles.quoteGrid}>
          <Motif className={styles.quoteMotif} />
          <div>
            <p className={styles.quoteEyebrow}>Future aspirations</p>
            <h2 id="aspiration-title" className={styles.quoteTitle}>
              {aspirations.heading}
            </h2>
          </div>
          <div className={styles.quoteBody}>
            {firstAspiration && <blockquote>{firstAspiration.text}</blockquote>}
            <ButtonLink to="/aspirations" variant="light" icon="arrowRight">
              Read my aspirations
            </ButtonLink>
          </div>
        </Container>
      </Section>

      <Section tone="sand" aria-labelledby="connect-title">
        <Container>
          <SectionHeader
            eyebrow="Let's connect"
            title="Consultations, collaborations & opportunities"
            titleId="connect-title"
            align="center"
            lead="Whether you're looking for Ayurvedic guidance or would like to discuss an academic or professional opportunity, I'd be glad to hear from you."
          />
          <div className={styles.connectActions}>
            <ButtonLink to="/consultation" variant="accent" icon="arrowRight">
              Request a consultation
            </ButtonLink>
            <ButtonLink to="/contact?type=academic" variant="outline">
              Collaboration enquiry
            </ButtonLink>
          </div>
        </Container>
      </Section>
    </>
  );
}
