import { ROUTES } from '../config/site';

/**
 * Centralized Contact page copy and enquiry form options.
 * Uses publicly listed contact details from src/config/site.js.
 */
export const CONTACT_HERO = {
  eyebrow: 'Contact Us',
  title: 'Connect With Lunar Orbit Consultancy',
  description:
    'Reach our business or recruitment team regarding Staffing & Talent Solutions, Software & IT Consulting, Business Operations, or career opportunities.',
};

export const BUSINESS_ENQUIRY_TYPES = [
  'Staffing & Talent Solutions',
  'US IT Staffing & Bench Sales',
  'Software & IT Consulting',
  'Business Operations & Compliance',
  'Other Business Enquiry',
];

export const GENERAL_ENQUIRY_TYPES = [
  'Candidate / Career Inquiry',
  'Vendor / Partner Inquiry',
  'General Question',
  'Other',
];

export const FORM_DISCLAIMER =
  'Frontend Form Notice: Submitting validates your entries locally in the browser. No enquiry data is transmitted or stored automatically; you can use the generated email link to send your message directly.';

export const CONTACT_FINAL_CTA = {
  eyebrow: 'Consulting For The Next Horizon',
  title: 'Explore Our Divisions & Candidate Pathways',
  description:
    'Review our Staffing, Software Consulting, and Business Operations services or connect with our recruitment desk.',
  primaryCta: {
    label: 'View Services',
    to: ROUTES.services,
  },
  secondaryCta: {
    label: 'Explore Careers',
    to: ROUTES.careers,
  },
};
