import { z } from 'zod';

const DEFAULT_CORS_ORIGINS =
  'http://localhost:3000,http://127.0.0.1:3000,http://localhost:3001,http://127.0.0.1:3001';

const LogLevelSchema = z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace', 'silent']);

const EnvInputSchema = z.object({
  HOST: z.string().trim().min(1).default('127.0.0.1'),
  PORT: z.coerce.number().int().min(1).max(65535).default(4000),
  LOG_LEVEL: LogLevelSchema.default('info'),
  CORS_ORIGINS: z.string().default(DEFAULT_CORS_ORIGINS),
});

export interface ApiEnvConfig {
  readonly host: string;
  readonly port: number;
  readonly logLevel: z.infer<typeof LogLevelSchema>;
  readonly corsOrigins: readonly string[];
}

/**
 * Parse and validate backend API runtime environment variables without echoing secret values.
 */
export function parseApiEnv(rawEnv: Record<string, string | undefined>): ApiEnvConfig {
  const parsed = EnvInputSchema.safeParse({
    HOST: rawEnv.HOST,
    PORT: rawEnv.PORT,
    LOG_LEVEL: rawEnv.LOG_LEVEL,
    CORS_ORIGINS: rawEnv.CORS_ORIGINS,
  });

  if (!parsed.success) {
    const keys = parsed.error.issues.map((issue) => issue.path.join('.') || 'env').join(', ');
    throw new Error(`Invalid backend API environment configuration for: ${keys}`);
  }

  const rawOrigins = parsed.data.CORS_ORIGINS.split(',')
    .map((origin) => origin.trim())
    .filter((origin) => origin.length > 0);

  for (const origin of rawOrigins) {
    let url: URL;
    try {
      url = new URL(origin);
    } catch {
      throw new Error(`Invalid CORS_ORIGINS URL entry: ${origin}`);
    }
    if (url.protocol !== 'http:' && url.protocol !== 'https:') {
      throw new Error(`Unsupported CORS_ORIGINS protocol: ${url.protocol}`);
    }
  }

  return {
    host: parsed.data.HOST,
    port: parsed.data.PORT,
    logLevel: parsed.data.LOG_LEVEL,
    corsOrigins: rawOrigins,
  };
}
