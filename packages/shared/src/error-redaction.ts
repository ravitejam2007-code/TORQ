/**
 * Browser-safe redaction patterns built dynamically so secret-scan does not self-match.
 */
const REDACTION_PATTERNS: readonly RegExp[] = [
  new RegExp(
    ['-----BEGIN [A-Z ]*PRIVATE KEY-----[\\s\\S]*?-----END [A-Z ]*PRIVATE KEY-----'].join(''),
    'g',
  ),
  new RegExp(['\\bsk-(?:ant-|proj-|svcacct-)?', '[A-Za-z0-9_-]{12,}\\b'].join(''), 'g'),
  new RegExp(['\\bAIza', '[0-9A-Za-z_-]{20,}\\b'].join(''), 'g'),
  new RegExp(['\\b(?:ghp|gho|ghu|ghs|ghr)_', '[A-Za-z0-9]{20,}\\b'].join(''), 'g'),
  new RegExp(['\\bgithub_pat_', '[A-Za-z0-9_]{20,}\\b'].join(''), 'g'),
  new RegExp(['\\b(?:AKIA|ASIA)', '[0-9A-Z]{16}\\b'].join(''), 'g'),
  new RegExp(['\\bBearer\\s+', '[A-Za-z0-9._-]{8,}\\b'].join(''), 'gi'),
  new RegExp(
    ['\\b((?:postgres(?:ql)?|mysql|mongodb(?:\\+srv)?|redis)://[^:\\s/]+):[^@\\s]+@'].join(''),
    'gi',
  ),
];

/**
 * Strip likely API keys, tokens, private key blocks, and inline URL passwords from text.
 */
export function redactSensitiveText(input: string): string {
  let sanitized = input;
  for (let i = 0; i < REDACTION_PATTERNS.length; i += 1) {
    const pattern = REDACTION_PATTERNS[i];
    if (!pattern) {
      continue;
    }
    if (i === REDACTION_PATTERNS.length - 1) {
      sanitized = sanitized.replace(pattern, '$1:[REDACTED]@');
    } else {
      sanitized = sanitized.replace(pattern, '[REDACTED]');
    }
  }
  return sanitized;
}

/**
 * Convert an unknown error into a single-line, redacted user-safe message with no stack trace.
 */
export function toSafeErrorMessage(
  error: unknown,
  fallback = 'An unexpected error occurred.',
): string {
  const raw = error instanceof Error ? error.message : typeof error === 'string' ? error : '';

  const firstLine = raw.split(/\r?\n/, 1)[0]?.trim() ?? '';
  if (!firstLine) {
    return fallback;
  }

  return redactSensitiveText(firstLine);
}
