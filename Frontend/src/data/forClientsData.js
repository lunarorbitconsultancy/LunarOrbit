import {
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  Clock,
  Code2,
  Handshake,
  Users,
} from 'lucide-react';
import { ROUTES } from '../config/site';

/**
 * Centralized For Clients page content grounded in Lunar Orbit Consultancy's
 * three business divisions and US IT staffing operations.
 */
export const FOR_CLIENTS_HERO = {
  eyebrow: 'For Clients',
  title: 'Staffing, Software Consulting & Business Operations Solutions',
  description:
    'Partner with Lunar Orbit Consultancy to source IT and Non-IT talent, deliver software applications, and streamline payroll, compliance, and HR operations.',
  cta: {
    label: 'Request Talent',
    to: `${ROUTES.contact}?intent=request-talent`,
  },
};

export const CLIENT_SOLUTIONS = {
  eyebrow: 'Client Solutions',
  title: 'Three Divisions Supporting Your Organization',
  description:
    'Engage one division or combine staffing, engineering, and operational support as your business grows.',
  divisions: [
    {
      icon: Users,
      title: 'Staffing & Recruitment',
      summary:
        'IT Staffing, Non-IT Staffing, and Business-function Recruitment across contract, full-time, and temp-to-hire engagements.',
      points: [
        'Candidate screening and structured evaluation',
        'Onboarding and compliance documentation support',
        'Visa sponsorship support, including H-1B (subject to verification)',
      ],
      to: `${ROUTES.services}#staffing-talent-solutions`,
    },
    {
      icon: Code2,
      title: 'Software & IT Consulting',
      summary:
        'Custom engineering across mobile, web, and enterprise applications, system integration, and product deployment.',
      points: [
        'Mobile, web & enterprise application development',
        'System integration and product deployment',
        'Domain focus: MedTech, AI, Fintech, Blockchain, Logistics & Cloud',
      ],
      to: `${ROUTES.services}#software-it-consulting`,
    },
    {
      icon: Building2,
      title: 'Business Operations & Compliance',
      summary:
        'Operational back-office capabilities spanning finance, audit readiness, corporate training, and HR solutions.',
      points: [
        'Payroll processing, accounting services & tax filing',
        'Audit readiness and documentation support',
        'Corporate training, employee upskilling & HR solutions',
      ],
      to: `${ROUTES.services}#business-operations-compliance`,
    },
  ],
};

export const US_STAFFING_OPS = {
  eyebrow: 'US IT Staffing Operations',
  title: 'Bench Sales & Vendor-Client Coordination',
  description:
    'With an India-based team supporting a growing US presence, our US IT staffing operations bridge consultants, prime vendors, and hiring clients.',
  capabilities: [
    'Bench Sales Recruitment',
    'Consultant Marketing',
    'Candidate Submissions',
    'Vendor and Client Relationships',
    'Interview Coordination',
    'Talent Placement Support',
  ],
};

export const ENGAGEMENT_PATHWAYS = {
  eyebrow: 'Engagement Pathways',
  title: 'Flexible Models Aligned With Your Hiring Timeline',
  description:
    'Select the engagement structure that fits your project scope and internal headcount plan.',
  pathways: [
    {
      icon: Clock,
      title: 'Contract Staffing',
      description:
        'Bring in specialized IT or Non-IT professionals for defined project milestones and delivery sprints.',
    },
    {
      icon: Handshake,
      title: 'Temp-to-Hire',
      description:
        'Evaluate consultant performance and team fit on active initiatives before transitioning to full-time.',
    },
    {
      icon: CheckCircle2,
      title: 'Full-Time Recruitment',
      description:
        'Direct-hire recruiting across technology and core business functions for long-term team growth.',
    },
    {
      icon: BriefcaseBusiness,
      title: 'Project & Operations Support',
      description:
        'Engage Software & IT Consulting or Business Operations & Compliance services tailored to your roadmap.',
    },
  ],
};

export const FOR_CLIENTS_CTA = {
  eyebrow: 'Start a Client Enquiry',
  title: 'Ready to Discuss Your Hiring or Consulting Requirements?',
  description:
    'Share your role specifications, vendor requirements, or project scope with our business team.',
  primaryCta: {
    label: 'Request Talent',
    to: `${ROUTES.contact}?intent=request-talent`,
  },
  secondaryCta: {
    label: 'Explore Services',
    to: ROUTES.services,
  },
};
