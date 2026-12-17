import type { ProductDescriptor, ProductSurfaceGroup } from '@torq/contracts';

export const PRODUCT_CATALOG: readonly ProductDescriptor[] = [
  {
    slug: 'web',
    name: 'TORQ Web',
    surfaceGroup: 'browser',
    tagline: 'Browser-based AI coding workspace with explicit context and diff review.',
    purpose:
      'Provide a responsive browser coding workbench backed by shared BYOK controls, inspectable context manifests, and reviewable code diffs.',
    maturity: 'Planned',
    supportedPlatforms: ['Modern Chromium, Firefox, and Safari browsers (desktop & mobile)'],
    requirements: ['Web application shell active in M1; interactive workspace planned for M2–M5'],
    capabilities: [
      'M1 foundation shell and live Platform API health verification',
      'Planned M2: Sample workspace, CodeMirror 6 editor, and file management',
      'Planned M3–M4: Encrypted BYOK onboarding, explicit context picker, SSE streaming, and diff review',
    ],
    version: 'M1 Shell (0.1.0-alpha)',
    lastUpdated: '2026-12-16',
    actionKind: 'open-web',
    actionLabel: 'Open Web Shell',
    downloadsAvailable: false,
    plannedMilestone: 'M2–M5',
  },
  {
    slug: 'cli',
    name: 'TORQ CLI',
    surfaceGroup: 'terminal-desktop',
    tagline: 'Terminal-based AI development assistant with OS-backed credential storage.',
    purpose:
      'Run explicit prompt, context selection, streaming, and diff-review workflows directly from local project directories.',
    maturity: 'Planned',
    supportedPlatforms: ['macOS (planned)', 'Linux (planned)', 'Windows (planned)'],
    requirements: ['Runtime and package distribution to be finalized before M6'],
    capabilities: [
      'Planned: OS credential store integration with encrypted fallback',
      'Planned: Explicit include/exclude project context rules',
      'Planned: Streamed terminal diffs requiring explicit user apply',
    ],
    version: 'Planned',
    lastUpdated: '2026-12-16',
    actionKind: 'coming-soon',
    actionLabel: 'Coming Soon (M6)',
    downloadsAvailable: false,
    plannedMilestone: 'M6',
  },
  {
    slug: 'ide',
    name: 'TORQ IDE',
    surfaceGroup: 'terminal-desktop',
    tagline: 'Desktop development environment with integrated editor, terminal, and AI panel.',
    purpose:
      'Combine full local editor, explorer, terminal, source control, and BYOK AI workflows with clear permission boundaries.',
    maturity: 'Planned',
    supportedPlatforms: ['Windows (planned)', 'macOS (planned)', 'Linux (planned)'],
    requirements: ['Desktop framework and upstream license review scheduled before M7'],
    capabilities: [
      'Planned: Integrated editor, file explorer, terminal, and source control',
      'Planned: OS secure credential storage and permissioned local operations',
      'Planned: Shared context picker and diff review loop',
    ],
    version: 'Planned',
    lastUpdated: '2026-12-16',
    actionKind: 'coming-soon',
    actionLabel: 'Coming Soon (M7)',
    downloadsAvailable: false,
    plannedMilestone: 'M7',
  },
  {
    slug: 'extensions',
    name: 'TORQ Extensions',
    surfaceGroup: 'ecosystem',
    tagline: 'Permissioned editor and workflow integrations backed by security review.',
    purpose:
      'Extend TORQ safely across supported tools under explicit capability permissions, signing, and revocation controls.',
    maturity: 'Planned',
    supportedPlatforms: ['Supported host editors (to be defined after security model review)'],
    requirements: ['Extension threat model, permission API, and signing policy required before M8'],
    capabilities: [
      'Planned: Permissioned capability API and publisher verification',
      'Planned: Compatibility checks, update channels, and revocation policy',
    ],
    version: 'Planned',
    lastUpdated: '2026-12-16',
    actionKind: 'coming-soon',
    actionLabel: 'Coming Soon (M8)',
    downloadsAvailable: false,
    plannedMilestone: 'M8',
  },
] as const;

export function getProductBySlug(slug: string): ProductDescriptor | undefined {
  return PRODUCT_CATALOG.find((item) => item.slug === slug);
}

export function filterProductsByGroup(
  group: 'all' | ProductSurfaceGroup,
): readonly ProductDescriptor[] {
  if (group === 'all') {
    return PRODUCT_CATALOG;
  }
  return PRODUCT_CATALOG.filter((item) => item.surfaceGroup === group);
}

export interface ChangelogEntry {
  readonly id: string;
  readonly version: string;
  readonly date: string;
  readonly title: string;
  readonly summary: string;
  readonly changes: readonly string[];
}

export const CHANGELOG_ENTRIES: readonly ChangelogEntry[] = [
  {
    id: 'm1-foundation',
    version: 'M1 (In Development)',
    date: '2026-12-16',
    title: 'Milestone M1 — Application Foundation',
    summary:
      'Added shared packages (@torq/config, @torq/contracts, @torq/shared), Fastify API foundation, Portal Alpha, and Web workspace foundation shell.',
    changes: [
      'Portal discovery routes for Overview, Products, Docs, Downloads, Changelog, Support, Privacy/Terms, and Account status.',
      'Fastify Platform API health and v1 metadata routes with standardized redacted error envelopes.',
      'Web foundation shell displaying live API connectivity and truthful pre-M2 status.',
    ],
  },
  {
    id: 'm0-foundation',
    version: 'M0 (Completed)',
    date: '2026-12-15',
    title: 'Milestone M0 — Repository Foundation & Structural Alignment',
    summary:
      'Established TORQ documentation structure, ADRs, Node 24 LTS standardization, secret scanning, and GitHub Actions CI.',
    changes: [
      'Organized specification pack under docs/ and recorded ADR-001 through ADR-003.',
      'Configured TypeScript npm workspaces with nested apps/frontend/*, apps/backend/*, and packages/* layout.',
      'Added formatting, ESLint, TypeScript, Vitest, secret-scan, and npm audit CI gates.',
    ],
  },
] as const;
