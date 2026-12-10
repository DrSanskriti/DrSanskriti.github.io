import type { Achievement, Qualification } from '../types/content';

export const qualifications: readonly Qualification[] = [
  {
    id: 'bams',
    title: 'Bachelor of Ayurvedic Medicine and Surgery (BAMS)',
    institution: 'Uttarakhand Ayurved University',
    status: 'First-class graduate',
    // period: '20XX – 20XX',
    // details: ['Aggregate: …%'],
    // evidence: [{ label: 'Degree certificate', href: '/documents/bams-degree.pdf' }],
  },
  {
    id: 'ignou-dnhe',
    title: 'Diploma in Nutrition and Health Education',
    institution: 'Indira Gandhi National Open University (IGNOU)',
    // status: 'Pursuing' | 'Completed',
    // period: '…',
  },
];

/**
 * Certificates, merit awards, scholarships, workshops and trainings.
 * The section stays hidden until at least one entry is added.
 *
 * Example:
 * {
 *   id: 'workshop-panchakarma',
 *   title: 'Workshop on Panchakarma',
 *   issuer: '…',
 *   date: 'Mar 2024',
 *   evidence: [{ label: 'Certificate', href: '/documents/panchakarma-workshop.pdf' }],
 * }
 */
export const achievements: readonly Achievement[] = [];
