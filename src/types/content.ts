/**
 * Content model for the portfolio.
 *
 * Every piece of text shown on the site lives in `src/content/*` and is typed
 * against these interfaces. Optional fields are hidden in the UI when absent,
 * so only verified details ever appear publicly — add a field when you have it.
 */

/** A link to a supporting document (certificate, letter, photo) in `public/documents/`. */
export interface EvidenceLink {
  readonly label: string;
  /** Path relative to the site root, e.g. `/documents/bams-degree.pdf`, or an absolute URL. */
  readonly href: string;
}

export interface Photo {
  readonly src: string;
  readonly alt: string;
}

export interface Profile {
  readonly name: string;
  /** Short brand mark used in the header, e.g. "Sanskriti." */
  readonly brand: string;
  readonly qualification: string;
  readonly location: string;
  /** Small uppercase line above the hero heading. */
  readonly eyebrow: string;
  readonly greeting: string;
  readonly tagline: string;
  readonly introduction: string;
  readonly email: string;
  readonly linkedinUrl?: string;
  /** Path to a CV PDF in `public/`, e.g. `/documents/sanskriti-cv.pdf`. */
  readonly cvUrl?: string;
  readonly photo?: Photo;
  /** Professional registration number, shown on the consultation page when set. */
  readonly registrationNumber?: string;
}

export interface Highlight {
  readonly value: string;
  readonly label: string;
}

export interface StoryParagraph {
  readonly id: string;
  readonly text: string;
}

export interface Qualification {
  readonly id: string;
  readonly title: string;
  readonly institution: string;
  /** e.g. "First-class graduate", "Pursuing", "Completed". */
  readonly status?: string;
  /** e.g. "2017 – 2023". */
  readonly period?: string;
  readonly details?: readonly string[];
  readonly evidence?: readonly EvidenceLink[];
}

export interface Achievement {
  readonly id: string;
  readonly title: string;
  readonly issuer?: string;
  readonly date?: string;
  readonly description?: string;
  readonly evidence?: readonly EvidenceLink[];
}

export interface ClinicalPosting {
  readonly id: string;
  readonly setting: string;
  readonly focus: string;
  readonly description: string;
  readonly period?: string;
  readonly skills?: readonly string[];
  readonly evidence?: readonly EvidenceLink[];
}

export interface CommunityActivity {
  readonly id: string;
  readonly name: string;
  readonly role: string;
  readonly contribution: string;
  readonly location?: string;
  readonly date?: string;
  readonly evidence?: readonly EvidenceLink[];
}

export type InterestCategory =
  | 'Sports & Fitness'
  | 'Volunteering & Mentoring'
  | 'Leadership'
  | 'Conferences & Seminars'
  | 'Writing & Communication'
  | 'Languages & Culture'
  | 'Personal Initiative';

export interface Interest {
  readonly id: string;
  readonly category: InterestCategory;
  readonly title: string;
  readonly description: string;
  readonly evidence?: readonly EvidenceLink[];
}

export interface Aspirations {
  readonly heading: string;
  readonly paragraphs: readonly StoryParagraph[];
  readonly focusAreas: readonly string[];
}

export interface ConsultationInfo {
  readonly heading: string;
  readonly summary: string;
  readonly areasOfInterest: readonly string[];
  readonly disclaimer: string;
}

export type EnquiryType = 'consultation' | 'academic' | 'professional' | 'general';

export interface EnquiryOption {
  readonly value: EnquiryType;
  readonly label: string;
}
