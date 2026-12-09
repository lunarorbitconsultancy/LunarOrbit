import {
  Activity,
  Blocks,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  Cloud,
  Code2,
  Compass,
  Cpu,
  FileSearch,
  Landmark,
  Radar,
  ShieldCheck,
  UserCheck,
  Users,
} from 'lucide-react';
import { ROUTES } from '../config/site';

/**
 * Centralized Homepage content grounded in Lunar Orbit Consultancy's LinkedIn profile
 * and public listings. Sample insights remain clearly marked as illustrative.
 */

export const HERO_CONTENT = {
  eyebrow: 'Consulting For The Next Horizon',
  headline: 'Connecting Talent. Empowering Technology. Shaping Tomorrow.',
  supportingCopy:
    'Connecting Talent, Technology & Business Solutions. Lunar Orbit Consultancy is an India-based professional services firm with a growing presence across the United States—delivering Staffing & Talent Solutions, Software & IT Consulting, and Business Operations.',
  primaryCta: {
    label: 'Hire Top Talent',
    to: `${ROUTES.contact}?intent=request-talent`,
  },
  secondaryCta: {
    label: 'Explore Careers',
    to: ROUTES.careers,
  },
  highlights: [
    'Staffing & Talent Solutions',
    'Software & IT Consulting',
    'Business Operations & Compliance',
  ],
};

export const INTRO_CONTENT = {
  eyebrow: 'About Lunar Orbit',
  title: 'Connecting Talent, Technology & Business Solutions',
  paragraphs: [
    'Listed on LinkedIn in Staffing and Recruiting (founded 2023, 51–200 employees), Lunar Orbit Consultancy is an India-based professional services firm with a growing presence across the United States.',
    'Our work spans three integrated business divisions—Staffing & Talent Solutions, Software & IT Consulting, and Business Operations & Compliance—helping organizations align specialized professionals and technical delivery with operational needs.',
  ],
  pillars: [
    'India-based with growing US presence',
    'IT, Non-IT & US Bench Sales staffing',
    'Software delivery & business operations',
  ],
  cta: {
    label: 'Learn About Us',
    to: ROUTES.about,
  },
};

export const SERVICES_SECTION = {
  eyebrow: 'Our Divisions & Services',
  title: 'Three Integrated Business Divisions Built for Delivery',
  description:
    'Core capabilities across US and India staffing, software engineering, and business operations support.',
  items: [
    {
      id: 'staffing-talent-solutions',
      icon: Users,
      title: 'Staffing & Talent Solutions',
      description:
        'IT and Non-IT staffing, business-function recruitment, contract, full-time, temp-to-hire, screening, onboarding, and compliance support.',
      to: `${ROUTES.services}#staffing-talent-solutions`,
      linkLabel: 'Learn More',
    },
    {
      id: 'us-staffing-operations',
      icon: BriefcaseBusiness,
      title: 'US IT Staffing Operations',
      description:
        'Bench sales recruitment, consultant marketing, candidate submissions, vendor and client relationships, interview coordination, and placement support.',
      to: `${ROUTES.services}#us-staffing-operations`,
      linkLabel: 'Learn More',
    },
    {
      id: 'software-it-consulting',
      icon: Code2,
      title: 'Software & IT Consulting',
      description:
        'Mobile, web, and enterprise application development, system integration, and product deployment across modern cloud and AI stacks.',
      to: `${ROUTES.services}#software-it-consulting`,
      linkLabel: 'Learn More',
    },
    {
      id: 'business-operations-compliance',
      icon: Building2,
      title: 'Business Operations & Compliance',
      description:
        'Payroll processing, accounting services, tax filing, audit readiness, documentation support, corporate training, upskilling, and HR solutions.',
      to: `${ROUTES.services}#business-operations-compliance`,
      linkLabel: 'Learn More',
    },
  ],
};

export const INDUSTRIES_SECTION = {
  eyebrow: 'Technology & Solution Domains',
  title: 'Key Technology Domains Mentioned Across Our Practice',
  description:
    'Solution domains highlighted on LinkedIn across our software consulting and technical staffing focus—distinct from confirmed client case studies.',
  items: [
    {
      id: 'medtech',
      icon: Activity,
      title: 'MedTech',
      focusTag: 'Technology Domain',
      description:
        'Technical talent and application engineering supporting healthcare technology and medical software platforms.',
    },
    {
      id: 'artificial-intelligence',
      icon: Cpu,
      title: 'Artificial Intelligence',
      focusTag: 'Technology Domain',
      description:
        'AI-enabled application development, data engineering, and intelligent automation capabilities.',
    },
    {
      id: 'fintech',
      icon: Landmark,
      title: 'Fintech',
      focusTag: 'Technology Domain',
      description:
        'Engineering and staffing support for financial software, payment workflows, and enterprise systems.',
    },
    {
      id: 'cloud-solutions',
      icon: Cloud,
      title: 'Cloud, Blockchain & Logistics',
      focusTag: 'Technology Domains',
      description:
        'Scalable cloud architecture, distributed ledger exploration, and logistics platform engineering.',
    },
  ],
};

