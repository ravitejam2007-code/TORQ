import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

/**
 * Resolve configured npm workspace package directories from root package.json,
 * supporting nested patterns such as apps/frontend/*, apps/backend/*, and packages/*.
 */
export function findWorkspacePackageDirs(rootDir) {
  const pkgPath = path.join(rootDir, 'package.json');
  if (!fs.existsSync(pkgPath)) {
    return [];
  }

  const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
  if (!Array.isArray(pkg.workspaces)) {
    return [];
  }

  const discovered = new Set();

  for (const rawPattern of pkg.workspaces) {
    if (typeof rawPattern !== 'string') {
      continue;
    }

    const pattern = rawPattern.replace(/\/+$/, '');
    if (pattern.endsWith('/*')) {
      const parentRel = pattern.slice(0, -2);
      const parentAbs = path.join(rootDir, parentRel);
      if (!fs.existsSync(parentAbs) || !fs.statSync(parentAbs).isDirectory()) {
        continue;
      }

      for (const entry of fs.readdirSync(parentAbs, { withFileTypes: true })) {
        if (!entry.isDirectory()) {
          continue;
        }
        const candidatePkg = path.join(parentAbs, entry.name, 'package.json');
        if (fs.existsSync(candidatePkg)) {
          discovered.add(`${parentRel}/${entry.name}`.replaceAll('\\', '/'));
        }
      }
      continue;
    }

    if (!pattern.includes('*')) {
      const candidatePkg = path.join(rootDir, pattern, 'package.json');
      if (fs.existsSync(candidatePkg)) {
        discovered.add(pattern.replaceAll('\\', '/'));
      }
    }
  }

  return [...discovered].sort();
}

const isCliEntrypoint =
  process.argv[1] !== undefined && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isCliEntrypoint) {
  const targetScript = process.argv[2];
  if (!targetScript || !/^[a-z0-9][a-z0-9:-]*$/i.test(targetScript)) {
    console.error('Usage: node scripts/run-workspaces.mjs <valid-script-name>');
    process.exit(1);
  }

  const workspaceDirs = findWorkspacePackageDirs(process.cwd());
  if (workspaceDirs.length === 0) {
    console.log(`No workspace packages found; skipping workspace "${targetScript}".`);
    process.exit(0);
  }

  const npmCommand = process.platform === 'win32' ? 'npm.cmd' : 'npm';
  const result = spawnSync(npmCommand, ['run', targetScript, '--workspaces', '--if-present'], {
    stdio: 'inherit',
    shell: process.platform === 'win32',
  });

  process.exit(result.status ?? 1);
}
