import type { ConsultationInfo, EnquiryOption } from '../types/content';

export const consultation: ConsultationInfo = {
  heading: 'Consultation with Sanskriti',
  summary: 'Ayurvedic healthcare guidance and consultations.',
  areasOfInterest: [
    'General Ayurvedic healthcare',
    "Women's health",
    'Menstrual health and PCOS',
    'Lifestyle and preventive health',
    'Nutrition-related guidance within professional scope',
  ],
  disclaimer:
    'Consultations are subject to professional registration, applicable regulations and clinical suitability. This website does not provide medical advice; in an emergency, please contact your nearest hospital.',
};

export const enquiryOptions: readonly EnquiryOption[] = [
  { value: 'consultation', label: 'Consultation enquiry' },
  { value: 'academic', label: 'Academic collaboration' },
  { value: 'professional', label: 'Professional opportunity' },
  { value: 'general', label: 'General enquiry' },
];
