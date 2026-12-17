import {
  ApiErrorEnvelopeSchema,
  HealthResponseSchema,
  type HealthResponse,
  parseWithContract,
} from '@torq/contracts';
import { toSafeErrorMessage } from '@torq/shared';

export type ApiHealthFetchResult =
  | { readonly ok: true; readonly data: HealthResponse }
  | { readonly ok: false; readonly message: string };

/**
 * Check TORQ Platform API liveness from the Web workspace foundation shell.
 */
export async function fetchApiHealth(
  apiBaseUrl: string,
  signal?: AbortSignal,
): Promise<ApiHealthFetchResult> {
  try {
    const response = await fetch(`${apiBaseUrl}/health`, {
      method: 'GET',
      headers: { accept: 'application/json' },
      cache: 'no-store',
      ...(signal ? { signal } : {}),
    });

    const json: unknown = await response.json().catch(() => null);

    if (!response.ok) {
      const apiErr = parseWithContract(ApiErrorEnvelopeSchema, json);
      if (apiErr.ok) {
        return { ok: false, message: apiErr.data.error.message };
      }
      return {
        ok: false,
        message: `Platform API returned HTTP ${response.status}.`,
      };
    }

    const parsed = parseWithContract(HealthResponseSchema, json);
    if (!parsed.ok) {
      return {
        ok: false,
        message: 'Platform API returned an unexpected health payload.',
      };
    }

    return { ok: true, data: parsed.data };
  } catch (err) {
    return {
      ok: false,
      message: toSafeErrorMessage(err, 'Unable to connect to the TORQ Platform API.'),
    };
  }
}
