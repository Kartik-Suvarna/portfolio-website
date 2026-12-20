export interface Metric {
  value: string;
  label: string;
  context: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  team?: string;
  period: string;
  location: string;
  summary: string;
  highlights: {
    text: string;
    metric?: string;
  }[];
  stack: string[];
}

export interface PipelineStage {
  id: string;
  step: string;
  title: string;
  short: string;
  description: string;
  input: string;
  output: string;
  tools: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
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
  title: 'QA Automation Engineer & SDET',
  location: 'Mumbai, Maharashtra, India',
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
    'I build Playwright frameworks, test-migration agents, and multi-agent QA workflows that cut manual validation and keep enterprise releases moving.',
  aboutNote:
    'Recognized inside the Automation COE as a Playwright and AI Automation Subject Matter Expert (SME) — contributing to technical interviewing, hands-on training, and practical quality engineering across web, mobile, and API stacks.',
} as const;

export const METRICS: Metric[] = [
  {
    value: '1,000+',
    label: 'Retail stores covered',
    context: 'Shopify migration Playwright suite',
  },
  {
    value: '70%+',
    label: 'Manual effort reduced',
    context: '2-engineer team supporting weekly deploys',
  },
  {
    value: '60%',
    label: 'Faster migrations',
    context: 'TOSCA-to-Playwright conversion speed',
  },
  {
    value: '70+',
    label: 'Salesforce modules',
    context: 'Automated with reusable POMs (-60% regression)',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'capgemini',
    company: 'Capgemini',
    role: 'Software Engineer',
    team: 'Automation COE & Client Engagements',
    period: 'Aug 2025 – Present',
    location: 'Mumbai, India',
    summary:
      'Delivering enterprise web, mobile, and API test automation alongside AI-assisted migration tools and multi-agent workflows across retail, supply-chain, and CRM engagements.',
    highlights: [
      {
        text: 'Built a Playwright framework from scratch for a retail Shopify migration spanning 1,000+ stores, enabling a two-engineer QA team to support weekly deployments.',
        metric: '70%+ less manual effort',
      },
      {
        text: 'Delivered end-to-end web, mobile, and API automation across Shopify Admin, Android POS, and downstream .NET services using Playwright, Appium, WebdriverIO, and BrowserStack.',
      },
      {
        text: 'Built a migrator agent to convert legacy Serenity scripts to Playwright for a supply-chain client’s Microsoft Dynamics 365 application, wired into ReportPortal, Zephyr, and GitHub Actions.',
      },
      {
        text: 'Built agents with Microsoft Agent Framework for a UiPath partnership, orchestrating a multi-agent workflow via UiPath Maestro from Test Manager to web and desktop script generation.',
      },
      {
        text: 'Led a TOSCA-to-Playwright migration initiative and established reusable conversion patterns for engineering teams.',
        metric: '~60% faster conversion',
      },
      {
        text: 'Automated 70+ Salesforce modules using Playwright and reusable Page Object Models while authoring the underlying test cases.',
        metric: '60% less regression time',
      },
    ],
    stack: [
      'Playwright',
      'TypeScript',
      'Appium',
      'WebdriverIO',
      'BrowserStack',
      'Microsoft Agent Framework',
      'UiPath Maestro',
      'ReportPortal',
      'Zephyr',
      'GitHub Actions',
    ],
  },
  {
    id: 'dinesh',
    company: 'Dinesh Enterprises',
    role: 'Software Engineering Intern',
    period: 'Apr 2024 – Mar 2025',
    location: 'Mumbai, India',
    summary:
      'Built an internal catalogue and quotation-to-order platform from the database up — paired with automated unit, API, and Playwright end-to-end regression checks.',
    highlights: [
      {
        text: 'Developed a Python/FastAPI service backed by PostgreSQL for 5,000+ metallic parts and hose-pipe SKUs with search by part number, material, dimensions, and live stock.',
      },
      {
        text: 'Built a quotation-to-order workflow with customer-specific pricing, stock checks, and order-status tracking — replacing spreadsheet handoffs with a shared web app.',
      },
      {
        text: 'Implemented unit, API integration, and Playwright E2E tests covering search, quotation calculations, and order creation, gated via GitHub Actions before deployment.',
      },
      {
        text: 'Added role-based access control and input validation, partnering directly with sales and warehouse users to resolve stock discrepancies and streamline order entry.',
      },
    ],
    stack: [
      'Python',
      'FastAPI',
      'PostgreSQL',
      'REST APIs',
      'Playwright',
      'GitHub Actions',
      'RBAC',
    ],
  },
];

