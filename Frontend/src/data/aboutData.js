import {
  BriefcaseBusiness,
  Building2,
  Code2,
  Eye,
  Globe,
  Layers,
  ShieldCheck,
  Target,
  Users,
} from 'lucide-react';
import { ROUTES } from '../config/site';

/**
 * Centralized About Us page content grounded in Lunar Orbit Consultancy's LinkedIn profile
 * and public listings. Excludes unverified claims, leadership bios, and invented history.
 */
export const ABOUT_HERO = {
  eyebrow: 'About Us',
  title: 'Consulting For The Next Horizon',
  description:
    'Lunar Orbit Consultancy is an India-based professional services firm with a growing presence across the United States, uniting Staffing & Talent Solutions, Software & IT Consulting, and Business Operations.',
};

export const COMPANY_OVERVIEW = {
  eyebrow: 'Company Overview',
  title: 'Connecting Talent, Technology & Business Solutions',
  lead:
    'Operating in the Staffing and Recruiting industry, Lunar Orbit Consultancy bridges specialized talent acquisition, application engineering, and operational compliance.',
  paragraphs: [
    'According to our official LinkedIn listing, Lunar Orbit Consultancy was founded in 2023 and operates with 51–200 employees. From our base in India—including recruitment operations in Bodakdev, Ahmedabad referenced in LinkedIn posts—we support a growing presence across the United States.',
    'Rather than operating as a single-function agency, we organize our work across three distinct divisions: Staffing & Talent Solutions (including US IT Staffing and Bench Sales), Software & IT Consulting, and Business Operations & Compliance.',
  ],
  highlights: [
    { label: 'Industry', value: 'Staffing and Recruiting' },
    { label: 'Founded & Size', value: '2023 • 51–200 employees (LinkedIn)' },
    { label: 'Presence', value: 'India-based • Growing US Presence' },
  ],
};

export const WHO_WE_ARE = {
  eyebrow: 'Three Business Divisions',
  title: 'Integrated Capabilities Across Staffing, Software & Operations',
  paragraphs: [
    'Our Staffing & Talent Solutions division supports IT staffing, Non-IT staffing, business-function recruitment, contract, full-time, and temp-to-hire engagements—alongside US IT staffing operations covering bench sales recruitment, consultant marketing, submissions, and vendor-client coordination.',
    'Complementing our recruitment practice, our Software & IT Consulting division delivers web, mobile, and enterprise application development, system integration, and product deployment, while Business Operations & Compliance handles payroll, accounting, tax filing, audit readiness, corporate training, and HR solutions.',
  ],
  principles: [
    'Staffing & Talent Solutions (India & US IT Staffing)',
    'Software & IT Consulting (Web, Mobile, Enterprise & Integration)',
    'Business Operations & Compliance (Finance, Audit, Training & HR)',
  ],
};

export const MISSION_VISION = {
  eyebrow: 'Positioning & Direction',
  title: 'Consulting For The Next Horizon',
  mission: {
    icon: Target,
    label: 'Our Focus',
    title: 'Connecting Talent, Technology & Business Solutions',
    description:
      'To support organizations across India and the United States with dependable staffing, software development, and operational compliance services under one coordinated partnership.',
  },
  vision: {
    icon: Eye,
    label: 'Our Presence',
    title: 'India-Based Delivery with Growing US Reach',
    description:
      'To build lasting vendor, client, and candidate relationships grounded in clear communication, structured screening, and adaptable business support.',
  },
};

export const OUR_APPROACH = {
  eyebrow: 'How Our Divisions Work Together',
  title: 'Coordinated Support Across Every Engagement',
  description:
    'Whether an organization needs specialized talent, custom software engineering, or operational back-office support, our workflow stays transparent.',
  pillars: [
    {
      step: '01',
      icon: Users,
      title: 'Staffing & Bench Sales Execution',
      description:
        'Structured candidate screening, consultant marketing, candidate submissions, and interview coordination across IT, Non-IT, and business functions.',
    },
    {
      step: '02',
      icon: Code2,
      title: 'Technical Consulting & Deployment',
      description:
        'End-to-end mobile, web, and enterprise application development, system integration, and product deployment.',
    },
    {
      step: '03',
      icon: Building2,
      title: 'Compliance & Workforce Readiness',
      description:
        'Onboarding support, documentation, payroll, accounting, tax filing, audit readiness, and corporate upskilling.',
    },
  ],
};

export const WHY_LUNAR_ORBIT = {
  eyebrow: 'Why Work With Lunar Orbit',
  title: 'Practical Strengths Across Three Core Practices',
  description:
    'Clear capabilities without inflated statistics or unverified claims.',
  reasons: [
    {
      icon: Globe,
      title: 'India–US Operational Alignment',
      description:
        'An India-based team supporting growing US staffing operations, vendor relationships, and client delivery.',
    },
    {
      icon: BriefcaseBusiness,
      title: 'Flexible Hiring Models',
      description:
        'Support for contract staffing, full-time recruitment, temp-to-hire, and bench sales placement.',
    },
    {
      icon: Layers,
      title: 'Multi-Domain Technical Scope',
      description:
        'Software consulting experience spanning MedTech, Artificial Intelligence, Fintech, Blockchain, Logistics, and Cloud Solutions.',
    },
    {
      icon: ShieldCheck,
      title: 'Compliance & Operations Support',
      description:
        'Dedicated capabilities for onboarding, documentation, payroll, accounting, audit readiness, and HR solutions.',
    },
  ],
};

export const ABOUT_CTA = {
  eyebrow: 'Connect With Us',
  title: 'Discuss Staffing, Consulting, or Operations Support',
  description:
    'Explore our three service divisions or reach out directly to our business or recruitment desk.',
  primaryCta: {
    label: 'Contact Us',
    to: ROUTES.contact,
  },
  secondaryCta: {
    label: 'View Services',
    to: ROUTES.services,
  },
};
