import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const IGNORED_DIRS = new Set(['.git', 'node_modules', '.next', 'dist', 'out', 'coverage']);

const MAX_SCAN_BYTES = 1024 * 1024; // 1 MiB safety cap per file

const BINARY_EXTENSIONS = new Set([
  '.png',
  '.jpg',
  '.jpeg',
  '.gif',
  '.webp',
  '.ico',
  '.woff',
  '.woff2',
  '.ttf',
  '.eot',
  '.pdf',
  '.zip',
  '.tar',
  '.gz',
  '.exe',
  '.dll',
  '.so',
  '.dylib',
  '.db',
  '.sqlite',
]);

const KNOWN_EXTENSIONLESS_TEXT_FILES = new Set([
  'Dockerfile',
  'Containerfile',
  'Makefile',
  'Procfile',
  '.npmrc',
  '.nvmrc',
  '.node-version',
  '.gitignore',
  '.prettierignore',
  '.dockerignore',
  '.editorconfig',
  '.gitattributes',
]);

/**
 * Build secret patterns dynamically so this file does not match its own rules.
 */
const SECRET_PATTERNS = [
  {
    name: 'private_key_block',
    regex: new RegExp(['-----BEGIN', ' (?:RSA |EC |DSA |OPENSSH |PGP )?PRIVATE KEY-----'].join('')),
  },
  {
    name: 'anthropic_key',
    regex: new RegExp(['\\bsk-ant-', '[A-Za-z0-9_-]{20,}\\b'].join('')),
  },
  {
    name: 'openai_key',
    regex: new RegExp(['\\bsk-(?!ant-)', '(?:proj-|svcacct-)?[A-Za-z0-9_-]{20,}\\b'].join('')),
  },
  {
    name: 'google_api_key',
    regex: new RegExp(['\\bAIza', '[0-9A-Za-z_-]{35}\\b'].join('')),
  },
  {
    name: 'github_classic_token',
    regex: new RegExp(['\\b(?:ghp|gho|ghu|ghs|ghr)_', '[A-Za-z0-9]{36}\\b'].join('')),
  },
  {
    name: 'github_fine_grained_pat',
    regex: new RegExp(['\\bgithub_pat_', '[A-Za-z0-9_]{30,}\\b'].join('')),
  },
  {
    name: 'aws_access_key',
    regex: new RegExp(['\\b(?:AKIA|ASIA)', '[0-9A-Z]{16}\\b'].join('')),
  },
  {
    name: 'slack_token',
    regex: new RegExp(['\\bxox[baprs]-', '[0-9A-Za-z-]{10,}\\b'].join('')),
  },
  {
    name: 'huggingface_token',
    regex: new RegExp(['\\bhf_', '[A-Za-z0-9]{30,}\\b'].join('')),
  },
  {
    name: 'npm_access_token',
    regex: new RegExp(['\\bnpm_', '[A-Za-z0-9]{36}\\b'].join('')),
  },
  {
    name: 'stripe_secret_key',
    regex: new RegExp(['\\b[sr]k_(?:live|test)_', '[0-9A-Za-z]{24,}\\b'].join('')),
  },
  {
    name: 'npmrc_auth_token',
    regex: new RegExp(['//[^\\s]+/:_auth', 'Token=(?!\\$\\{)[^\\s]{8,}'].join('')),
  },
  {
    name: 'database_url_with_password',
    regex: new RegExp(
      [
        '\\b(?:postgres(?:ql)?|mysql|mongodb(?:\\+srv)?|redis)',
        '://[^:\\s/]+:[^@\\s$][^@\\s]{3,}@',
      ].join(''),
    ),
  },
];

function isTextBuffer(buffer) {
  const sampleLength = Math.min(buffer.length, 8192);
  for (let i = 0; i < sampleLength; i += 1) {
    if (buffer[i] === 0) {
      return false;
    }
  }
  return true;
}

/**
 * Recursively scan a repository directory for unignored env files and high-confidence secret patterns,
 * including extensionless files and dotfiles such as Dockerfile and .npmrc.
 * Never returns matched secret material in findings.
 */
export function scanRepository(rootDir) {
  const findings = [];

  function walk(currentDir) {
    const entries = fs.readdirSync(currentDir, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.isDirectory()) {
        if (!IGNORED_DIRS.has(entry.name)) {
          walk(path.join(currentDir, entry.name));
        }
        continue;
      }

      if (!entry.isFile()) {
        continue;
      }

      const fullPath = path.join(currentDir, entry.name);
      const relPath = path.relative(rootDir, fullPath).replaceAll('\\', '/');

      if (
        (entry.name === '.env' || entry.name.startsWith('.env.')) &&
        entry.name !== '.env.example'
      ) {
        findings.push({ file: relPath, reason: 'forbidden_env_file' });
        continue;
      }

      const ext = path.extname(entry.name).toLowerCase();
      if (BINARY_EXTENSIONS.has(ext) && !KNOWN_EXTENSIONLESS_TEXT_FILES.has(entry.name)) {
        continue;
      }

      const stat = fs.statSync(fullPath);
      if (stat.size > MAX_SCAN_BYTES) {
        continue;
      }

      const buffer = fs.readFileSync(fullPath);
      if (!KNOWN_EXTENSIONLESS_TEXT_FILES.has(entry.name) && !isTextBuffer(buffer)) {
        continue;
      }

      const content = buffer.toString('utf8');
      for (const pattern of SECRET_PATTERNS) {
        if (pattern.regex.test(content)) {
          findings.push({ file: relPath, reason: pattern.name });
        }
      }
    }
  }

  walk(rootDir);
  return findings;
}

const isCliEntrypoint =
  process.argv[1] !== undefined && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isCliEntrypoint) {
  const rootDir = process.cwd();
  const findings = scanRepository(rootDir);

  if (findings.length > 0) {
    console.error('Secret scan failed:');
    for (const finding of findings) {
      console.error(`- ${finding.file}: ${finding.reason}`);
    }
    process.exit(1);
  }

  console.log('Secret scan passed with 0 findings.');
}
