export interface WebEnvConfig {
  readonly portalUrl: string;
  readonly apiUrl: string;
}

function normalizePublicUrl(value: string | undefined, fallback: string): string {
  const candidate = value?.trim();
  if (!candidate) {
    return fallback;
  }
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString().replace(/\/+$/, '');
    }
  } catch {
    return fallback;
  }
  return fallback;
}

export function getWebEnv(): WebEnvConfig {
  return {
    portalUrl: normalizePublicUrl(process.env.NEXT_PUBLIC_PORTAL_URL, 'http://localhost:3000'),
    apiUrl: normalizePublicUrl(process.env.NEXT_PUBLIC_API_URL, 'http://localhost:4000'),
  };
}
