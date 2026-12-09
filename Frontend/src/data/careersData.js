import {
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  Code2,
  Compass,
  FileText,
  Handshake,
  MessageSquare,
  ShieldCheck,
  UserCheck,
  Users,
} from 'lucide-react';
import { ROUTES } from '../config/site';

/**
 * Centralized Careers page content.
 * Fictional job vacancies have been removed; only verified recruitment tracks
 * and configurable recruitment contact details are shown.
 */
export const CAREERS_HERO = {
  eyebrow: 'Careers',
  title: 'Explore Opportunities With Lunar Orbit Consultancy',
  description:
    'Connect with our recruitment team for opportunities across US IT staffing, bench sales consulting, software engineering, and corporate operations.',
  cta: {
    label: 'Submit Your Resume',
    href: '#submit-resume',
  },
};

export const WHY_CAREERS = {
  eyebrow: 'For Candidates',
  title: 'Why Explore Opportunities With Us',
  description:
    'We support candidates across India and US client engagements with transparent communication and structured evaluation.',
  benefits: [
    {
      icon: Compass,
      title: 'Role & Engagement Clarity',
      description:
        'Clear alignment on contract, temp-to-hire, or full-time expectations before client submission.',
    },
    {
      icon: MessageSquare,
      title: 'Coordinated Interview Support',
      description:
        'Direct scheduling, vendor-client coordination, and timely feedback throughout interview stages.',
    },
    {
      icon: ShieldCheck,
      title: 'Onboarding & Compliance',
      description:
        'Structured onboarding, documentation support, and HR continuity once placed.',
    },
    {
      icon: Handshake,
      title: 'India & US Pathways',
      description:
        'Opportunities spanning our India recruitment hub (Bodakdev, Ahmedabad) and US client engagements.',
    },
  ],
};

export const OPPORTUNITY_TRACKS = {
  eyebrow: 'Recruitment Tracks',
  title: 'Areas Where We Connect Talent',
  notice:
    'No specific live vacancies are currently published on this website. Share your profile with hr@lunarorbitinc.com to be considered for active and upcoming searches.',
  tracks: [
    {
      id: 'track-us-it',
      icon: BriefcaseBusiness,
      title: 'US IT Staffing & Bench Sales',
      focus: 'US Client & Vendor Placements',
      description:
        'Consultant marketing, contract placements, temp-to-hire, and full-time US technology roles across software, cloud, AI, and enterprise systems.',
    },
    {
      id: 'track-software',
      icon: Code2,
      title: 'Software & Application Engineering',
      focus: 'Web, Mobile & Enterprise Apps',
      description:
        'Opportunities for mobile, web, and enterprise application developers, system integrators, and product deployment specialists.',
    },
    {
      id: 'track-staffing-ops',
      icon: Users,
      title: 'IT & Non-IT Recruitment',
      focus: 'Bodakdev, Ahmedabad & Remote',
      description:
        'Internal recruiting, bench sales recruitment, business-function hiring, and talent coordination roles supporting India and US operations.',
    },
    {
      id: 'track-business-ops',
      icon: Building2,
      title: 'Business Operations, Finance & HR',
      focus: 'Operations & Compliance',
      description:
        'Roles supporting payroll processing, accounting services, tax filing, audit readiness, corporate training, and HR solutions.',
    },
  ],
};

export const CANDIDATE_PROCESS = {
  eyebrow: 'Recruitment Process',
  title: 'What to Expect When You Apply',
  description:
    'A clear four-stage journey from profile submission to onboarding.',
  stages: [
    {
      step: '01',
      icon: FileText,
      title: 'Resume Submission',
      description:
        'Send your updated resume to hr@lunarorbitinc.com or submit an inquiry via our Contact page.',
    },
    {
      step: '02',
      icon: UserCheck,
      title: 'Candidate Screening',
      description:
        'Our recruitment team reviews your technical stack, domain background, and engagement preferences.',
    },
    {
      step: '03',
      icon: MessageSquare,
      title: 'Submissions & Interviews',
      description:
        'Qualified profiles are presented to hiring clients or vendors with coordinated interview scheduling.',
    },
    {
      step: '04',
      icon: CheckCircle2,
      title: 'Onboarding & Placement',
      description:
        'Structured documentation, compliance readiness, and onboarding support as you begin your role.',
    },
  ],
};

export const CANDIDATE_GUIDANCE = {
  eyebrow: 'Candidate Guidance',
  title: 'Preparing Your Profile for Technical & US Staffing Searches',
  description:
    'Practical ways to help our recruitment team match your experience quickly.',
  tips: [
    {
      title: 'Detail Core Stacks & Project Ownership',
      description:
        'Clearly list production technologies, system integration experience, and your specific responsibilities on recent projects.',
    },
    {
      title: 'State Location & Work Preferences',
      description:
        'Indicate your preferred engagement model (contract, temp-to-hire, or full-time) and location or remote availability.',
    },
    {
      title: 'Keep Contact Details Current',
      description:
        'Include an active email and phone number so our recruiting desk can coordinate interviews promptly.',
    },
  ],
};

export const RESUME_CTA = {
  eyebrow: 'Submit Your Resume',
  title: 'Connect With Our Recruitment Desk',
  description:
    'Email your resume directly to our recruitment team or send a candidate inquiry online.',
  secondaryCta: {
    label: 'Candidate Inquiry Form',
    to: `${ROUTES.contact}?intent=candidate`,
  },
};