export const AGENT_PROJECT = {
  title: 'AI-Driven Test Automation Agent',
  tag: 'Personal Project',
  summary:
    'A phased agent workflow built with Playwright CLI and GitHub Copilot that converts natural-language test scenarios into executable Playwright scripts — featuring CLI reconnaissance, self-healing locators, automated reporting, and execution guardrails.',
  metrics: [
    'Natural language → executable .spec.ts',
    'Self-healing locator recovery',
    'Built-in execution guardrails & reporting',
  ],
  stages: [
    {
      id: 'recon',
      step: '01',
      title: 'Recon',
      short: 'CLI DOM discovery',
      description:
        'Runs Playwright CLI reconnaissance against the target flow to capture accessible roles, labels, and state transitions before writing a single line of test code.',
      input: 'Plain-English scenario + target URL',
      output: 'Structured DOM snapshot & verified locator candidates',
      tools: ['Playwright CLI', 'Accessibility Tree'],
    },
    {
      id: 'generate',
      step: '02',
      title: 'Generate',
      short: 'Resilient script authoring',
      description:
        'Uses GitHub Copilot guided by prompt constraints to emit maintainable TypeScript specs anchored on user-facing locators (getByRole, getByLabel) rather than brittle XPath.',
      input: 'Scenario steps + discovered locator map',
      output: 'Executable Playwright TypeScript spec',
      tools: ['GitHub Copilot', 'Prompt Engineering', 'TypeScript'],
    },
    {
      id: 'execute',
      step: '03',
      title: 'Execute',
      short: 'Headless run & capture',
      description:
        'Executes the generated test suite in an isolated browser context, recording pass/fail status, trace artifacts, screenshots, and console errors automatically.',
      input: 'Generated .spec.ts suite',
      output: 'Trace, screenshots & structured run report',
      tools: ['Playwright Test', 'Automated Reporting'],
    },
    {
      id: 'heal',
      step: '04',
      title: 'Self-Heal',
      short: 'Locator recovery loop',
      description:
        'When a selector breaks after a UI shift, the recovery step re-inspects the live accessibility tree, ranks semantically equivalent targets, and proposes a clean patch.',
      input: 'Failed locator error + fresh DOM snapshot',
      output: 'Recovered locator diff flagged for review',
      tools: ['Locator Recovery', 'Playwright CLI'],
    },
    {
      id: 'guardrails',
      step: '05',
      title: 'Guardrails',
      short: 'Safe human-in-the-loop',
      description:
        'Constrains destructive actions, retry caps, and assertion integrity so the agent cannot silently weaken checks or loop endlessly on real application defects.',
      input: 'Candidate patch & execution policy',
      output: 'Verified artifact or explicit failure escalation',
      tools: ['Execution Guardrails', 'Policy Checks'],
    },
  ] satisfies PipelineStage[],
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Languages',
    items: ['TypeScript', 'JavaScript', 'Java', 'Python', 'SQL'],
  },
  {
    category: 'Automation & API Testing',
    items: [
      'Playwright',
      'Selenium',
      'Appium',
      'WebdriverIO',
      'TOSCA',
      'UiPath',
      'Cucumber',
      'Postman',
      'Bruno',
    ],
  },
  {
    category: 'Testing Expertise',
    items: [
      'Functional',
      'Regression',
      'Integration',
      'API',
      'Mobile',
      'Cross-Browser',
      'E2E Testing',
      'Test Case Design',
      'STLC / SDLC',
    ],
  },
  {
    category: 'Backend, Data & Architecture',
    items: [
      'FastAPI',
      'PostgreSQL',
      'REST APIs',
      'JSON',
      'Page Object Model (POM)',
      'Playwright Fixtures',
      'Data-Driven Testing',
    ],
  },
  {
    category: 'AI & Agentic Development',
    items: [
      'GitHub Copilot',
      'Claude',
      'Microsoft Agent Framework',
      'UiPath Maestro',
      'Playwright CLI',
      'Playwright MCP',
      'BMAD Framework',
      'Prompt Engineering',
    ],
  },
  {
    category: 'Tools & Platforms',
    items: [
      'Git',
      'GitHub Actions',
      'JIRA',
      'Zephyr',
      'BrowserStack',
      'ReportPortal',
      'Allure',
      'Android Studio',
      'UiPath Test Manager',
      'Shopify',
      'Salesforce',
    ],
  },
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
