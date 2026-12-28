import { ToolLogo, type LogoKey } from './ToolLogo';

const MARQUEE_TOOLS: { label: string; logo: LogoKey }[] = [
  { label: 'Playwright', logo: 'playwright' },
  { label: 'TypeScript', logo: 'typescript' },
  { label: 'Python', logo: 'python' },
  { label: 'JavaScript', logo: 'javascript' },
  { label: 'Java', logo: 'java' },
  { label: 'Selenium', logo: 'selenium' },
  { label: 'Appium', logo: 'appium' },
  { label: 'WebdriverIO', logo: 'webdriverio' },
  { label: 'TOSCA', logo: 'tosca' },
  { label: 'UiPath Maestro', logo: 'uipath' },
  { label: 'Claude', logo: 'claude' },
  { label: 'GitHub Copilot', logo: 'copilot' },
  { label: 'Playwright MCP', logo: 'mcp' },
  { label: 'FastAPI', logo: 'fastapi' },
  { label: 'PostgreSQL', logo: 'postgresql' },
  { label: 'Postman', logo: 'postman' },
  { label: 'Bruno', logo: 'bruno' },
  { label: 'GitHub Actions', logo: 'githubactions' },
  { label: 'BrowserStack', logo: 'browserstack' },
  { label: 'Shopify', logo: 'shopify' },
  { label: 'Salesforce', logo: 'salesforce' },
];

export function ToolMarquee() {
  return (
    <section
      aria-label="Core tools and platforms"
      className="relative overflow-hidden border-t border-[var(--border)] bg-[var(--bg)] py-5"
    >
      {/* Edge fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-28"
        style={{ background: 'linear-gradient(to right, var(--bg), transparent)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-28"
        style={{ background: 'linear-gradient(to left, var(--bg), transparent)' }}
      />

      <div className="marquee-viewport flex overflow-hidden">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1}
            className="marquee-track flex shrink-0 items-center gap-10 pr-10"
          >
            {MARQUEE_TOOLS.map((tool) => (
              <li
                key={`${copy}-${tool.label}`}
                className="group flex shrink-0 items-center gap-2 whitespace-nowrap text-xs font-medium text-[var(--ink-muted)] transition-colors duration-150 ease-ui hover:text-[var(--ink)]"
              >
                <ToolLogo logo={tool.logo} size={16} />
                <span>{tool.label}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
