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
  headline: 'Release Engineer at MathWorks',
  availability:
    'Open to Release Engineering, Software Engineering, and Applied AI / Forward Deployed Engineering roles',
  location: 'Greater Boston, MA',
  summary:
    'Release Engineer maintaining core MATLAB and Simulink release pipelines across Windows, Linux, and macOS while building operational AI systems for daily engineering workflows. I architect custom LLM agents, reusable skills, and workflow plugins alongside full-stack Go, React, and SQL release platforms, cutting repetitive operational toil by 30–40%.',
  email: 'anmolmit@alumni.usc.edu',
  github: 'https://github.com/AnmolMittal98',
  linkedin: 'https://www.linkedin.com/in/anmolmittal98/',
} as const;

export const IMPACT_HIGHLIGHTS = [
  {
    value: '30–40%',
    title: 'Operational AI Toil Reduction',
    detail:
      'Integrated generative AI into daily engineering workflows via custom agents, reusable skills, and plugins for code generation, documentation sync, and pipeline automation.',
  },
  {
    value: '95%',
    title: 'Malicious Bot Traffic Eliminated',
    detail:
      'Hardened MathWorks.com File Exchange against DDoS and automated abuse using Cloudflare Turnstile, Ruby on Rails, and Docker.',
  },
  {
    value: '80%',
    title: 'Manual QC & Auditing Accelerated',
    detail:
      'Automated cloud data-annotation QC for distributed Indeed.com teams and accelerated MathWorks Product Groups auditing via Spring Boot and Redis.',
  },
] as const;

export const ROLES: RoleItem[] = [
  {
    id: 'mw-re',
    period: 'Nov 2024 – Present',
    location: 'Natick, MA',
    company: 'MathWorks',
    role: 'Release Engineer',
    impact: '30–40% operational toil cut via AI',
    bullets: [
      'Integrated generative AI directly into daily engineering and release workflows by authoring custom skills, autonomous agents, and plugins for code generation, documentation synchronization, and pipeline automation, reducing repetitive manual effort by 30–40% and improving release efficiency.',
      'Maintain and orchestrate core release pipelines for MATLAB and Simulink product clusters across Windows, Linux, and macOS, coordinating global handoffs across distributed teams through critical code freezes.',
      'Architected a centralized release operations platform in Go, React, and SQL with application-level caching to replace manual pipeline tracking, eliminate redundant upstream API calls, and harden stability during peak freeze windows.',
      'Engineered a unified developer productivity dashboard aggregating tasks across multiple internal services, resolving multi-service authentication challenges into a single operational control plane.',
    ],
    stack: ['Operational AI', 'AI Agents & Skills', 'Go', 'React', 'SQL', 'CI/CD', 'Bash'],
  },
  {
    id: 'mw-swe',
    period: 'Jun 2023 – Nov 2024',
    location: 'Natick, MA',
    company: 'MathWorks',
    role: 'Software Engineer (EDG)',
    impact: '95% bot traffic blocked · 100k+ daily users',
    bullets: [
      'Hardened MathWorks.com File Exchange with Cloudflare Turnstile using Ruby on Rails, Docker, and RSpec, mitigating DDoS pressure and reducing malicious automated traffic by 95%.',
      'Spearheaded content-management optimization and bidirectional thread branching on MATLAB Answers (100k+ daily users), cutting page load times by 40% while improving content readability.',
      'Led a Java Spring Boot and React initiative for Product Groups CRUD operations backed by persistent audit logging and Redis caching, increasing data-auditing throughput by 80%.',
    ],
    stack: ['Ruby on Rails', 'Java Spring Boot', 'React', 'Docker', 'Redis', 'Cloudflare Turnstile'],
  },
  {
    id: 'appdesk',
    period: 'Sep 2020 – Aug 2021',
    location: 'Gurugram, India',
    company: 'AppDesk Services (Client: Indeed.com)',
    role: 'Software Development Engineer',
    impact: '80% annotation labor cut',
    bullets: [
      'Built a cloud-based data-annotation and algorithmic quality-control platform using Java Spring Boot, React, TypeScript, and AWS (S3, Elastic Beanstalk, RDS), cutting manual annotation effort by 80%.',
      'Delivered scalable RESTful microservices, Liquibase SQL schema migrations, and CI/CD pipelines across distributed US and China engineering teams.',
      'Shipped a cross-platform Dart and Flutter site-management mobile application that increased field operational productivity by 30%.',
    ],
    stack: ['Java', 'Spring Boot', 'React', 'TypeScript', 'AWS', 'SQL', 'Flutter'],
  },
];

