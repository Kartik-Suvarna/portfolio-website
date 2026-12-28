import {
  BarChart3,
  CheckSquare,
  Database,
  FileCheck2,
  FlaskConical,
  Layers,
  MessageSquareCode,
  TestTube2,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import {
  siAndroidstudio,
  siAppium,
  siBruno,
  siClaude,
  siCucumber,
  siFastapi,
  siGit,
  siGithubactions,
  siGithubcopilot,
  siJavascript,
  siJira,
  siJson,
  siModelcontextprotocol,
  siPostgresql,
  siPostman,
  siPython,
  siSelenium,
  siShopify,
  siTricentis,
  siTypescript,
  siWebdriverio,
  type SimpleIcon,
} from 'simple-icons';

export type LogoKey =
  | 'playwright'
  | 'typescript'
  | 'javascript'
  | 'java'
  | 'python'
  | 'sql'
  | 'selenium'
  | 'appium'
  | 'webdriverio'
  | 'tosca'
  | 'uipath'
  | 'cucumber'
  | 'postman'
  | 'bruno'
  | 'fastapi'
  | 'postgresql'
  | 'json'
  | 'copilot'
  | 'claude'
  | 'microsoft'
  | 'mcp'
  | 'bmad'
  | 'prompt'
  | 'git'
  | 'githubactions'
  | 'jira'
  | 'zephyr'
  | 'browserstack'
  | 'reportportal'
  | 'allure'
  | 'androidstudio'
  | 'shopify'
  | 'salesforce'
  | 'pom'
  | 'fixtures'
  | 'api';

const SIMPLE_ICONS: Partial<Record<LogoKey, { icon: SimpleIcon; darkSafe?: boolean }>> = {
  typescript: { icon: siTypescript },
  javascript: { icon: siJavascript },
  python: { icon: siPython },
  selenium: { icon: siSelenium },
  appium: { icon: siAppium },
  webdriverio: { icon: siWebdriverio },
  tosca: { icon: siTricentis },
  cucumber: { icon: siCucumber },
  postman: { icon: siPostman },
  bruno: { icon: siBruno },
  fastapi: { icon: siFastapi },
  postgresql: { icon: siPostgresql },
  json: { icon: siJson, darkSafe: false },
  copilot: { icon: siGithubcopilot, darkSafe: false },
  claude: { icon: siClaude },
  mcp: { icon: siModelcontextprotocol, darkSafe: false },
  git: { icon: siGit },
  githubactions: { icon: siGithubactions },
  jira: { icon: siJira },
  androidstudio: { icon: siAndroidstudio },
  shopify: { icon: siShopify },
};

const FILE_LOGOS: Partial<Record<LogoKey, string>> = {
  playwright: '/images/logos/playwright.svg',
  java: '/images/logos/java.svg',
  salesforce: '/images/logos/salesforce.svg',
  browserstack: '/images/logos/browserstack.svg',
};

const FALLBACK_ICONS: Partial<Record<LogoKey, LucideIcon>> = {
  sql: Database,
  zephyr: CheckSquare,
  reportportal: BarChart3,
  allure: FileCheck2,
  bmad: Workflow,
  prompt: MessageSquareCode,
  pom: Layers,
  fixtures: TestTube2,
  api: FlaskConical,
};

interface ToolLogoProps {
  logo: LogoKey;
  label?: string;
  size?: number;
  className?: string;
}

export function ToolLogo({ logo, size = 18, className = '' }: ToolLogoProps) {
  const fileSrc = FILE_LOGOS[logo];
  if (fileSrc) {
    return (
      <img
        src={fileSrc}
        alt=""
        aria-hidden="true"
        width={size}
        height={size}
        style={{ width: size, height: size }}
        className={`shrink-0 object-contain grayscale opacity-75 transition-[filter,opacity] duration-200 ease-ui group-hover:grayscale-0 group-hover:opacity-100 ${className}`}
        loading="lazy"
      />
    );
  }

  if (logo === 'microsoft') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        aria-hidden="true"
        className={`shrink-0 grayscale opacity-75 transition-[filter,opacity] duration-200 ease-ui group-hover:grayscale-0 group-hover:opacity-100 ${className}`}
      >
        <rect x="2" y="2" width="9.2" height="9.2" fill="#F25022" />
        <rect x="12.8" y="2" width="9.2" height="9.2" fill="#7FBA00" />
        <rect x="2" y="12.8" width="9.2" height="9.2" fill="#00A4EF" />
        <rect x="12.8" y="12.8" width="9.2" height="9.2" fill="#FFB900" />
      </svg>
    );
  }

  if (logo === 'uipath') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        aria-hidden="true"
        className={`shrink-0 text-[var(--ink-muted)] transition-colors duration-200 ease-ui group-hover:text-[#FA4616] ${className}`}
      >
        <rect x="2" y="2" width="20" height="20" rx="4" fill="currentColor" />
        <text
          x="12"
          y="16"
          textAnchor="middle"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
          fontWeight="700"
          fontSize="11"
          fill="var(--surface)"
        >
          Ui
        </text>
      </svg>
    );
  }

  const siEntry = SIMPLE_ICONS[logo];
  if (siEntry) {
    const hoverColor = siEntry.darkSafe === false ? 'var(--ink)' : `#${siEntry.icon.hex}`;
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        aria-hidden="true"
        className={`shrink-0 text-[var(--ink-muted)] transition-colors duration-200 ease-ui group-hover:text-[var(--brand-color)] ${className}`}
        style={{ '--brand-color': hoverColor } as React.CSSProperties}
      >
        <path d={siEntry.icon.path} fill="currentColor" />
      </svg>
    );
  }

  const FallbackIcon = FALLBACK_ICONS[logo] ?? Layers;
  return (
    <FallbackIcon
      width={size}
      height={size}
      strokeWidth={1.5}
      aria-hidden="true"
      className={`shrink-0 text-[var(--ink-muted)] transition-colors duration-200 ease-ui group-hover:text-[var(--accent)] ${className}`}
    />
  );
}
