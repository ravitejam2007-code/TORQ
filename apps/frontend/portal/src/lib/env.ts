export interface PortalEnvConfig {
  readonly webUrl: string;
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

export function getPortalEnv(): PortalEnvConfig {
  return {
    webUrl: normalizePublicUrl(process.env.NEXT_PUBLIC_WEB_URL, 'http://localhost:3001'),
    apiUrl: normalizePublicUrl(process.env.NEXT_PUBLIC_API_URL, 'http://localhost:4000'),
  };
}
