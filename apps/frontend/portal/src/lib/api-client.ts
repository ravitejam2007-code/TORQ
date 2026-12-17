import {
  ApiErrorEnvelopeSchema,
  MetaResponseSchema,
  type MetaResponse,
  parseWithContract,
} from '@torq/contracts';
import { toSafeErrorMessage } from '@torq/shared';

export type ApiMetaFetchResult =
  | { readonly ok: true; readonly data: MetaResponse }
  | { readonly ok: false; readonly message: string };

/**
 * Fetch non-sensitive v1 platform metadata from the TORQ backend API.
 */
export async function fetchApiMeta(
  apiBaseUrl: string,
  signal?: AbortSignal,
): Promise<ApiMetaFetchResult> {
  try {
    const response = await fetch(`${apiBaseUrl}/api/v1/meta`, {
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

    const parsed = parseWithContract(MetaResponseSchema, json);
    if (!parsed.ok) {
      return {
        ok: false,
        message: 'Platform API returned an unexpected metadata format.',
      };
    }

    return { ok: true, data: parsed.data };
  } catch (err) {
    return {
      ok: false,
      message: toSafeErrorMessage(err, 'Unable to reach the TORQ Platform API.'),
    };
  }
}
