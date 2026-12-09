/**
 * Centralized site metadata, navigation structure, verified public contact details,
 * and footer links for Lunar Orbit Consultancy.
 */

export const ROUTES = {
  home: '/',
  about: '/about',
  services: '/services',
  industries: '/industries',
  forClients: '/for-clients',
  careers: '/careers',
  insights: '/insights',
  contact: '/contact',
};

export const SITE_INFO = {
  name: 'Lunar Orbit Consultancy',
  shortName: 'Lunar Orbit',
  tagline: 'Consulting For The Next Horizon',
  supportingHeadline: 'Connecting Talent, Technology & Business Solutions.',
  industry: 'Staffing and Recruiting',
  foundedYear: '2023 (LinkedIn listing)',
  companySize: '51–200 employees (LinkedIn listing)',
  footerSummary:
    'An India-based professional services firm with a growing presence across the United States, connecting Staffing & Talent Solutions, Software & IT Consulting, and Business Operations.',
  primaryCta: {
    label: 'Request Talent',
    to: `${ROUTES.contact}?intent=request-talent`,
  },
  // Publicly listed contact details from LinkedIn & lunarorbitinc.com
  contact: {
    email: 'info@lunarorbitinc.com',
    recruitmentEmail: 'hr@lunarorbitinc.com',
    phone: '+91 77780 17767',
    phoneHref: 'tel:+917778017767',
    website: 'https://lunarorbitinc.com/',
    presence: 'India-based firm with growing US presence',
    recruitmentLocation: 'Bodakdev, Ahmedabad (mentioned in LinkedIn posts)',
    // Set a verified street address only after independent confirmation
    verifiedOfficeAddress: '',
  },
  socialLinks: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/company/lunar-orbit-consultancy/',
    },
  ],
};

export const NAV_ITEMS = [
  { label: 'About Us', to: ROUTES.about },
  {
    label: 'Services',
    to: ROUTES.services,
    children: [
      {
        label: 'Staffing & Talent Solutions',
        description: 'IT, Non-IT, contract, full-time, and temp-to-hire staffing',
        to: `${ROUTES.services}#staffing-talent-solutions`,
      },
      {
        label: 'Software & IT Consulting',
        description: 'Mobile, web, enterprise apps, integration, and deployment',
        to: `${ROUTES.services}#software-it-consulting`,
      },
      {
        label: 'Business Operations & Compliance',
        description: 'Payroll, accounting, tax, audit readiness, and HR',
        to: `${ROUTES.services}#business-operations-compliance`,
      },
      {
        label: 'View All Services',
        description: 'Explore all divisions and US IT staffing operations',
        to: ROUTES.services,
      },
    ],
  },
  {
    label: 'Industries',
    to: ROUTES.industries,
    children: [
      {
        label: 'Information Technology',
        description: 'Software engineering, enterprise systems, and IT staffing',
        to: ROUTES.industries,
      },
      {
        label: 'Healthcare & MedTech',
        description: 'Medical technology platforms and clinical data workflows',
        to: `${ROUTES.industries}#medtech`,
      },
      {
        label: 'Banking & Fintech',
        description: 'Financial software, payments, and audit-ready systems',
        to: `${ROUTES.industries}#fintech`,
      },
      {
        label: 'Logistics',
        description: 'Supply chain tracking and operational coordination tech',
        to: `${ROUTES.industries}#logistics`,
      },
      {
        label: 'Cloud & AI Solutions',
        description: 'Cloud infrastructure, deployment, and applied AI',
        to: `${ROUTES.industries}#cloud-solutions`,
      },
      {
        label: 'View All Industries',
        description: 'Browse all technology and solution domains',
        to: ROUTES.industries,
      },
    ],
  },
  { label: 'For Clients', to: ROUTES.forClients },
  { label: 'Careers', to: ROUTES.careers },
  { label: 'Insights', to: ROUTES.insights },
  { label: 'Contact Us', to: ROUTES.contact },
];

export const FOOTER_COLUMNS = [
  {
    title: 'Company',
    links: [
      { label: 'About Us', to: ROUTES.about },
      { label: 'Industries & Domains', to: ROUTES.industries },
      { label: 'Insights', to: ROUTES.insights },
      { label: 'Contact Us', to: ROUTES.contact },
    ],
  },
  {
    title: 'Divisions',
    links: [
      {
        label: 'Staffing & Talent Solutions',
        to: `${ROUTES.services}#staffing-talent-solutions`,
      },
      {
        label: 'US IT Staffing Operations',
        to: `${ROUTES.services}#us-staffing-operations`,
      },
      {
        label: 'Software & IT Consulting',
        to: `${ROUTES.services}#software-it-consulting`,
      },
      {
        label: 'Business Operations & Compliance',
        to: `${ROUTES.services}#business-operations-compliance`,
      },
    ],
  },
  {
    title: 'Clients & Candidates',
    links: [
      { label: 'For Clients', to: ROUTES.forClients },
      { label: 'Request Talent', to: `${ROUTES.contact}?intent=request-talent` },
      { label: 'Careers', to: ROUTES.careers },
      { label: 'Candidate Inquiry', to: `${ROUTES.contact}?intent=candidate` },
    ],
  },
];

export function getValidSocialLinks() {
  return SITE_INFO.socialLinks.filter((item) => {
    if (!item.url) return false;
    try {
      const parsed = new URL(item.url);
      return parsed.protocol === 'https:' || parsed.protocol === 'http:';
    } catch {
      return false;
    }
  });
}
