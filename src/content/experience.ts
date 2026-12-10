import type { ClinicalPosting } from '../types/content';

export const clinicalPostings: readonly ClinicalPosting[] = [
  {
    id: 'sdh-roorkee',
    setting: 'Sub-District Hospital (SDH), Roorkee',
    focus: 'Hospital postings & clinical exposure',
    description:
      'Hospital postings providing broad clinical exposure within a public healthcare setting, observing how care is delivered to a large and diverse patient population.',
    skills: ['Public healthcare delivery', 'Clinical observation', 'Patient interaction'],
  },
  {
    id: 'obgyn',
    setting: 'Obstetrics & Gynaecology',
    focus: 'Clinical learning & patient interaction',
    description:
      "Clinical learning in obstetrics and gynaecology, with direct patient interaction that deepened my interest in women's health.",
    skills: ["Women's health", 'History taking', 'Patient communication'],
  },
  {
    id: 'general-opd',
    setting: 'General OPD',
    focus: 'Patient assessment & healthcare exposure',
    description:
      'Out-patient department work involving patient assessment and exposure to the wide range of conditions seen in everyday practice.',
    skills: ['Patient assessment', 'Clinical reasoning', 'Record keeping'],
  },
  {
    id: 'emergency',
    setting: 'Emergency Posting',
    focus: 'Exposure to emergency healthcare settings',
    description:
      'A posting in emergency care, building familiarity with time-critical decision-making and team-based care.',
    skills: ['Triage awareness', 'Teamwork', 'Working under pressure'],
  },
  {
    id: 'clinical-practice',
    setting: 'General Clinical Practice',
    focus: 'Professional experience',
    description:
      'Professional clinical experience applying Ayurvedic principles to patient care, with an emphasis on lifestyle and preventive guidance.',
    skills: ['Ayurvedic consultation', 'Lifestyle guidance', 'Preventive care'],
  },
];

export const confidentialityNote =
  'Patient confidentiality is respected throughout — no identifiable patient information is shared on this site.';
