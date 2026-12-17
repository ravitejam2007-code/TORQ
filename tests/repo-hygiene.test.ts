import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { findWorkspacePackageDirs } from '../scripts/run-workspaces.mjs';
import { scanRepository } from '../scripts/secret-scan.mjs';

const REPO_ROOT = path.resolve(import.meta.dirname, '..');
const IGNORED_DIRS = new Set(['.git', 'node_modules', '.next', 'dist', 'out', 'coverage']);
const LEGACY_BRAND = ['torq', 'code'].join('');

function collectTextFiles(dirPath: string): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      if (!IGNORED_DIRS.has(entry.name)) {
        results.push(...collectTextFiles(fullPath));
      }
      continue;
    }

    if (!entry.isFile() || entry.name === 'package-lock.json') {
      continue;
    }

    const buf = fs.readFileSync(fullPath);
    const sampleLength = Math.min(buf.length, 4096);
    let isBinary = false;
    for (let i = 0; i < sampleLength; i += 1) {
      if (buf[i] === 0) {
        isBinary = true;
        break;
      }
    }
    if (!isBinary) {
      results.push(fullPath);
    }
  }
  return results;
}

describe('repository documentation and hygiene baseline', () => {
  it('resolves every relative link in docs/INDEX.md', () => {
    const indexPath = path.join(REPO_ROOT, 'docs', 'INDEX.md');
    const content = fs.readFileSync(indexPath, 'utf8');
    const matches = [...content.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)];

    expect(matches.length).toBeGreaterThan(0);

    for (const match of matches) {
      const target = match[1];
      expect(target).toBeDefined();
      if (target && !target.startsWith('http')) {
        const resolved = path.resolve(path.dirname(indexPath), target);
        expect(fs.existsSync(resolved), `Missing indexed doc: ${target}`).toBe(true);
      }
    }
  });

  it('standardizes project naming as TORQ across the entire repository', () => {
    expect(fs.existsSync(path.join(REPO_ROOT, 'docs', 'operations', 'FIRST_AGENT_PROMPT.md'))).toBe(
      true,
    );
    expect(
      fs.existsSync(path.join(REPO_ROOT, ['Torq', 'code_Project_Documentation'].join(''))),
    ).toBe(false);

    const repoFiles = collectTextFiles(REPO_ROOT);
    expect(repoFiles.length).toBeGreaterThan(20);

    for (const file of repoFiles) {
      const text = fs.readFileSync(file, 'utf8');
      expect(text.toLowerCase(), `Legacy name found in ${file}`).not.toContain(LEGACY_BRAND);
    }
  });

  it('includes required ADR template sections in every ADR', () => {
    const decisionsDir = path.join(REPO_ROOT, 'docs', 'decisions');
    const adrFiles = fs.readdirSync(decisionsDir).filter((name) => /^ADR-\d{3}-.+\.md$/.test(name));

    expect(adrFiles.length).toBeGreaterThanOrEqual(3);

    const requiredTerms = [
      'Status:',
      'Date:',
      'Approver:',
      '## Context',
      '## Decision',
      '## Alternatives',
      '## Consequences',
      '## Security/privacy impact',
    ];

    for (const adrFile of adrFiles) {
      const text = fs.readFileSync(path.join(decisionsDir, adrFile), 'utf8');
      for (const term of requiredTerms) {
        expect(text, `${adrFile} missing "${term}"`).toContain(term);
      }
    }
  });

  it('passes secret scan on workspace and detects env, tokens, and extensionless files without leaking values', () => {
    expect(scanRepository(REPO_ROOT)).toEqual([]);

    const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'torq-scan-'));
    try {
      const syntheticGithubPat = [
        'github',
        'pat',
        '11ABCDEFGHIJKLMNOPQRST',
        '1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ123',
      ].join('_');
      const syntheticClassicPat = ['ghp', '1234567890abcdefghijklmnopqrstuvwxyz'].join('_');
      const syntheticAnthropicKey = ['sk', 'ant', 'api03', 'abcdefghijklmnopqrstuvwxyz1234'].join(
        '-',
      );
      const syntheticOpenAiKey = ['sk', 'proj', 'abcdefghijklmnopqrstuvwxyz1234'].join('-');
      const syntheticGoogleKey = ['AIza', 'SyAbCdEfGhIjKlMnOpQrStUvWxYz1234567'].join('');
      const syntheticNpmToken = 'secret-npm-auth-value-12345';

      fs.writeFileSync(path.join(tempDir, '.env'), 'TEST=1\n');
      fs.writeFileSync(path.join(tempDir, '.env.local'), 'TEST=2\n');
      fs.writeFileSync(path.join(tempDir, '.env.example'), 'PORT=3000\n');
      fs.writeFileSync(
        path.join(tempDir, 'Dockerfile'),
        `ENV GH_TOKEN=${syntheticGithubPat}\nENV GOOGLE_KEY=${syntheticGoogleKey}\n`,
      );
      fs.writeFileSync(
        path.join(tempDir, '.npmrc'),
        `//registry.npmjs.org/:_authToken=${syntheticNpmToken}\n`,
      );
      fs.writeFileSync(
        path.join(tempDir, 'tokens.ts'),
        [
          `const a = "${syntheticClassicPat}";`,
          `const b = "${syntheticAnthropicKey}";`,
          `const c = "${syntheticOpenAiKey}";`,
        ].join('\n'),
      );
      fs.writeFileSync(path.join(tempDir, 'binary.dat'), Buffer.from([0x00, 0x01, 0x02]));

      const findings = scanRepository(tempDir);
      expect(findings).toEqual(
        expect.arrayContaining([
          { file: '.env', reason: 'forbidden_env_file' },
          { file: '.env.local', reason: 'forbidden_env_file' },
          { file: 'Dockerfile', reason: 'github_fine_grained_pat' },
          { file: 'Dockerfile', reason: 'google_api_key' },
          { file: '.npmrc', reason: 'npmrc_auth_token' },
          { file: 'tokens.ts', reason: 'github_classic_token' },
          { file: 'tokens.ts', reason: 'anthropic_key' },
          { file: 'tokens.ts', reason: 'openai_key' },
        ]),
      );
      expect(findings.some((f) => f.file === '.env.example')).toBe(false);
      expect(findings.some((f) => f.file === 'binary.dat')).toBe(false);

      const serialized = JSON.stringify(findings);
      for (const secret of [
        syntheticGithubPat,
        syntheticClassicPat,
        syntheticAnthropicKey,
        syntheticOpenAiKey,
        syntheticGoogleKey,
        syntheticNpmToken,
      ]) {
        expect(serialized).not.toContain(secret);
      }
    } finally {
      fs.rmSync(tempDir, { recursive: true, force: true });
    }
  });

  it('configures and discovers nested frontend, backend, and shared workspaces', () => {
    const rootPkg = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, 'package.json'), 'utf8')) as {
      workspaces?: string[];
    };
    expect(rootPkg.workspaces).toEqual(['apps/frontend/*', 'apps/backend/*', 'packages/*']);
    expect(findWorkspacePackageDirs(REPO_ROOT)).toEqual([
      'packages/config',
      'packages/contracts',
      'packages/shared',
      'apps/backend/api',
      'apps/frontend/portal',
      'apps/frontend/web',
    ]);

    const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'torq-ws-'));
    try {
      fs.writeFileSync(
        path.join(tempDir, 'package.json'),
        JSON.stringify({
          name: 'torq-ws-test',
          workspaces: ['apps/frontend/*', 'apps/backend/*', 'packages/*'],
        }),
      );

      const expectedWorkspaces = [
        'apps/backend/api',
        'apps/frontend/portal',
        'apps/frontend/web',
        'packages/config',
        'packages/contracts',
        'packages/shared',
      ];

      for (const rel of expectedWorkspaces) {
        const dir = path.join(tempDir, rel);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, 'package.json'), JSON.stringify({ name: rel }));
      }

      // Directory without package.json and non-matching nested directory must be ignored
      fs.mkdirSync(path.join(tempDir, 'apps', 'frontend', 'empty-dir'), { recursive: true });
      fs.mkdirSync(path.join(tempDir, 'apps', 'other', 'ignored'), { recursive: true });
      fs.writeFileSync(
        path.join(tempDir, 'apps', 'other', 'ignored', 'package.json'),
        JSON.stringify({ name: 'ignored' }),
      );

      expect(findWorkspacePackageDirs(tempDir)).toEqual([
        'packages/config',
        'packages/contracts',
        'packages/shared',
        'apps/backend/api',
        'apps/frontend/portal',
        'apps/frontend/web',
      ]);
    } finally {
      fs.rmSync(tempDir, { recursive: true, force: true });
    }
  });
});
