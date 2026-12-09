import {
  Activity,
  Blocks,
  BriefcaseBusiness,
  Building2,
  Cloud,
  Code2,
  Cpu,
  Landmark,
  Truck,
  Users,
} from 'lucide-react';
import { ROUTES } from '../config/site';

/**
 * Centralized Industries & Technology Domains data.
 * Reflects technology and solution domains listed on Lunar Orbit Consultancy's LinkedIn profile,
 * clearly distinguished from confirmed client industry portfolios.
 */
export const INDUSTRIES_HERO = {
  eyebrow: 'Technology & Solution Domains',
  title: 'Domain Capabilities Across Modern Software & Staffing',
  description:
    'Lunar Orbit Consultancy highlights technical and recruitment focus across MedTech, Artificial Intelligence, Fintech, Blockchain, Logistics, and Cloud Solutions.',
};

export const INDUSTRIES_OVERVIEW = {
  eyebrow: 'Domain Clarity',
  title: 'Technology Domains vs. Confirmed Client Portfolios',
  description:
    'The six areas below represent technology and solution domains referenced in Lunar Orbit Consultancy’s LinkedIn service profile across Software & IT Consulting and Staffing.',
  domainNotice:
    'Clarification: These are technology and solution domains—not claimed client logos, partnerships, or published industry case studies.',
};

export const INDUSTRY_SECTORS = [
  {
    id: 'medtech',
    icon: Activity,
    badge: 'Technology Domain',
    accentBg: 'bg-midnight-navy text-lunar-gold',
    title: 'MedTech',
    focusArea: 'Healthcare Technology & Platforms',
    description:
      'Software engineering and specialized IT staffing supporting medical technology platforms, clinical data workflows, and compliant digital health applications.',
    challenge:
      'Healthcare technology teams require engineers who balance rapid product iteration with data privacy and reliability.',
    solution:
      'Targeted IT staffing alongside web, mobile, and enterprise application development with structured documentation support.',
  },
  {
    id: 'artificial-intelligence',
    icon: Cpu,
    badge: 'Technology Domain',
    accentBg: 'bg-orbit-cyan/15 text-orbit-cyan-dark',
    title: 'Artificial Intelligence',
    focusArea: 'AI-Enabled Systems & Automation',
    description:
      'Technical consulting and talent sourcing for AI-driven workflows, data engineering pipelines, and intelligent enterprise software integration.',
    challenge:
      'Connecting applied AI capabilities cleanly into existing production systems and enterprise data infrastructure.',
    solution:
      'Combining software consulting, system integration, and vetted engineering recruitment for practical deployment.',
  },
  {
    id: 'fintech',
    icon: Landmark,
    badge: 'Technology Domain',
    accentBg: 'bg-lunar-gold/20 text-midnight-navy',
    title: 'Fintech',
    focusArea: 'Financial Software & Operations',
    description:
      'Application engineering and staffing capabilities supporting financial platforms, payment integrations, and audit-ready operational workflows.',
    challenge:
      'Financial software demands high reliability, accurate accounting logic, and disciplined compliance documentation.',
    solution:
      'Enterprise application development paired with staffing and Business Operations support covering accounting and audit readiness.',
  },
  {
    id: 'blockchain',
    icon: Blocks,
    badge: 'Technology Domain',
    accentBg: 'bg-secondary-navy text-white',
    title: 'Blockchain',
    focusArea: 'Distributed Ledger Engineering',
    description:
      'Software consulting and specialized engineering recruitment for distributed systems, verification workflows, and decentralized application architectures.',
    challenge:
      'Scarcity of engineers experienced in both distributed ledger protocols and production enterprise integration.',
    solution:
      'Focused technical screening and contract or full-time recruitment tailored to specialized engineering requirements.',
  },
  {
    id: 'logistics',
    icon: Truck,
    badge: 'Technology Domain',
    accentBg: 'bg-orbit-cyan text-white',
    title: 'Logistics',
    focusArea: 'Supply Chain & Operations Tech',
    description:
      'Web, mobile, and enterprise software support for logistics tracking, inventory visibility, and cross-system operational coordination.',
    challenge:
      'Fragmented legacy tools slow real-time coordination across warehouses, carriers, and enterprise ERPs.',
    solution:
      'System integration, product deployment, and contract or temp-to-hire IT staffing to modernize operational workflows.',
  },
  {
    id: 'cloud-solutions',
    icon: Cloud,
    badge: 'Technology Domain',
    accentBg: 'bg-midnight-navy text-orbit-cyan',
    title: 'Cloud Solutions',
    focusArea: 'Cloud Infrastructure & Deployment',
    description:
      'Cloud architecture, product deployment, and US IT staffing for organizations scaling modern cloud-hosted applications.',
    challenge:
      'Maintaining uptime, deployment velocity, and cost-effective infrastructure across growing engineering teams.',
    solution:
      'US IT staffing, bench sales consultant placement, and hands-on cloud consulting across deployment lifecycles.',
  },
];

export const RELATED_SERVICES = {
  eyebrow: 'Related Divisions',
  title: 'Divisions Supporting These Technology Domains',
  description:
    'Explore how our three core business divisions support staffing, software delivery, and operations.',
  items: [
    {
      icon: Users,
      title: 'Staffing & Talent Solutions',
      description: 'IT, Non-IT, contract, full-time, and temp-to-hire staffing.',
      to: `${ROUTES.services}#staffing-talent-solutions`,
    },
    {
      icon: BriefcaseBusiness,
      title: 'US IT Staffing Operations',
      description: 'Bench sales, consultant marketing, and client placement.',
      to: `${ROUTES.services}#us-staffing-operations`,
    },
    {
      icon: Code2,
      title: 'Software & IT Consulting',
      description: 'Mobile, web, enterprise apps, integration, and deployment.',
      to: `${ROUTES.services}#software-it-consulting`,
    },
    {
      icon: Building2,
      title: 'Business Operations & Compliance',
      description: 'Payroll, accounting, tax filing, training, and HR.',
      to: `${ROUTES.services}#business-operations-compliance`,
    },
  ],
};

export const INDUSTRIES_CTA = {
  eyebrow: 'Partner With Us',
  title: 'Need Talent or Software Consulting in These Domains?',
  description:
    'Connect with our team at info@lunarorbitinc.com or send a business enquiry.',
  primaryCta: {
    label: 'Request Talent',
    to: `${ROUTES.contact}?intent=request-talent`,
  },
  secondaryCta: {
    label: 'Explore Services',
    to: ROUTES.services,
  },
};
