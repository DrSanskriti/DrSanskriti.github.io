/**
 * Site-wide configuration. Change values here rather than in components.
 */
export const siteConfig = {
  /** Public URL of the deployed site, used for canonical links and metadata. */
  url: 'https://drsanskriti.github.io',
  /** Every enquiry submitted through the contact form is emailed here. */
  contactEmail: 'docsans.ti@gmail.com',
  /**
   * Form relay endpoint. FormSubmit forwards the JSON payload to the inbox above
   * without any backend. The very first submission sends an activation email to
   * that inbox; click the link in it once and later enquiries arrive directly.
   *
   * After activation FormSubmit offers a random alias (e.g. `/ajax/a1b2c3…`);
   * swap it in here to keep the address out of the page source.
   */
  formEndpoint: 'https://formsubmit.co/ajax/docsans.ti@gmail.com',
  /** Subject line of enquiry emails. */
  enquirySubject: 'New website enquiry — drsanskriti.github.io',
} as const;

export type SiteConfig = typeof siteConfig;
