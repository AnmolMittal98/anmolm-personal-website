export interface WorkItem {
  id: string;
  num: string;
  title: string;
  metricBadge: string;
  tag: string;
  year: string;
  oneLiner: string;
  summary: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  previewKind: 'acresignals' | 'claude' | 'turnstile' | 'dataops' | 'rag';
}

export interface RoleItem {
  id: string;
  period: string;
  company: string;
  role: string;
  metric: string;
  headline: string;
  bullets: string[];
}

export const PROFILE = {
  name: 'ANMOL MITTAL',
  role: 'Release Engineer · Platforms, Tooling & Applied AI',
  orgLine: 'MATHWORKS · APPLIED AI · USC MS CS · GREATER BOSTON',
  usp: 'Building Go/React release platforms, Claude AI workflow agents (30–40% less manual work), and edge security (95% bots blocked).',
  email: 'anmolmit@alumni.usc.edu',
  github: 'https://github.com/AnmolMittal98',
  linkedin: 'https://www.linkedin.com/in/anmolmittal98/',
} as const;

export const USP_METRICS = [
  { value: '30–40%', label: 'Manual toil cut via Claude AI agents & skills' },
  { value: '95%', label: 'Automated bot traffic blocked via Turnstile' },
  { value: '80%', label: 'Annotation labor cut for Indeed.com teams' },
] as const;

export const WORK_ITEMS: WorkItem[] = [
  {
    id: 'acresignals',
    num: '01',
    title: 'ACRESIGNALS',
    metricBadge: 'LIVE APP',
    tag: 'AI PIPELINE · PWA',
    year: '2026',
    oneLiner: 'Daily AI real-estate market intelligence & financial calculators.',
    summary:
      'Automated daily GitHub Actions pipelines scrape 11 RSS feeds and 4 municipal RERA portals, pre-filter in Python at $0 token cost, structure signals with Gemini JSON mode, and serve a mobile PWA with EMI, rental yield, and stamp-duty calculators.',
    highlights: [
      'Zero-cost Python keyword pre-filter slashes LLM calls before batching',
      'Resilient municipal notice scraper with root-portal firewall fallback',
      'FastAPI + SQLAlchemy (PostgreSQL) serving an installable mobile PWA',
    ],
    stack: ['Python', 'FastAPI', 'Gemini JSON', 'PostgreSQL', 'GitHub Actions', 'PWA'],
    liveUrl: 'https://acre-signals.vercel.app',
    githubUrl: 'https://github.com/AnmolMittal98/AcreSignals',
    previewKind: 'acresignals',
  },
  {
    id: 'claude-agents',
    num: '02',
    title: 'CLAUDE AI AGENTS',
    metricBadge: '30–40% FASTER',
    tag: 'AGENTIC WORKFLOWS',
    year: '2024–26',
    oneLiner: 'Custom skills, agents, and plugins embedded in daily engineering releases.',
    summary:
      'Integrated Claude AI directly into MathWorks release workflows by packaging team conventions into reusable skills, agents, and plugins for code generation, documentation sync, and automated pipeline triage.',
    highlights: [
      '30–40% reduction in repetitive manual release and documentation toil',
      'Cross-platform coordination across Windows, Linux, and macOS build clusters',
      'Built for daily developer adoption, not one-off chat prompts',
    ],
    stack: ['Claude AI', 'Custom Skills', 'AI Agents', 'Plugins', 'CI/CD', 'Bash'],
    previewKind: 'claude',
  },
  {
    id: 'release-ops',
    num: '03',
    title: 'RELEASE OPS & TURNSTILE',
    metricBadge: '95% BLOCKED',
    tag: 'PLATFORMS · SECURITY',
    year: '2023–26',
    oneLiner: 'Go/React operations hub, multi-service auth dashboard & global bot defense.',
    summary:
      'Replaced manual pipeline tracking with a centralized Go, React, and SQL platform featuring app-level caching during code freezes, unified multi-service developer views, and Cloudflare Turnstile security across global APIs.',
    highlights: [
      'Blocked 95% of automated bot traffic across global endpoints with Turnstile',
      'Application-level caching + Redis audit logging for high-load stability',
      'Architected Ruby on Rails bidirectional thread branching for MATLAB Answers',
    ],
    stack: ['Go', 'React', 'SQL', 'Cloudflare Turnstile', 'Redis', 'Ruby on Rails'],
    previewKind: 'turnstile',
  },
  {
    id: 'data-ops',
    num: '04',
    title: 'DATA-OPS PLATFORM',
    metricBadge: '80% AUTOMATED',
    tag: 'INDEED.COM · FULL-STACK',
    year: '2020–21',
    oneLiner: 'Cloud data-annotation & automated QC platform for international teams.',
    summary:
      'Built full-stack annotation and algorithmic quality-control tooling with distributed US/China engineering teams (including Indeed.com), plus a Dart/Flutter factory management app lifting site productivity by 30%.',
    highlights: [
      '80% reduction in manual annotation labor via CI/CD & microservices',
      'Algorithmic reviewer quality-control automation across distributed teams',
      '+30% operational productivity from companion Flutter mobile app',
    ],
    stack: ['Microservices', 'CI/CD', 'Full-Stack', 'Flutter', 'Dart', 'Cloud'],
    previewKind: 'dataops',
  },
  {
    id: 'rag-bot',
    num: '05',
    title: 'ENTERPRISE RAG BOT',
    metricBadge: 'AWS · GCP',
    tag: 'RAG · VECTOR DBS',
    year: '2025',
    oneLiner: 'Knowledge retrieval bot automating meeting synthesis & internal search.',
    summary:
      'Built a retrieval-augmented generation (RAG) assistant for automated meeting-minute synthesis and internal document lookup, backed by scalable AWS/GCP MLOps pipelines.',
    highlights: [
      'Vector-indexed internal document retrieval with structured synthesis',
      'Multi-modal AI workflows deployed across AWS and GCP pipelines',
    ],
    stack: ['Python', 'RAG', 'Vector DBs', 'AWS', 'GCP', 'LangChain'],
    previewKind: 'rag',
  },
];