export const WORK_ITEMS: WorkItem[] = [
  {
    id: 'agentic-workflows',
    title: 'Operational AI & Agentic Release Workflows',
    category: 'Operational AI · MathWorks',
    year: '2024 – Present',
    impact: '30–40% reduction in manual toil',
    oneLiner:
      'Production LLM agents, custom skills, and workflow plugins automating code generation, documentation sync, and release pipeline operations.',
    summary:
      'Embedded operational generative AI directly into daily MATLAB and Simulink release workflows by codifying team runbooks, conventions, and validation steps into versioned agent skills and plugins. Designed for repeatable, team-wide adoption across routine release engineering tasks rather than ad-hoc chat prompts.',
    highlights: [
      'Reduced repetitive manual release, code-generation, and documentation effort by 30–40% across active cycles',
      'Packaged operational runbooks into modular, reusable agent skills and workflow plugins for daily engineering teams',
      'Automated cross-repository documentation synchronization, release checks, and pipeline triage diagnostics',
    ],
    stack: ['Operational AI', 'Agentic Workflows', 'Custom Skills & Plugins', 'Python', 'CI/CD'],
  },
  {
    id: 'release-ops',
    title: 'MATLAB & Simulink Release Operations Platform',
    category: 'Release Infrastructure · MathWorks',
    year: '2024 – Present',
    impact: 'Multi-platform release reliability',
    oneLiner:
      'Centralized Go, React, and SQL control plane replacing manual release tracking across Windows, Linux, and macOS build clusters.',
    summary:
      'Designed and deployed an internal release operations platform to replace fragmented manual pipeline tracking for MATLAB and Simulink clusters. Introduced application-level caching to shield upstream services during critical code freezes and unified multi-service authentication into one developer dashboard.',
    highlights: [
      'Consolidated status and task tracking across multiple authenticated internal engineering tools into a single operational view',
      'Implemented application-level caching to eliminate redundant API traffic and improve stability during code freezes',
      'Coordinated global release handoffs across Windows, Linux, and macOS build environments',
    ],
    stack: ['Go', 'React', 'SQL', 'CI/CD', 'Multi-Service Auth', 'Caching'],
  },
  {
    id: 'edge-security-scale',
    title: 'Edge Bot Defense & High-Traffic Web Optimization',
    category: 'Full-Stack & Security · MathWorks',
    year: '2023 – 2024',
    impact: '95% bot reduction · 40% faster loads',
    oneLiner:
      'Production security and performance engineering across File Exchange and MATLAB Answers (100k+ daily users).',
    summary:
      'Led full-stack security, performance, and compliance initiatives across MathWorks customer-facing platforms, blocking automated abuse at the edge, optimizing high-traffic community pages, and accelerating internal product-group auditing.',
    highlights: [
      'Integrated Cloudflare Turnstile in Ruby on Rails and Docker, cutting malicious automated traffic on File Exchange by 95%',
      'Cut load times by 40% on MATLAB Answers (100k+ daily users) and architected bidirectional thread branching',
      'Delivered Java Spring Boot + React Product Groups CRUD with Redis caching and audit logs, accelerating data auditing by 80%',
    ],
    stack: ['Ruby on Rails', 'Java Spring Boot', 'React', 'Redis', 'Docker', 'Cloudflare Turnstile'],
  },
  {
    id: 'acresignals',
    title: 'AcreSignals — Structured LLM Market Intelligence',
    category: 'Open Source · Applied AI',
    year: '2026',
    impact: 'Zero-token pre-filtering · Automated daily ETL',
    oneLiner:
      'Automated daily ingestion pipeline turning 15 real-estate feeds and municipal portals into validated JSON signals and a mobile PWA.',
    summary:
      'Built an end-to-end applied AI pipeline on GitHub Actions that scrapes 11 RSS feeds and 4 municipal RERA portals, applies deterministic Python pre-filtering at $0 token cost, extracts schema-validated JSON via LLM APIs, and serves a PostgreSQL-backed FastAPI progressive web app.',
    highlights: [
      'Deterministic Python keyword pre-filtering eliminates noise before invoking any LLM API, minimizing token spend',
      'Engineered resilient municipal portal scrapers with root-portal fallback handling',
      'Built a FastAPI + SQLAlchemy (PostgreSQL) backend powering an installable mobile PWA with financial calculators',
    ],
    stack: ['Python', 'FastAPI', 'Structured LLM Outputs', 'PostgreSQL', 'GitHub Actions', 'PWA'],
    githubUrl: 'https://github.com/AnmolMittal98/AcreSignals',
  },
  {
    id: 'rag-assistant',
    title: 'Enterprise RAG & Knowledge Synthesis Pipeline',
    category: 'Operational AI · Retrieval Systems',
    year: '2025',
    impact: 'Automated meeting & doc synthesis',
    oneLiner:
      'Retrieval-augmented generation pipeline indexing internal technical documentation and automating meeting synthesis across cloud infrastructure.',
    summary:
      'Architected a retrieval-augmented generation (RAG) assistant combining vector search over internal documentation with structured synthesis workflows for recurring engineering meetings across AWS and GCP.',
    highlights: [
      'Implemented vector-indexed retrieval returning grounded answers and structured action items from internal docs',
      'Engineered repeatable cloud MLOps deployment patterns across AWS and GCP',
    ],
    stack: ['Python', 'RAG', 'Vector Databases', 'AWS', 'GCP'],
  },
  {
    id: 'data-ops',
    title: 'Cloud Data-Annotation & Automated QC Platform',
    category: 'Distributed Full-Stack · Indeed.com',
    year: '2020 – 2021',
    impact: '80% labor cut · +30% field productivity',
    oneLiner:
      'AWS microservices platform for cloud data annotation and algorithmic QC, paired with a Flutter field-operations app.',
    summary:
      'Engineered full-stack cloud annotation and quality-control workflows across distributed US and China scrum teams using Spring Boot, React, TypeScript, and AWS, alongside a Flutter mobile app for site operations.',
    highlights: [
      'Automated reviewer quality-control workflows, reducing manual data-annotation labor by 80%',
      'Deployed Java Spring Boot REST APIs and React/TypeScript UIs on AWS S3, Elastic Beanstalk, and RDS with Liquibase migrations',
      'Developed a Dart/Flutter site-management mobile app improving operational efficiency by 30%',
    ],
    stack: ['Java', 'Spring Boot', 'React', 'TypeScript', 'AWS', 'SQL', 'Flutter'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: 'Operational & Generative AI',
    items: [
      'Operational AI Automation',
      'Agentic Workflows, Custom Skills & Plugins',
      'Multi-Model LLM Engineering (Claude, Gemini, OpenAI Codex)',
      'Structured Outputs & Eval Guardrails',
      'RAG & Vector Search',
    ],
  },
  {
    label: 'Release & Infrastructure',
    items: [
      'CI/CD Pipelines',
      'Multi-Platform Release Ops (Win / Linux / macOS)',
      'Docker',
      'AWS',
      'GCP',
      'GitHub Actions',
      'Cloudflare Turnstile',
    ],
  },
  {
    label: 'Languages',
    items: ['Go', 'Python', 'TypeScript', 'JavaScript', 'Java', 'Ruby', 'SQL', 'C++', 'Bash'],
  },
  {
    label: 'Full-Stack & Data',
    items: ['React', 'FastAPI', 'Spring Boot', 'Ruby on Rails', 'Node.js', 'PostgreSQL', 'MySQL', 'Redis'],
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
