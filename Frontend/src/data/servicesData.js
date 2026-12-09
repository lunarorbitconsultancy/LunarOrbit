import {
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  Code2,
  Compass,
  Layers,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { ROUTES } from '../config/site';

/**
 * Centralized Services page data reflecting Lunar Orbit Consultancy's three business divisions
 * from official LinkedIn listings and public posts.
 */
export const SERVICES_HERO = {
  eyebrow: 'Services & Divisions',
  title: 'Staffing, Software Consulting & Business Operations',
  description:
    'Three integrated business divisions connecting specialized talent, software engineering, and operational compliance across India and the United States.',
  cta: {
    label: 'Request Talent',
    to: `${ROUTES.contact}?intent=request-talent`,
  },
};

export const SERVICES_OVERVIEW = {
  eyebrow: 'Business Divisions',
  title: 'Structured Solutions Across Three Core Divisions',
  description:
    'Lunar Orbit Consultancy organizes its services into Staffing & Talent Solutions (including US IT Staffing & Bench Sales), Software & IT Consulting, and Business Operations & Compliance.',
  note: 'Capabilities reflect official LinkedIn listings. Visa sponsorship support is noted subject to verification.',
};

export const BUSINESS_DIVISIONS = [
  {
    id: 'staffing-talent-solutions',
    icon: Users,
    tag: 'Division 01',
    accentBg: 'bg-midnight-navy text-lunar-gold',
    title: 'Staffing & Talent Solutions',
    summary:
      'Comprehensive IT, Non-IT, and business-function recruitment across contract, full-time, and temp-to-hire models, backed by structured screening and onboarding.',
    offerings: [
      'IT Staffing',
      'Non-IT Staffing',
      'Business-function Recruitment',
      'Contract Staffing',
      'Full-time Recruitment',
      'Temp-to-Hire',
      'Candidate Screening',
      'Onboarding and Compliance Support',
      'Visa Sponsorship Support, including H-1B (subject to verification)',
    ],
    idealFor: 'Organizations scaling IT, Non-IT, and functional teams across India and the US.',
  },
  {
    id: 'us-staffing-operations',
    icon: BriefcaseBusiness,
    tag: 'US IT Staffing',
    accentBg: 'bg-orbit-cyan/15 text-orbit-cyan-dark',
    title: 'US IT Staffing & Bench Sales Operations',
    summary:
      'Dedicated US staffing execution focused on bench sales recruitment, consultant marketing, vendor-client coordination, and end-to-end placement support.',
    offerings: [
      'Bench Sales Recruitment',
      'Consultant Marketing',
      'Candidate Submissions',
      'Vendor and Client Relationships',
      'Interview Coordination',
      'Talent Placement Support',
    ],
    idealFor: 'US prime vendors, implementation partners, and enterprise hiring teams.',
  },
  {
    id: 'software-it-consulting',
    icon: Code2,
    tag: 'Division 02',
    accentBg: 'bg-lunar-gold/20 text-midnight-navy',
    title: 'Software & IT Consulting',
    summary:
      'End-to-end application development, system integration, and product deployment across modern cloud, AI, fintech, and healthcare technology stacks.',
    offerings: [
      'Mobile Application Development',
      'Web Application Development',
      'Enterprise Application Development',
      'System Integration',
      'Product Deployment',
    ],
    domains: [
      'MedTech',
      'Artificial Intelligence',
      'Fintech',
      'Blockchain',
      'Logistics',
      'Cloud Solutions',
    ],
    idealFor: 'Businesses building, integrating, or deploying custom software products.',
  },
  {
    id: 'business-operations-compliance',
    icon: Building2,
    tag: 'Division 03',
    accentBg: 'bg-secondary-navy text-white',
    title: 'Business Operations & Compliance',
    summary:
      'Back-office financial, compliance, training, and HR services designed to keep growing organizations audit-ready and operationally aligned.',
    offerings: [
      'Payroll Processing',
      'Accounting Services',
      'Tax Filing',
      'Audit Readiness',
      'Documentation Support',
      'Corporate Training',
      'Employee Upskilling',
      'HR Solutions',
    ],
    idealFor: 'Growing firms seeking integrated finance, compliance, HR, and training support.',
  },
];

export const SERVICE_BENEFITS = {
  eyebrow: 'Service Advantages',
  title: 'Why Organizations Choose Our Three-Division Model',
  description:
    'Connecting recruitment, technology delivery, and operational compliance reduces vendor fragmentation.',
  items: [
    {
      icon: Compass,
      title: 'India–US Staffing Alignment',
      description:
        'India-based recruiting and operations teams supporting growing US staffing and bench sales workflows.',
    },
    {
      icon: ShieldCheck,
      title: 'Compliance & Documentation Focus',
      description:
        'Structured onboarding, documentation support, payroll, accounting, and audit-readiness capabilities.',
    },
    {
      icon: Layers,
      title: 'Technical & Business Breadth',
      description:
        'Coverage spanning IT and Non-IT staffing, software engineering, and corporate upskilling.',
    },
    {
      icon: CheckCircle2,
      title: 'Clear Engagement Pathways',
      description:
        'Flexible support across contract, temp-to-hire, full-time recruitment, and project consulting.',
    },
  ],
};

export const DELIVERY_APPROACH = {
  eyebrow: 'Our Delivery Approach',
  title: 'Structured Execution Across Every Division',
  description:
    'A transparent four-stage workflow from initial scoping to onboarding and ongoing support.',
  steps: [
    {
      step: '01',
      title: 'Discovery & Alignment',
      description:
        'Clarify role specifications, technical scope, engagement model, or operational requirements.',
    },
    {
      step: '02',
      title: 'Sourcing & Architecture',
      description:
        'Execute targeted recruiting, consultant marketing, or technical solution planning.',
    },
    {
      step: '03',
      title: 'Screening & Coordination',
      description:
        'Conduct candidate screening, prepare submissions, and coordinate client or vendor interviews.',
    },
    {
      step: '04',
      title: 'Onboarding & Support',
      description:
        'Complete onboarding documentation, deployment, and ongoing operational or HR continuity.',
    },
  ],
};

export const SERVICES_FAQ = {
  eyebrow: 'Frequently Asked Questions',
  title: 'Common Questions About Our Divisions',
  description:
    'Key details about our staffing models, software consulting, and business operations support.',
  items: [
    {
      id: 'faq-divisions',
      question: 'What are Lunar Orbit Consultancy’s core business divisions?',
      answer:
        'Our work is organized into three divisions: Staffing & Talent Solutions (including US IT Staffing and Bench Sales), Software & IT Consulting, and Business Operations & Compliance.',
    },
    {
      id: 'faq-staffing',
      question: 'Which staffing and US IT recruitment services do you provide?',
      answer:
        'We support IT staffing, Non-IT staffing, business-function recruitment, contract staffing, full-time recruitment, and temp-to-hire, as well as US bench sales recruitment, consultant marketing, candidate submissions, vendor/client relationships, and interview coordination.',
    },
    {
      id: 'faq-visa',
      question: 'Do you support visa sponsorship such as H-1B?',
      answer:
        'Visa sponsorship support (including H-1B) is listed among our capabilities, subject to case-by-case verification and applicable legal and eligibility requirements.',
    },
    {
      id: 'faq-operations',
      question: 'What is included in Business Operations & Compliance?',
      answer:
        'Our Business Operations & Compliance division covers payroll processing, accounting services, tax filing, audit readiness, documentation support, corporate training, employee upskilling, and HR solutions.',
    },
  ],
};

export const SERVICES_CTA = {
  eyebrow: 'Get Started',
  title: 'Need Staffing, Software Consulting, or Operations Support?',
  description:
    'Contact our team at info@lunarorbitinc.com or submit an enquiry to discuss your requirements.',
  primaryCta: {
    label: 'Request Talent',
    to: `${ROUTES.contact}?intent=request-talent`,
  },
  secondaryCta: {
    label: 'For Clients',
    to: ROUTES.forClients,
  },
};
