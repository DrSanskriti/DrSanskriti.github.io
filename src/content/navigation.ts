import { interests } from './interests';

export type RoutePath =
  | '/'
  | '/about'
  | '/education'
  | '/clinical-experience'
  | '/community'
  | '/beyond-academics'
  | '/aspirations'
  | '/consultation'
  | '/contact';

export interface PageMeta {
  readonly path: RoutePath;
  readonly label: string;
  /** Compact label for the desktop header. */
  readonly shortLabel: string;
  /** Page <title> prefix and heading eyebrow. */
  readonly title: string;
  readonly description: string;
  /** Whether the page is listed in navigation and the sitemap. */
  readonly listed: boolean;
}

export const pages: readonly PageMeta[] = [
  {
    path: '/',
    label: 'Home',
    shortLabel: 'Home',
    title: 'Home',
    description:
      'Dr. Sanskriti — BAMS graduate from Roorkee, Uttarakhand. Ayurvedic medicine, healthcare and community.',
    listed: true,
  },
  {
    path: '/about',
    label: 'About Me',
    shortLabel: 'About',
    title: 'My Journey',
    description: 'The story behind my path in Ayurvedic medicine, clinical care and public health.',
    listed: true,
  },
  {
    path: '/education',
    label: 'Education & Achievements',
    shortLabel: 'Education',
    title: 'Education & Achievements',
    description: 'Academic qualifications, certificates and professional training.',
    listed: true,
  },
  {
    path: '/clinical-experience',
    label: 'Clinical Experience',
    shortLabel: 'Clinical',
    title: 'Clinical Experience & Practice',
    description: 'Hospital postings, departments and professional clinical practice.',
    listed: true,
  },
  {
    path: '/community',
    label: 'Community Engagement',
    shortLabel: 'Community',
    title: 'Community Engagement',
    description: 'Health camps, outreach and health awareness in the community.',
    listed: true,
  },
  {
    path: '/beyond-academics',
    label: 'Beyond Academics',
    shortLabel: 'Beyond',
    title: 'Beyond Academics',
    description: 'Interests, activities and initiatives outside the classroom and clinic.',
    listed: interests.length > 0,
  },
  {
    path: '/aspirations',
    label: 'Future Aspirations',
    shortLabel: 'Aspirations',
    title: 'Future Aspirations',
    description: 'Connecting clinical experience with a future in public health.',
    listed: true,
  },
  {
    path: '/consultation',
    label: 'Consultation',
    shortLabel: 'Consultation',
    title: 'Consultation',
    description: 'Ayurvedic healthcare guidance and consultation enquiries.',
    listed: true,
  },
  {
    path: '/contact',
    label: 'Contact',
    shortLabel: 'Contact',
    title: 'Contact',
    description: 'Get in touch for consultations, collaborations or professional opportunities.',
    listed: true,
  },
];

export const listedPages = pages.filter((page) => page.listed);

/** Two-digit position of a page in the menu, e.g. "03". Empty for unlisted pages. */
export function getPageNumber(path: RoutePath): string {
  const index = listedPages.findIndex((page) => page.path === path);
  return index === -1 ? '' : String(index + 1).padStart(2, '0');
}

export function getPage(path: RoutePath): PageMeta {
  const page = pages.find((entry) => entry.path === path);
  if (!page) throw new Error(`Unknown route: ${path}`);
  return page;
}
