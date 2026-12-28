import type { LogoKey } from '../components/ToolLogo';

export interface Metric {
  target: number;
  suffix: string;
  formatComma?: boolean;
  label: string;
  context: string;
}

export interface HeroCheck {
  file: string;
  detail: string;
  status: string;
}

export type CaseStudyTag = 'Playwright' | 'AI & Agents' | 'Full-stack';

export interface CaseStudy {
  id: string;
  title: string;
  org: string;
  period: string;
  tags: CaseStudyTag[];
  headlineMetric: string;
  challenge: string;
  approach: string;
  outcome: string;
  tools: { label: string; logo: LogoKey }[];
}

export interface CareerEntry {
  id: string;
  company: string;
  role: string;
  team?: string;
  period: string;
  location: string;
  summary: string;
}

export interface PipelineStage {
  id: string;
  title: string;
  short: string;
  description: string;
  input: string;
  output: string;
  tools: { label: string; logo: LogoKey }[];
}

export interface ToolItem {
  label: string;
  logo: LogoKey;
  note?: string;
}

export interface ToolGroup {
  category: string;
  subtitle: string;
  items: ToolItem[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score: string;
}

export const PROFILE = {
  name: 'Kartik Suvarna',
  domain: 'kartiksuvarna.me',
  title: 'QA Automation Engineer and SDET',
  location: 'Mumbai, India',
  availability: 'Automation COE · Capgemini',
  email: 'kar7ik28@gmail.com',
  phone: '+91 99205 56987',
  phoneHref: 'tel:+919920556987',
  githubUrl: 'https://github.com/Kartik-Suvarna',
  githubHandle: 'Kartik-Suvarna',
  linkedinUrl: 'https://www.linkedin.com/in/kartik-suvarna',
  linkedinHandle: 'in/kartik-suvarna',
  resumeUrl: '/Kartik_Suvarna_QA_Resume.pdf',
  heroSummary:
    'I build Playwright frameworks, test-migration agents, and multi-agent QA workflows that replace repetitive manual checks and keep enterprise releases steady.',
  aboutStory:
    'At Capgemini’s Automation COE, I work across retail, supply-chain, and CRM programs — turning brittle legacy scripts and manual regression cycles into maintainable Playwright suites and agentic workflows. Outside delivery, I’m recognized as a Playwright and AI Automation SME, helping with technical interviewing and engineer training.',
  aboutClosing:
    'Before Capgemini, I spent a year interning at Dinesh Enterprises building a FastAPI and PostgreSQL product from the ground up — which shaped how I test both sides of the stack.',
} as const;

export const HERO_CHECKS: HeroCheck[] = [
  { file: 'shopify-migration.spec.ts', detail: '1,000+ retail stores', status: '70%+ effort saved' },
  { file: 'tosca-migrator.agent.ts', detail: 'Serenity & TOSCA to Playwright', status: '~60% faster' },
  { file: 'salesforce-pom.spec.ts', detail: '70+ automated modules', status: '60% less regression' },
];

export const METRICS: Metric[] = [
  {
    target: 1000,
    suffix: '+',
    formatComma: true,
    label: 'Retail stores covered',
    context: 'Shopify migration Playwright suite',
  },
  {
    target: 70,
    suffix: '%+',
    label: 'Manual effort reduced',
    context: 'Two-engineer team supporting weekly deploys',
  },
  {
    target: 60,
    suffix: '%',
    label: 'Faster migrations',
    context: 'TOSCA-to-Playwright conversion speed',
  },
  {
    target: 70,
    suffix: '+',
    label: 'Salesforce modules',
    context: 'Reusable POMs, 60% less regression time',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'shopify-retail',
    title: 'Shopify migration automation across 1,000+ stores',
    org: 'Capgemini · Retail engagement',
    period: '2025 – Present',
    tags: ['Playwright'],
    headlineMetric: '70%+ less manual effort',
    challenge:
      'Weekly deployments spanned Shopify Admin, Android POS, and downstream .NET applications — too wide for manual regression across more than a thousand retail stores.',
    approach:
      'Built a Playwright framework from scratch for web and API flows and paired it with Appium, WebdriverIO, and BrowserStack for Android POS coverage.',
    outcome:
      'Cut manual validation effort by over 70%, letting a lean two-engineer QA team support weekly releases with confidence.',
    tools: [
      { label: 'Playwright', logo: 'playwright' },
      { label: 'TypeScript', logo: 'typescript' },
      { label: 'Appium', logo: 'appium' },
      { label: 'WebdriverIO', logo: 'webdriverio' },
      { label: 'BrowserStack', logo: 'browserstack' },
      { label: 'Shopify', logo: 'shopify' },
    ],
  },
  {
    id: 'agentic-migrations',
    title: 'Agentic script migrations and multi-agent orchestration',
    org: 'Capgemini · Supply-chain & UiPath partnership',
    period: '2025 – Present',
    tags: ['AI & Agents', 'Playwright'],
    headlineMetric: '~60% faster conversion',
    challenge:
      'Legacy Serenity and TOSCA suites slowed modernization, while connecting test management directly to web and desktop script generation required manual handoffs.',
    approach:
      'Built a migrator agent converting Serenity scripts to Playwright for Dynamics 365 (with ReportPortal, Zephyr, and GitHub Actions), led TOSCA-to-Playwright conversion, and orchestrated multi-agent flows via Microsoft Agent Framework and UiPath Maestro.',
    outcome:
      'Accelerated TOSCA-to-Playwright conversion by roughly 60% and connected UiPath Test Manager directly to automated script generation.',
    tools: [
      { label: 'Microsoft Agent Framework', logo: 'microsoft' },
      { label: 'UiPath Maestro', logo: 'uipath' },
      { label: 'TOSCA', logo: 'tosca' },
      { label: 'Playwright', logo: 'playwright' },
      { label: 'ReportPortal', logo: 'reportportal' },
      { label: 'GitHub Actions', logo: 'githubactions' },
    ],
  },
  {
    id: 'salesforce-pom',
    title: 'Reusable Page Object Models for Salesforce regression',
    org: 'Capgemini · CRM engagement',
    period: '2025 – Present',
    tags: ['Playwright'],
    headlineMetric: '60% less regression time',
    challenge:
      'Broad CRM workflows lacked automated coverage and reusable abstractions, forcing slow manual regression passes across every release.',
    approach:
      'Authored the underlying functional test cases and automated 70+ Salesforce modules in Playwright using modular, reusable Page Object Models and fixtures.',
    outcome:
      'Reduced regression testing time by 60% while keeping selectors and page flows straightforward to maintain.',
    tools: [
      { label: 'Playwright', logo: 'playwright' },
      { label: 'TypeScript', logo: 'typescript' },
      { label: 'Salesforce', logo: 'salesforce' },
      { label: 'Page Object Model', logo: 'pom' },
      { label: 'Playwright fixtures', logo: 'fixtures' },
    ],
  },
  {
    id: 'dinesh-platform',
    title: 'Catalogue, quotation workflow, and CI regression gate',
    org: 'Dinesh Enterprises · Internship',
    period: 'Apr 2024 – Mar 2025',
    tags: ['Full-stack', 'Playwright'],
    headlineMetric: '5,000+ SKUs digitized',
    challenge:
      'Sales and warehouse teams relied on disconnected spreadsheet handoffs to track 5,000+ metallic parts, hose-pipe SKUs, customer pricing, and stock.',
    approach:
      'Built a Python/FastAPI service backed by PostgreSQL with role-based access and quotation-to-order tracking, then gated releases with unit, API integration, and Playwright E2E tests in GitHub Actions.',
    outcome:
      'Replaced spreadsheet handoffs with one shared application and caught search, pricing, and order regressions before deployment.',
    tools: [
      { label: 'Python', logo: 'python' },
      { label: 'FastAPI', logo: 'fastapi' },
      { label: 'PostgreSQL', logo: 'postgresql' },
      { label: 'Playwright', logo: 'playwright' },
      { label: 'GitHub Actions', logo: 'githubactions' },
    ],
  },
];

export const CAREER_TIMELINE: CareerEntry[] = [
  {
    id: 'capgemini',
    company: 'Capgemini',
    role: 'Software Engineer',
    team: 'Automation COE and Client Engagements',
    period: 'Aug 2025 – Present',
    location: 'Mumbai, India',
    summary:
      'Web, mobile, and API automation, legacy-to-Playwright migration agents, multi-agent workflows, and SME mentoring/interviewing.',
  },
  {
    id: 'dinesh',
    company: 'Dinesh Enterprises',
    role: 'Software Engineering Intern',
    period: 'Apr 2024 – Mar 2025',
    location: 'Mumbai, India',
    summary:
      'Full-stack FastAPI + PostgreSQL catalogue and quotation workflow with unit, API, and Playwright E2E CI checks.',
  },
];

export const AGENT_PROJECT = {
  title: 'AI-Driven Test Automation Agent',
  tag: 'Personal project',
  summary:
    'A phased agent workflow built with Playwright CLI and GitHub Copilot that converts natural-language test scenarios into executable Playwright scripts — featuring CLI reconnaissance, self-healing locators, automated reporting, and execution guardrails.',
  stages: [
    {
      id: 'recon',
      title: 'Recon',
      short: 'CLI DOM discovery',
      description:
        'Runs Playwright CLI reconnaissance against the target flow to capture accessible roles, labels, and state transitions before writing a single line of test code.',
      input: 'Plain-English scenario and target URL',
      output: 'Structured DOM snapshot and verified locator candidates',
      tools: [
        { label: 'Playwright CLI', logo: 'playwright' },
        { label: 'Playwright MCP', logo: 'mcp' },
      ],
    },
    {
      id: 'generate',
      title: 'Generate',
      short: 'Resilient authoring',
      description:
        'Uses GitHub Copilot guided by prompt constraints to emit maintainable TypeScript specs anchored on user-facing locators (getByRole, getByLabel) rather than brittle XPath.',
      input: 'Scenario steps and discovered locator map',
      output: 'Executable Playwright TypeScript spec',
      tools: [
        { label: 'GitHub Copilot', logo: 'copilot' },
        { label: 'Prompt engineering', logo: 'prompt' },
        { label: 'TypeScript', logo: 'typescript' },
      ],
    },
    {
      id: 'execute',
      title: 'Execute',
      short: 'Isolated run and logs',
      description:
        'Executes the generated test suite in an isolated browser context, recording pass/fail status, trace artifacts, screenshots, and console errors automatically.',
      input: 'Generated .spec.ts suite',
      output: 'Trace, screenshots, and structured run report',
      tools: [
        { label: 'Playwright', logo: 'playwright' },
        { label: 'Allure / ReportPortal', logo: 'reportportal' },
      ],
    },
    {
      id: 'heal',
      title: 'Self-Heal',
      short: 'Locator recovery',
      description:
        'When a selector breaks after a UI shift, the recovery step re-inspects the live accessibility tree, ranks semantically equivalent targets, and proposes a clean patch.',
      input: 'Failed locator error and fresh DOM snapshot',
      output: 'Recovered locator diff flagged for review',
      tools: [
        { label: 'Playwright CLI', logo: 'playwright' },
        { label: 'Claude', logo: 'claude' },
      ],
    },
    {
      id: 'guardrails',
      title: 'Guardrails',
      short: 'Human-in-the-loop',
      description:
        'Constrains destructive actions, retry caps, and assertion integrity so the agent cannot silently weaken checks or loop endlessly on real application defects.',
      input: 'Candidate patch and execution policy',
      output: 'Verified artifact or explicit failure escalation',
      tools: [
        { label: 'GitHub Actions', logo: 'githubactions' },
        { label: 'BMAD Framework', logo: 'bmad' },
      ],
    },
  ] satisfies PipelineStage[],
};

export const TOOLBOX_GROUPS: ToolGroup[] = [
  {
    category: 'Languages',
    subtitle: 'Daily scripting, framework code, and backend services',
    items: [
      { label: 'TypeScript', logo: 'typescript' },
      { label: 'JavaScript', logo: 'javascript' },
      { label: 'Java', logo: 'java' },
      { label: 'Python', logo: 'python' },
      { label: 'SQL', logo: 'sql' },
    ],
  },
  {
    category: 'Automation and API testing',
    subtitle: 'Web, mobile, desktop, and API verification',
    items: [
      { label: 'Playwright', logo: 'playwright' },
      { label: 'Selenium', logo: 'selenium' },
      { label: 'Appium', logo: 'appium' },
      { label: 'WebdriverIO', logo: 'webdriverio' },
      { label: 'TOSCA', logo: 'tosca' },
      { label: 'UiPath', logo: 'uipath' },
      { label: 'Cucumber', logo: 'cucumber' },
      { label: 'Postman', logo: 'postman' },
      { label: 'Bruno', logo: 'bruno' },
    ],
  },
  {
    category: 'AI and agentic development',
    subtitle: 'Migration agents, MCP tooling, and orchestration',
    items: [
      { label: 'GitHub Copilot', logo: 'copilot' },
      { label: 'Claude', logo: 'claude' },
      { label: 'Microsoft Agent Framework', logo: 'microsoft' },
      { label: 'UiPath Maestro', logo: 'uipath' },
      { label: 'Playwright CLI', logo: 'playwright' },
      { label: 'Playwright MCP', logo: 'mcp' },
      { label: 'BMAD Framework', logo: 'bmad' },
      { label: 'Prompt engineering', logo: 'prompt' },
    ],
  },
  {
    category: 'Backend, data, and design patterns',
    subtitle: 'Building APIs and maintainable test architecture',
    items: [
      { label: 'FastAPI', logo: 'fastapi' },
      { label: 'PostgreSQL', logo: 'postgresql' },
      { label: 'REST APIs', logo: 'api' },
      { label: 'JSON', logo: 'json' },
      { label: 'Page Object Model', logo: 'pom' },
      { label: 'Playwright fixtures', logo: 'fixtures' },
    ],
  },
  {
    category: 'CI/CD, reporting, and platforms',
    subtitle: 'Delivery pipelines, test management, and enterprise ecosystems',
    items: [
      { label: 'Git', logo: 'git' },
      { label: 'GitHub Actions', logo: 'githubactions' },
      { label: 'JIRA', logo: 'jira' },
      { label: 'Zephyr', logo: 'zephyr' },
      { label: 'BrowserStack', logo: 'browserstack' },
      { label: 'ReportPortal', logo: 'reportportal' },
      { label: 'Allure', logo: 'allure' },
      { label: 'Android Studio', logo: 'androidstudio' },
      { label: 'UiPath Test Manager', logo: 'uipath' },
      { label: 'Shopify', logo: 'shopify' },
      { label: 'Salesforce', logo: 'salesforce' },
    ],
  },
];

export const TESTING_PRACTICES = [
  'Functional',
  'Regression',
  'Integration',
  'API',
  'Mobile',
  'Cross-browser',
  'End-to-end (E2E)',
  'Test case design',
  'Data-driven testing',
  'STLC and SDLC',
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Bachelor of Engineering (B.E.), Information Technology',
    institution: 'University of Mumbai',
    period: '2025',
    score: 'CGPA 9.7 / 10',
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'G N Khalsa College',
    period: '2021',
    score: '91.33%',
  },
];
