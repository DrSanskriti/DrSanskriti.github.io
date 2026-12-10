import type { Interest } from '../types/content';

/**
 * Genuine activities beyond academics, each ideally backed by evidence.
 * The "Beyond Academics" page is hidden from navigation until this has entries.
 *
 * Example:
 * {
 *   id: 'cycling',
 *   category: 'Sports & Fitness',
 *   title: 'Community cycling initiative',
 *   description: 'Organised weekend rides promoting active lifestyles in Roorkee.',
 *   evidence: [{ label: 'Photos', href: '/documents/cycling.jpg' }],
 * }
 */
export const interests: readonly Interest[] = [];
