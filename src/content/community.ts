import type { CommunityActivity } from '../types/content';

/**
 * Each activity follows: name → role → location → date → contribution → evidence.
 * Add one entry per camp or initiative as details and photos become available.
 */
export const communityActivities: readonly CommunityActivity[] = [
  {
    id: 'health-camps',
    name: 'Community Health Camps',
    role: 'Participating clinician',
    contribution:
      'Took part in more than five community health camps, supporting patient interaction, beneficiary outreach and health awareness for people who may not otherwise reach a clinic.',
    location: 'Uttarakhand, India',
    // date: '…',
    // evidence: [{ label: 'Participation certificate', href: '/documents/health-camp-1.pdf' }],
  },
];

export const communityIntro =
  'Healthcare does not begin and end inside a hospital. Working in communities has shown me how awareness, access and trust shape health outcomes — and it is where my interest in public health took root.';

/** Headline figure shown on the Community page. */
export const communityHeadline = {
  value: '5+',
  text: 'Community health camps — reaching people where they live, supporting outreach and raising health awareness.',
} as const;
