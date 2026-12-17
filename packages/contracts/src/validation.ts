import type { z } from 'zod';

export interface ContractIssue {
  path: string;
  message: string;
}

export type ContractParseResult<T> = { ok: true; data: T } | { ok: false; issues: ContractIssue[] };

/**
 * Validate untrusted input against a Zod contract schema without exposing internal Zod objects.
 */
export function parseWithContract<TSchema extends z.ZodType>(
  schema: TSchema,
  input: unknown,
): ContractParseResult<z.output<TSchema>> {
  const result = schema.safeParse(input);
  if (result.success) {
    return { ok: true, data: result.data };
  }

  return {
    ok: false,
    issues: result.error.issues.map((issue) => ({
      path: issue.path.length > 0 ? issue.path.map(String).join('.') : 'root',
      message: issue.message,
    })),
  };
}
