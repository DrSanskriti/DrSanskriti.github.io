import { siteConfig } from '../config/site';
import { clinicalPostings } from './experience';
import type { Highlight, Profile, StoryParagraph } from '../types/content';

export const profile: Profile = {
  name: 'Dr. Sanskriti',
  brand: 'Sanskriti.',
  qualification: 'BAMS — Bachelor of Ayurvedic Medicine and Surgery',
  location: 'Roorkee, Uttarakhand, India',
  eyebrow: 'Ayurvedic Medicine · Healthcare · Community',
  greeting: "Hello, I'm Sanskriti.",
  tagline:
    'A healthcare professional with a passion for learning, serving and making a difference.',
  introduction:
    'I am a Bachelor of Ayurvedic Medicine and Surgery (BAMS) graduate from Uttarakhand, India. My journey has been shaped by clinical learning, patient interaction, community engagement and a growing interest in public health.',
  email: siteConfig.contactEmail,
  // Add when available:
  // linkedinUrl: 'https://www.linkedin.com/in/…',
  // cvUrl: '/documents/sanskriti-cv.pdf',
  photo: { src: '/images/sanskriti-portrait.webp', alt: 'Portrait of Dr. Sanskriti' },
  // registrationNumber: '…',
};

export const highlights: readonly Highlight[] = [
  { value: 'BAMS', label: 'First-class graduate, Uttarakhand Ayurved University' },
  { value: '5+', label: 'Community health camps' },
  { value: String(clinicalPostings.length), label: 'Clinical departments & settings' },
  { value: 'Roorkee', label: 'Uttarakhand, India' },
];

export const story: readonly StoryParagraph[] = [
  {
    id: 'roots',
    text: 'I come from Roorkee, Uttarakhand, India, and have pursued my education in Ayurvedic medicine. My academic journey introduced me to different aspects of healthcare, from understanding human physiology and disease to interacting with patients and observing healthcare delivery at the community level.',
  },
  {
    id: 'training',
    text: 'During my clinical training and professional experience, I had the opportunity to work across different departments, participate in healthcare camps and engage with patients from diverse backgrounds.',
  },
  {
    id: 'perspective',
    text: 'These experiences gradually broadened my understanding of healthcare beyond individual clinical treatment. They also encouraged me to explore public health, preventive healthcare and the importance of accessible healthcare systems.',
  },
  {
    id: 'learning',
    text: 'I believe that learning should extend beyond classrooms, and I continue to seek opportunities that help me grow academically, professionally and personally.',
  },
];
