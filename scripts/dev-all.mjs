import { spawn, spawnSync } from 'node:child_process';
import { setTimeout } from 'node:timers';

const npmCommand = process.platform === 'win32' ? 'npm.cmd' : 'npm';

const buildPkgs = spawnSync(npmCommand, ['run', 'build:packages'], {
  stdio: 'inherit',
  shell: process.platform === 'win32',
});

if ((buildPkgs.status ?? 1) !== 0) {
  process.exit(buildPkgs.status ?? 1);
}

const services = [
  { name: 'api', workspace: '@torq/api' },
  { name: 'portal', workspace: '@torq/portal' },
  { name: 'web', workspace: '@torq/web' },
];

const children = [];
let shuttingDown = false;

function pipePrefixed(stream, prefix, target) {
  if (!stream) {
    return;
  }
  let remainder = '';
  stream.on('data', (chunk) => {
    remainder += chunk.toString('utf8');
    const lines = remainder.split(/\r?\n/);
    remainder = lines.pop() ?? '';
    for (const line of lines) {
      target.write(`[${prefix}] ${line}\n`);
    }
  });
  stream.on('end', () => {
    if (remainder.length > 0) {
      target.write(`[${prefix}] ${remainder}\n`);
    }
  });
}

function shutdownAll(exitCode = 0) {
  if (shuttingDown) {
    return;
  }
  shuttingDown = true;

  for (const child of children) {
    if (!child.killed) {
      child.kill('SIGTERM');
    }
  }

  setTimeout(() => process.exit(exitCode), 300).unref();
}

process.on('SIGINT', () => shutdownAll(0));
process.on('SIGTERM', () => shutdownAll(0));

for (const svc of services) {
  const child = spawn(npmCommand, ['run', 'dev', `--workspace=${svc.workspace}`], {
    stdio: ['ignore', 'pipe', 'pipe'],
    shell: process.platform === 'win32',
  });
  pipePrefixed(child.stdout, svc.name, process.stdout);
  pipePrefixed(child.stderr, svc.name, process.stderr);

  child.on('exit', (code) => {
    if (!shuttingDown) {
      console.error(`[${svc.name}] exited unexpectedly with code ${code ?? 1}`);
      shutdownAll(code ?? 1);
    }
  });

  children.push(child);
}
