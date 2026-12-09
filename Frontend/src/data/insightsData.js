/**
 * Centralized editorial Insights articles.
 * Categories reflect Lunar Orbit Consultancy's focus areas; sample articles below
 * are clearly labeled as illustrative placeholders until approved company articles are published.
 */

export const INSIGHT_CATEGORIES = [
  'All',
  'US IT Staffing',
  'Bench Sales',
  'Recruitment',
  'Technology Trends',
  'AI',
  'Cloud',
  'Career Development',
];

export const INSIGHTS_HERO = {
  eyebrow: 'Insights',
  title: 'Perspectives on US IT Staffing, Technology & Careers',
  description:
    'Editorial topics covering US IT staffing, bench sales, recruitment, AI, cloud solutions, and career development. Sample articles below are illustrative until replaced with approved company content.',
};

export const SAMPLE_ARTICLES = [
  {
    id: 'art-1',
    slug: 'coordinating-bench-sales-and-vendor-relationships',
    category: 'Bench Sales',
    dateLabel: 'Illustrative Sample',
    readTime: '5 min read',
    featured: true,
    coverTheme: 'orbital-navy',
    title: 'Coordinating Bench Sales & Vendor Relationships in US IT Staffing',
    excerpt:
      'Illustrative sample: Practical ways consultant marketing, accurate candidate submissions, and clear vendor communication improve placement consistency.',
    takeaways: [
      'Align consultant profiles cleanly with client and vendor requirements before submission.',
      'Maintain transparent interview coordination and feedback loops.',
      'Pair technical placement support with timely onboarding documentation.',
    ],
    body: [
      'Effective US IT staffing depends on trust between consultants, prime vendors, and hiring clients. When bench sales recruitment is rushed through generic mass submissions, vendor relationships weaken and interview conversion drops.',
      'A disciplined consultant marketing workflow focuses on accuracy: verifying technical readiness, confirming availability, and tailoring submissions to the exact project scope.',
      'Coordinating interviews promptly and supporting onboarding documentation helps bridge the gap from initial submission to successful talent placement.',
    ],
  },
  {
    id: 'art-2',
    slug: 'temp-to-hire-vs-contract-staffing',
    category: 'US IT Staffing',
    dateLabel: 'Illustrative Sample',
    readTime: '4 min read',
    featured: false,
    coverTheme: 'cyan-grid',
    title: 'Temp-to-Hire vs. Contract Staffing for Growing Engineering Teams',
    excerpt:
      'Illustrative sample: Choosing between contract staffing, temp-to-hire, and full-time recruitment based on project timelines.',
    takeaways: [
      'Contract staffing accelerates specialized delivery for time-bound initiatives.',
      'Temp-to-hire offers a structured evaluation window before permanent conversion.',
      'Clear onboarding and compliance support keep transitions smooth.',
    ],
    body: [
      'Technology leaders balancing urgent project milestones with long-term team planning often combine contract staffing, temp-to-hire, and full-time recruitment.',
      'Contract staffing works well for defined application builds or system integrations, while temp-to-hire allows teams to assess collaboration on live deliverables before extending a permanent offer.',
      'Supporting every model with consistent candidate screening and compliance onboarding reduces friction for hiring managers.',
    ],
  },
  {
    id: 'art-3',
    slug: 'applied-ai-and-enterprise-integration',
    category: 'AI',
    dateLabel: 'Illustrative Sample',
    readTime: '5 min read',
    featured: false,
    coverTheme: 'gold-rings',
    title: 'Integrating Applied AI Capabilities into Enterprise Applications',
    excerpt:
      'Illustrative sample: Connecting AI workflows with reliable web, mobile, and enterprise system integration.',
    takeaways: [
      'AI features require dependable data pipelines and system integration.',
      'Security and auditability matter from prototype through product deployment.',
      'Cross-functional teams pair software engineering with domain context.',
    ],
    body: [
      'As organizations adopt Artificial Intelligence across MedTech, Fintech, and Logistics platforms, the hardest work often lies in integrating AI components cleanly into existing enterprise applications.',
      'Successful product deployment depends on solid API contracts, scalable cloud infrastructure, and thorough testing before customer rollout.',
      'Pairing software consulting with targeted technical staffing helps teams move reliably from experimentation to production.',
    ],
  },
  {
    id: 'art-4',
    slug: 'cloud-solutions-and-product-deployment',
    category: 'Cloud',
    dateLabel: 'Illustrative Sample',
    readTime: '4 min read',
    featured: false,
    coverTheme: 'indigo-arc',
    title: 'Cloud Solutions & Reliable Product Deployment Practices',
    excerpt:
      'Illustrative sample: Key considerations when deploying web, mobile, and enterprise applications to cloud environments.',
    takeaways: [
      'Standardized deployment pipelines reduce release risk.',
      'Cloud architecture should align with operational budgets and uptime goals.',
      'Documentation and audit readiness support long-term maintainability.',
    ],
    body: [
      'Moving from local development to production cloud environments requires repeatable deployment workflows, environment consistency, and clear monitoring.',
      'Whether launching a new mobile backend or modernizing an enterprise portal, structured system integration and deployment checklists prevent costly downtime.',
      'Teams that combine cloud engineering with disciplined documentation stay better prepared for operational audits and future scaling.',
    ],
  },
  {
    id: 'art-5',
    slug: 'structured-candidate-screening-across-it-and-non-it',
    category: 'Recruitment',
    dateLabel: 'Illustrative Sample',
    readTime: '5 min read',
    featured: false,
    coverTheme: 'slate-nodes',
    title: 'Structured Candidate Screening Across IT & Business Functions',
    excerpt:
      'Illustrative sample: How consistent screening criteria improve hiring outcomes for both technical and Non-IT roles.',
    takeaways: [
      'Define core role requirements clearly before starting candidate outreach.',
      'Evaluate practical problem-solving alongside communication clarity.',
      'Coordinate onboarding early to keep candidates engaged after offer acceptance.',
    ],
    body: [
      'Whether recruiting software engineers or business-function specialists, unstructured screening leads to mismatched expectations and slow hiring cycles.',
      'Aligning on must-have skills, domain context, and timeline expectations upfront allows recruiters to present focused, relevant shortlists.',
      'Following through with organized interview coordination and onboarding support creates a better experience for both clients and candidates.',
    ],
  },
  {
    id: 'art-6',
    slug: 'technology-trends-medtech-fintech-blockchain',
    category: 'Technology Trends',
    dateLabel: 'Illustrative Sample',
    readTime: '5 min read',
    featured: false,
    coverTheme: 'cyan-waves',
    title: 'Key Software Trends Across MedTech, Fintech & Logistics',
    excerpt:
      'Illustrative sample: How digital platforms are evolving across healthcare technology, financial services, and supply chains.',
    takeaways: [
      'Interoperability and reliability remain central across regulated domains.',
      'Distributed systems and blockchain workflows require careful architecture review.',
      'Upskilling and corporate training help teams adapt to evolving stacks.',
    ],
    body: [
      'Across MedTech, Fintech, Blockchain, and Logistics, organizations are investing in connected web and mobile applications that unify data across partners and customers.',
      'As architectures evolve, continuous employee upskilling and corporate training help engineering and operations teams adopt new tools responsibly.',
      'Combining software consulting with flexible staffing allows organizations to access specialized expertise when new initiatives launch.',
    ],
  },
  {
    id: 'art-7',
    slug: 'preparing-your-profile-for-us-it-consulting',
    category: 'Career Development',
    dateLabel: 'Illustrative Sample',
    readTime: '4 min read',
    featured: false,
    coverTheme: 'orbital-navy',
    title: 'Presenting Your Experience for US IT Staffing & Consulting Roles',
    excerpt:
      'Illustrative sample: Practical resume and interview preparation tips for software and cloud professionals.',
    takeaways: [
      'Highlight production systems, integration scope, and measurable ownership.',
      'Clarify availability, location preferences, and engagement openness upfront.',
      'Prepare concise walkthroughs of recent technical architecture decisions.',
    ],
    body: [
      'Candidates exploring US IT staffing and consulting opportunities stand out when their profiles clearly connect technical skills to real project outcomes.',
      'Instead of listing tools in isolation, describe the web, mobile, or enterprise systems you helped build, integrate, or deploy.',
      'Clear communication during screening conversations helps recruitment teams match you with the right client engagements faster.',
    ],
  },
];
