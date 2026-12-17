import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

function readPackageJson(pkgPath) {
  return JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
}

/**
 * Resolve configured npm workspace package directories from root package.json,
 * ordered topologically so shared packages run before dependent packages and apps.
 */
export function findWorkspacePackageDirs(rootDir) {
  const pkgPath = path.join(rootDir, 'package.json');
  if (!fs.existsSync(pkgPath)) {
    return [];
  }

  const pkg = readPackageJson(pkgPath);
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

  const dirs = [...discovered].sort((a, b) => {
    const aIsPkg = a.startsWith('packages/');
    const bIsPkg = b.startsWith('packages/');
    if (aIsPkg !== bIsPkg) {
      return aIsPkg ? -1 : 1;
    }
    return a.localeCompare(b);
  });

  const nameToDir = new Map();
  const dirDeps = new Map();

  for (const dir of dirs) {
    const manifest = readPackageJson(path.join(rootDir, dir, 'package.json'));
    if (typeof manifest.name === 'string') {
      nameToDir.set(manifest.name, dir);
    }
    const deps = new Set([
      ...Object.keys(manifest.dependencies ?? {}),
      ...Object.keys(manifest.devDependencies ?? {}),
      ...Object.keys(manifest.peerDependencies ?? {}),
    ]);
    dirDeps.set(dir, deps);
  }

  const ordered = [];
  const visited = new Set();
  const visiting = new Set();

  function visit(dir) {
    if (visited.has(dir) || visiting.has(dir)) {
      return;
    }
    visiting.add(dir);

    for (const depName of dirDeps.get(dir) ?? []) {
      const depDir = nameToDir.get(depName);
      if (depDir) {
        visit(depDir);
      }
    }

    visiting.delete(dir);
    visited.add(dir);
    ordered.push(dir);
  }

  for (const dir of dirs) {
    visit(dir);
  }

  return ordered;
}

const isCliEntrypoint =
  process.argv[1] !== undefined && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isCliEntrypoint) {
  const targetScript = process.argv[2];
  const packagesOnly = process.argv.includes('--packages-only');
  if (!targetScript || !/^[a-z0-9][a-z0-9:-]*$/i.test(targetScript)) {
    console.error('Usage: node scripts/run-workspaces.mjs <valid-script-name> [--packages-only]');
    process.exit(1);
  }

  const rootDir = process.cwd();
  const workspaceDirs = findWorkspacePackageDirs(rootDir).filter((dir) =>
    packagesOnly ? dir.startsWith('packages/') : true,
  );
  if (workspaceDirs.length === 0) {
    console.log(`No workspace packages found; skipping workspace "${targetScript}".`);
    process.exit(0);
  }

  const npmCommand = process.platform === 'win32' ? 'npm.cmd' : 'npm';
  for (const dir of workspaceDirs) {
    const manifest = readPackageJson(path.join(rootDir, dir, 'package.json'));
    if (!manifest.scripts || typeof manifest.scripts[targetScript] !== 'string') {
      continue;
    }

    const result = spawnSync(npmCommand, ['run', targetScript, `--workspace=${dir}`], {
      stdio: 'inherit',
      shell: process.platform === 'win32',
    });

    if ((result.status ?? 1) !== 0) {
      process.exit(result.status ?? 1);
    }
  }

  process.exit(0);
}