export const WHY_CHOOSE_SECTION = {
  eyebrow: 'Why Choose Lunar Orbit',
  title: 'Integrated Staffing, Technology & Operations Under One Roof',
  description:
    'A practical service model connecting recruitment execution, software delivery, and administrative readiness.',
  differentiators: [
    {
      icon: Compass,
      title: 'Cross-Border India–US Coordination',
      description:
        'India-based delivery and recruitment operations supporting growing US staffing, bench sales, and vendor-client relationships.',
    },
    {
      icon: ShieldCheck,
      title: 'Structured Screening & Onboarding',
      description:
        'Candidate screening, interview coordination, documentation support, and onboarding workflows built for consistency.',
    },
    {
      icon: Blocks,
      title: 'Software & Engineering Depth',
      description:
        'Hands-on software consulting across web, mobile, enterprise applications, system integration, and product deployment.',
    },
    {
      icon: CheckCircle2,
      title: 'Operational & HR Continuity',
      description:
        'Integrated payroll, accounting, tax filing, audit readiness, corporate training, and HR solutions.',
    },
  ],
};

export const PROCESS_SECTION = {
  eyebrow: 'Recruitment Process',
  title: 'A Clear Four-Stage Staffing Workflow',
  description:
    'From initial requirement alignment to onboarding, our workflow keeps clients, vendors, and candidates informed.',
  stages: [
    {
      step: '01',
      icon: FileSearch,
      title: 'Requirement',
      description:
        'Align with clients and vendors on role specifications, engagement type (contract, full-time, or temp-to-hire), and timelines.',
    },
    {
      step: '02',
      icon: Radar,
      title: 'Sourcing',
      description:
        'Targeted candidate sourcing, consultant marketing, and bench sales outreach across relevant technical and business networks.',
    },
    {
      step: '03',
      icon: UserCheck,
      title: 'Screening',
      description:
        'Structured candidate screening, submission preparation, and coordinated interview scheduling.',
    },
    {
      step: '04',
      icon: CheckCircle2,
      title: 'Placement',
      description:
        'Offer coordination, onboarding, compliance documentation, and ongoing placement support.',
    },
  ],
};

export const DUAL_AUDIENCE_SECTION = {
  eyebrow: 'Two Pathways',
  title: 'Serving Organizations & Technology Professionals',
  description:
    'Explore client staffing and consulting solutions, or connect with our recruitment team for career opportunities.',
  clientPathway: {
    badge: 'For Clients',
    title: 'Staffing, Software Consulting & Operations Support',
    description:
      'Partner with Lunar Orbit Consultancy across IT and Non-IT staffing, US bench sales, software engineering, and business operations.',
    highlights: [
      'Contract, full-time, and temp-to-hire staffing models',
      'Web, mobile, enterprise app development & integration',
      'Payroll, accounting, HR, and compliance support',
    ],
    cta: {
      label: 'Hire Talent',
      to: `${ROUTES.contact}?intent=request-talent`,
    },
  },
  candidatePathway: {
    badge: 'For Candidates',
    title: 'Connect with Our Recruitment Team',
    description:
      'Explore opportunities across US IT staffing, bench sales consulting, software engineering, and business functions.',
    highlights: [
      'Direct coordination with hr@lunarorbitinc.com',
      'Structured screening and interview preparation',
      'Opportunities across India and US client engagements',
    ],
    cta: {
      label: 'Explore Careers',
      to: ROUTES.careers,
    },
  },
};

export const INSIGHTS_SECTION = {
  eyebrow: 'Latest Insights',
  title: 'Perspectives on US IT Staffing & Technology',
  description:
    'Illustrative sample articles below are placeholders until replaced with approved company publications.',
  articles: [
    {
      id: 'sample-1',
      category: 'US IT Staffing • Sample',
      dateLabel: 'Illustrative',
      title: 'Coordinating Bench Sales & Vendor Relationships in US IT Staffing',
      excerpt:
        'Illustrative sample: How structured consultant marketing, clear submissions, and timely interview coordination improve placement outcomes.',
      to: ROUTES.insights,
      readLabel: 'Read sample',
    },
    {
      id: 'sample-2',
      category: 'Bench Sales • Sample',
      dateLabel: 'Illustrative',
      title: 'Temp-to-Hire vs. Contract Staffing for Growing Tech Teams',
      excerpt:
        'Illustrative sample: Weighing project urgency, onboarding readiness, and long-term team alignment across staffing models.',
      to: ROUTES.insights,
      readLabel: 'Read sample',
    },
    {
      id: 'sample-3',
      category: 'AI & Cloud • Sample',
      dateLabel: 'Illustrative',
      title: 'Building Scalable Cloud & AI Applications with Integrated Teams',
      excerpt:
        'Illustrative sample: Connecting software architecture, system integration, and specialized engineering talent.',
      to: ROUTES.insights,
      readLabel: 'Read sample',
    },
  ],
};

export const FINAL_CTA_SECTION = {
  eyebrow: 'Consulting For The Next Horizon',
  title: 'Connect With Lunar Orbit Consultancy',
  description:
    'Reach out to discuss staffing requirements, software consulting projects, or career opportunities.',
  primaryCta: {
    label: 'Contact Us',
    to: ROUTES.contact,
  },
  secondaryCta: {
    label: 'For Clients',
    to: ROUTES.forClients,
  },
};
