export const github = 'https://github.com/andrewjerry';
export const site = 'https://andrewjerry.github.io';
export const tracks = {
  agents: 'AI & runtime',
  cloud: 'Edge & cloud',
  appsec: 'Parsing, recon & AppSec',
};

interface Tool {
  name: string;
  track: keyof typeof tracks;
  language: string;
  description: string;
  deps: number;
  tests: number;
  layer?: { title: string; detail: string; package: string };
  demo?: { order: number; prompt: string };
  pending?: boolean;
}

// Direct runtime dependencies exclude peers. Test counts include integration tests.
export const tools: Tool[] = [
  {
    name: 'agent-ward',
    track: 'agents',
    language: 'TypeScript',
    deps: 1,
    tests: 436,
    description: 'Checks tool calls against signed capability policies and stops runaway loops.',
    layer: {
      title: 'Policy',
      package: '@ajerry/agent-ward',
      detail:
        'Sign a policy with Ed25519 and check each tool call against it. An override can narrow what the agent can do, but it can’t grant new permissions.',
    },
  },
  {
    name: 'agent-egress-proxy',
    track: 'agents',
    language: 'TypeScript / Docker',
    deps: 1,
    tests: 129,
    description: 'Restricts outbound traffic by UID and adds credentials only for approved domains.',
    layer: {
      title: 'Egress',
      package: 'agent-egress-proxy',
      detail:
        'Route agent traffic through a sidecar with UID-scoped iptables rules. The proxy checks the destination and adds credentials without exposing them to the agent.',
    },
  },
  {
    name: 'agent-sandbox-verify',
    track: 'agents',
    language: 'TypeScript / Docker',
    deps: 0,
    tests: 24,
    description: 'Tests filesystem, credential, and network isolation inside the running sandbox.',
    layer: {
      title: 'Verification',
      package: 'agent-sandbox-verify',
      detail:
        'Run checks inside the container to see which files, credentials, and hosts the agent can actually reach. Export the results as JSON or SARIF for CI.',
    },
  },
  {
    name: 'agent-boundary-guard',
    track: 'agents',
    language: 'Python',
    deps: 0,
    tests: 51,
    description: 'Checks Python imports against module boundaries using the syntax tree.',
  },
  {
    name: 'safe-genui-spec',
    track: 'agents',
    language: 'TypeScript / React',
    deps: 3,
    tests: 28,
    description: 'Validates model-generated UI specs and limits JSONata expressions before rendering.',
    demo: {
      order: 4,
      prompt: 'Edit a UI spec and see which components, props, and URLs the renderer rejects.',
    },
  },
  {
    name: 'audit-gated-holdout',
    track: 'agents',
    language: 'Python',
    deps: 0,
    tests: 22,
    description: 'Gates access to evaluation data with single-use tokens and a hash-chained audit log.',
  },
  {
    name: 'cf-worker-security-kit',
    track: 'cloud',
    language: 'TypeScript',
    deps: 0,
    tests: 32,
    description: 'Verifies JWTs and webhooks and limits request body size on Cloudflare Workers.',
  },
  {
    name: 'cf-byok-vault',
    track: 'cloud',
    language: 'TypeScript',
    deps: 0,
    tests: 27,
    description:
      'Encrypts tenant credentials with AES-256-GCM and rotates wrapping keys in Durable Objects.',
  },
  {
    name: 'gcp-kms-envelope-tokens',
    track: 'cloud',
    language: 'TypeScript',
    deps: 0,
    tests: 23,
    description: 'Encrypts tokens with Google Cloud KMS and clears data key buffers after use.',
  },
  {
    name: 'aws-cross-account-upload-kit',
    track: 'cloud',
    language: 'TypeScript / Terraform',
    deps: 5,
    tests: 39,
    description:
      'Scopes cross-account S3 uploads with STS, checks file signatures, and sanitizes object keys.',
  },
  {
    name: 'pg-rls-guardrails',
    track: 'cloud',
    language: 'SQL / TypeScript',
    deps: 0,
    tests: 40,
    description:
      'Scopes tenant IDs to PostgreSQL transactions. CI runs 10 row-level security tests as a non-superuser.',
  },
  {
    name: 'ioc-scan',
    track: 'appsec',
    language: 'TypeScript',
    deps: 1,
    tests: 244,
    pending: true,
    description: 'Extracts IPs, domains, URLs, CVEs, and ATT&CK IDs from text or the DOM.',
    demo: {
      order: 1,
      prompt: 'Paste an incident report to extract indicators, including defanged URLs and IPs.',
    },
  },
  {
    name: 'dfir-parsekit',
    track: 'appsec',
    language: 'TypeScript',
    deps: 0,
    tests: 601,
    pending: true,
    description: 'Parses forensic timestamps, Base64, and User-Agent strings in Node.js or a browser.',
    demo: {
      order: 2,
      prompt: 'Convert a Windows FILETIME, decode Base64, or inspect a User-Agent string.',
    },
  },
  {
    name: 'domain-posture-audit',
    track: 'appsec',
    language: 'TypeScript',
    deps: 0,
    tests: 36,
    description: 'Checks DNS, email authentication, RDAP, TLS, and HTTP headers from the CLI.',
    demo: {
      order: 3,
      prompt:
        'Compare DNS records before and after a cutover. Your browser queries Cloudflare directly.',
    },
  },
  {
    name: 'repo-security-gates',
    track: 'appsec',
    language: 'JavaScript',
    deps: 0,
    tests: 31,
    description: 'Checks Actions permissions, lockfile versions, extension archives, and SBOMs in CI.',
  },
  {
    name: 'gluetun-recon-mcp',
    track: 'appsec',
    language: 'Python / Docker',
    deps: 1,
    tests: 87,
    description: 'Keeps containerized recon tools behind a Gluetun VPN kill switch.',
  },
  {
    name: 'bugcrowd-mcp',
    track: 'appsec',
    language: 'Python',
    deps: 2,
    tests: 64,
    description: 'Connects MCP clients to the Bugcrowd REST API with an optional read-only mode.',
  },
];

export const layers = tools.filter((tool) => tool.layer);
export const demos = tools.filter((tool) => tool.demo).sort((a, b) => a.demo!.order - b.demo!.order);
export const number = (n: number) => String(n).padStart(2, '0');