export const ROLES: RoleItem[] = [
  {
    id: 'mw-re',
    period: '2024 – NOW',
    company: 'MathWorks',
    role: 'Release Engineer · Platforms & AI',
    metric: '30–40% faster',
    headline: 'Go/React ops platform, multi-service auth dashboard & Claude AI workflow agents.',
    bullets: [
      'Built centralized Go/React/SQL release hub with app-level caching to stabilize code freezes.',
      'Created custom Claude AI skills, agents, and plugins cutting manual engineering effort by 30–40%.',
      'Unified tasks across authenticated internal tools and coordinated Win/Linux/macOS product clusters.',
    ],
  },
  {
    id: 'mw-swe',
    period: '2023 – 2024',
    company: 'MathWorks',
    role: 'Software Engineer',
    metric: '95% bots blocked',
    headline: 'Cloudflare Turnstile edge security, MATLAB Answers Rails & Redis audit system.',
    bullets: [
      'Integrated Cloudflare Turnstile across global APIs, blocking 95% of automated bot traffic.',
      'Architected bidirectional thread branching in Ruby on Rails for MATLAB Answers.',
      'Built Product Management CRUD with persistent audit logs and Redis caching for compliance.',
    ],
  },
  {
    id: 'appdesk',
    period: '2020 – 2021',
    company: 'Appdesk · Indeed.com',
    role: 'Software Development Engineer',
    metric: '80% labor cut',
    headline: 'Full-stack cloud data-annotation platform & Flutter factory operations app.',
    bullets: [
      'Built full-stack data-annotation & QC platform for Indeed.com teams, cutting manual effort by 80%.',
      'Delivered Flutter/Dart factory management mobile app boosting operational productivity by 30%.',
    ],
  },
];

export const EDUCATION = [
  { school: 'University of Southern California', degree: 'M.S. Computer Science', period: '2021–2023' },
  { school: 'GGSIPU, New Delhi', degree: 'B.Tech. Computer Science & Engineering', period: '2016–2020' },
] as const;

export const COLLEAGUE_NOTES = [
  {
    quote: 'Ramped up quickly on a complex Rails design at MathWorks and suggested improvements barely a week into the project.',
    name: 'Rena Berman',
    context: 'Engineering Lead · MathWorks',
  },
  {
    quote: 'Constantly impressed by how fast he adapts to new technology and solves hard problems with practical, creative approaches.',
    name: 'Yiding Xu',
    context: 'Technical Product Manager',
  },
] as const;
