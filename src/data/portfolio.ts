export interface WorkItem {
  id: string;
  title: string;
  category: string;
  year: string;
  impact: string;
  oneLiner: string;
  summary: string;
  highlights: string[];
  stack: string[];
  githubUrl?: string;
}

export interface RoleItem {
  id: string;
  period: string;
  location: string;
  company: string;
  role: string;
  impact: string;
  bullets: string[];
  stack: string[];
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export const PROFILE = {
  name: 'Anmol Mittal',
  headline: 'Release Engineer & Full-Stack Software Engineer at MathWorks',
  availability:
    'Open to Release Engineering, Software Engineering, and Applied AI / FDE roles',
  location: 'Greater Boston, MA',
  summary:
    'I build reliable release operations platforms, high-traffic web infrastructure, and production AI workflow agents. Over the past four years across MathWorks and full-stack engineering teams, my focus has been turning manual operational bottlenecks into fast, maintainable Go, Python, and React systems.',
  email: 'anmolmit@alumni.usc.edu',
  github: 'https://github.com/AnmolMittal98',
  linkedin: 'https://www.linkedin.com/in/anmolmittal98/',
} as const;

export const IMPACT_HIGHLIGHTS = [
  {
    value: '30–40%',
    title: 'Manual Release Toil Cut',
    detail: 'Custom Claude AI skills, agents, and plugins embedded in daily MathWorks release workflows.',
  },
  {
    value: '95%',
    title: 'Automated Bot Traffic Blocked',
    detail: 'Cloudflare Turnstile edge security rolled out across global MathWorks File Exchange endpoints.',
  },
  {
    value: '80%',
    title: 'Annotation Labor Automated',
    detail: 'Cloud data-annotation and algorithmic QC platform built for distributed Indeed.com teams.',
  },
] as const;

export const ROLES: RoleItem[] = [
  {
    id: 'mw-re',
    period: 'Nov 2024 – Present',
    location: 'Natick, MA',
    company: 'MathWorks',
    role: 'Release Engineer — Platforms, Tooling & Applied AI',
    impact: '30–40% faster release workflows',
    bullets: [
      'Engineered a centralized release operations platform in Go, React, and SQL with application-level caching to eliminate redundant API calls and improve stability during critical code freezes.',
      'Built a unified developer productivity dashboard aggregating tasks across authenticated internal services into a single operational view.',
      'Integrated Claude AI into daily engineering workflows via custom skills, agents, and plugins for code generation, documentation sync, and pipeline automation—cutting repetitive manual effort by 30–40%.',
      'Managed release lifecycles for multi-platform product clusters across Windows, Linux, and macOS, coordinating global engineering handoffs.',
    ],
    stack: ['Go', 'React', 'SQL', 'Claude AI', 'CI/CD', 'Bash'],
  },
  {
    id: 'mw-swe',
    period: 'Jun 2023 – Nov 2024',
    location: 'Natick, MA',
    company: 'MathWorks',
    role: 'Software Engineer (EDG)',
    impact: '95% bot reduction · 100k+ daily users',
    bullets: [
      'Integrated Cloudflare Turnstile across MathWorks.com File Exchange using Ruby on Rails, Docker, and RSpec, preventing DDoS spikes and blocking 95% of automated malicious traffic.',
      'Optimized content management and architected bidirectional thread branching on MATLAB Answers (100k+ daily users), cutting page load times by 40%.',
      'Led a Java Spring Boot and React initiative for Product Groups CRUD workflows with persistent audit logging and Redis caching, boosting data-auditing speed by 80%.',
    ],
    stack: ['Ruby on Rails', 'Java Spring Boot', 'React', 'Docker', 'Redis', 'Cloudflare Turnstile'],
  },
  {
    id: 'appdesk',
    period: 'Sep 2020 – Aug 2021',
    location: 'Gurugram, India',
    company: 'AppDesk Services (Client: Indeed.com)',
    role: 'Software Development Engineer',
    impact: '80% manual labor reduction',
    bullets: [
      'Developed a cloud-based data-annotation and automated quality-control platform using Spring Boot, React, TypeScript, and AWS (S3, Elastic Beanstalk, RDS), cutting manual annotation labor by 80%.',
      'Collaborated across distributed US and China scrum teams to deliver RESTful microservices, Liquibase SQL migrations, and CI/CD pipelines.',
      'Built a companion Dart and Flutter site-management mobile application lifting operational productivity by 30%.',
    ],
    stack: ['Java', 'Spring Boot', 'React', 'TypeScript', 'AWS', 'SQL', 'Flutter'],
  },
];

export const WORK_ITEMS: WorkItem[] = [
  {
    id: 'release-ops',
    title: 'Release Operations Hub & Edge Security',
    category: 'Production Platform · MathWorks',
    year: '2023 – Present',
    impact: '95% bot traffic blocked · 40% faster loads',
    oneLiner:
      'Centralized Go/React release hub, multi-service auth dashboard, and global Cloudflare Turnstile bot defense.',
    summary:
      'Replaced fragmented pipeline tracking with a centralized Go, React, and SQL operations platform featuring application-level caching during code freezes, unified multi-service developer views, and Cloudflare Turnstile edge protection across high-traffic MathWorks endpoints.',
    highlights: [
      'Reduced redundant API calls and stabilized release tracking during critical code freezes via app-level caching',
      'Blocked 95% of automated malicious traffic across File Exchange using Cloudflare Turnstile, Rails, and Docker',
      'Cut load times by 40% on MATLAB Answers (100k+ daily users) and accelerated Product Groups auditing by 80%',
    ],
    stack: ['Go', 'React', 'SQL', 'Ruby on Rails', 'Java Spring Boot', 'Redis', 'Cloudflare Turnstile'],
  },
  {
    id: 'claude-agents',
    title: 'Applied AI Release Agents & Custom Skills',
    category: 'Agentic Engineering · MathWorks',
    year: '2024 – Present',
    impact: '30–40% reduction in manual toil',
    oneLiner:
      'Reusable Claude AI skills, agents, and plugins integrated directly into cross-platform release pipelines.',
    summary:
      'Embedded Claude AI into day-to-day release engineering by packaging team conventions into structured skills, agents, and plugins for code generation, documentation synchronization, and pipeline triage across Windows, Linux, and macOS build clusters.',
    highlights: [
      'Cut manual engineering and documentation effort by 30–40% across recurring release cycles',
      'Designed modular, versioned skills and plugins built for team-wide reliability rather than ad-hoc prompts',
      'Streamlined global release handoffs and cross-platform cluster triage',
    ],
    stack: ['Claude AI', 'Custom Skills', 'AI Agents', 'Plugins', 'CI/CD', 'Python'],
  },
  {
    id: 'acresignals',
    title: 'AcreSignals — AI Market Intelligence Pipeline',
    category: 'Open Source · Applied AI',
    year: '2026',
    impact: 'Zero-token pre-filtering · Automated daily runs',
    oneLiner:
      'Daily GitHub Actions pipeline ingesting 15 real-estate feeds and municipal portals into structured Gemini JSON and a mobile PWA.',
    summary:
      'Automated daily ingestion pipeline that scrapes 11 RSS feeds and 4 municipal RERA portals, pre-filters signals locally in Python at $0 token cost, extracts structured JSON via Gemini, and serves a PostgreSQL-backed FastAPI mobile PWA with EMI, rental yield, and stamp-duty calculators.',
    highlights: [
      'Zero-cost Python keyword pre-filter eliminates irrelevant articles before any LLM API call',
      'Resilient municipal notice scraper with root-portal fallback handling',
      'FastAPI + SQLAlchemy (PostgreSQL) backend powering an installable mobile PWA',
    ],
    stack: ['Python', 'FastAPI', 'Gemini API', 'PostgreSQL', 'GitHub Actions', 'PWA'],
    githubUrl: 'https://github.com/AnmolMittal98/AcreSignals',
  },
  {
    id: 'data-ops',
    title: 'Cloud Data-Ops & Automated QC Platform',
    category: 'Full-Stack · Indeed.com Engagement',
    year: '2020 – 2021',
    impact: '80% labor cut · +30% field productivity',
    oneLiner:
      'Cloud data-annotation microservices, algorithmic reviewer QC, and a companion Flutter site-management app.',
    summary:
      'Built full-stack annotation and algorithmic quality-control tooling with distributed US and China engineering teams, deployed on AWS with Spring Boot, React, TypeScript, and SQL/Liquibase, alongside a Flutter mobile app for site operations.',
    highlights: [
      'Cut manual data-annotation labor by 80% through workflow automation and algorithmic QC checks',
      'Shipped production Spring Boot REST APIs and React/TypeScript interfaces on AWS Elastic Beanstalk, S3, and RDS',
      'Delivered a Flutter/Dart mobile app lifting field operational productivity by 30%',
    ],
    stack: ['Java', 'Spring Boot', 'React', 'TypeScript', 'AWS', 'SQL', 'Flutter'],
  },
  {
    id: 'rag-bot',
    title: 'Enterprise Knowledge & Meeting Synthesis Assistant',
    category: 'Applied AI · RAG & MLOps',
    year: '2025',
    impact: 'Automated document lookup & synthesis',
    oneLiner:
      'Retrieval-augmented generation assistant automating meeting-minute synthesis and internal knowledge search.',
    summary:
      'Designed and deployed a RAG pipeline combining vector-indexed document retrieval with structured synthesis for recurring meeting notes and internal engineering documentation across AWS and GCP.',
    highlights: [
      'Vector-indexed internal knowledge retrieval returning structured action items and source references',
      'End-to-end MLOps pipeline engineered for low-latency internal queries',
    ],
    stack: ['Python', 'RAG', 'Vector Databases', 'AWS', 'GCP'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: 'Languages',
    items: ['Go', 'Python', 'TypeScript', 'JavaScript', 'Java', 'Ruby', 'SQL', 'C++', 'Bash'],
  },
  {
    label: 'Release & Infrastructure',
    items: ['CI/CD Pipelines', 'Docker', 'AWS', 'GCP', 'GitHub Actions', 'Cloudflare Turnstile', 'Linux / macOS / Windows'],
  },
  {
    label: 'Web & Data Systems',
    items: ['React', 'FastAPI', 'Spring Boot', 'Ruby on Rails', 'Node.js', 'PostgreSQL', 'MySQL', 'Redis'],
  },
  {
    label: 'Applied AI & Tooling',
    items: ['Claude AI Skills & Agents', 'Gemini Structured Outputs', 'RAG & Vector Search', 'Prompt & Eval Guardrails', 'Developer Tooling'],
  },
];

export const EDUCATION = [
  {
    school: 'University of Southern California',
    degree: 'M.S. in Computer Science',
    period: '2021 – 2023',
    location: 'Los Angeles, CA',
  },
  {
    school: 'Guru Gobind Singh Indraprastha University (GGSIPU)',
    degree: 'B.Tech. in Computer Science & Engineering',
    period: '2016 – 2020',
    location: 'New Delhi, India',
  },
] as const;

export const COLLEAGUE_NOTES = [
  {
    quote:
      'Ramped up quickly on a complex Rails design at MathWorks and suggested practical improvements barely a week into the project.',
    name: 'Rena Berman',
    context: 'Engineering Lead, MathWorks',
  },
  {
    quote:
      'Constantly impressed by how fast he adapts to new technology and solves hard problems with practical, creative approaches.',
    name: 'Yiding Xu',
    context: 'Technical Product Manager',
  },
] as const;
