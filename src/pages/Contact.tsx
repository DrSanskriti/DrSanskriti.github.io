import { useSearchParams } from 'react-router';
import { ContactForm } from '../components/contact/ContactForm';
import { Container, Icon, PageHero, Section } from '../components/ui';
import { getPageNumber } from '../content/navigation';
import { profile } from '../content/profile';
import { usePageMeta } from '../hooks/usePageMeta';
import { isEnquiryType } from '../lib/enquiry';
import styles from './pages.module.css';

export default function Contact() {
  usePageMeta('/contact');
  const [searchParams] = useSearchParams();
  const requested = searchParams.get('type');
  const initialType = isEnquiryType(requested) ? requested : 'general';

  return (
    <>
      <PageHero
        number={getPageNumber('/contact')}
        eyebrow="Contact & networking"
        title="Let's get in touch"
        lead="For consultation enquiries, academic or professional collaborations, or any other questions — send a message and I'll reply by email."
      />
      <Section>
        <Container className={styles.split}>
          <div className={styles.panel}>
            <h2>Contact details</h2>
            <ul className={styles.contactList}>
              <li>
                <Icon name="mail" />
                <span>
                  <span className={styles.contactLabel}>Email</span>
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </span>
              </li>
              <li>
                <Icon name="mapPin" />
                <span>
                  <span className={styles.contactLabel}>Based in</span>
                  {profile.location}
                </span>
              </li>
              {profile.linkedinUrl && (
                <li>
                  <Icon name="linkedin" />
                  <span>
                    <span className={styles.contactLabel}>LinkedIn</span>
                    <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer">
                      View profile
                    </a>
                  </span>
                </li>
              )}
              {profile.cvUrl && (
                <li>
                  <Icon name="download" />
                  <span>
                    <span className={styles.contactLabel}>Curriculum vitae</span>
                    <a href={profile.cvUrl} download>
                      Download CV (PDF)
                    </a>
                  </span>
                </li>
              )}
            </ul>
          </div>

          <div className={styles.panel}>
            <h2>Send a message</h2>
            <ContactForm key={initialType} initialType={initialType} />
          </div>
        </Container>
      </Section>
    </>
  );
}
