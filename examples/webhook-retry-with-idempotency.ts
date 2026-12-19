/**
 * Webhook retry + idempotency helper for SDK consumers.
 *
 * Root cause of double-applied webhooks: a retry after a timeout cannot tell
 * whether the first delivery was processed, so consumers either deduplicate by
 * hand (usually incorrectly) or apply the event twice. Pairing a stable
 * idempotency key with explicit failure classification makes retries safe.
 *
 * Dependency-free; usable from an Express handler or a queue worker.
 */
export type WebhookFailureKind = "transient" | "permanent" | "cancelled";

export interface WebhookFailure {
  kind: WebhookFailureKind;
  reason: string;
  status?: number;
  retryable: boolean;
}

export interface RetryPolicy {
  maxAttempts: number;
  baseDelayMs: number;
  maxDelayMs: number;
}

export const defaultPolicy: RetryPolicy = { maxAttempts: 4, baseDelayMs: 500, maxDelayMs: 10000 };

export function classify(status: number | undefined, error?: unknown): WebhookFailure {
  const reason = error ? String((error as Error).message ?? error).slice(0, 300) : "no response";
  if (error && /abort|cancel/i.test(String((error as Error).name))) {
    return { kind: "cancelled", reason, retryable: false };
  }
  if (status === 429 || (status !== undefined && status >= 500) || (status === undefined && error)) {
    return { kind: "transient", reason, status, retryable: true };
  }
  return { kind: "permanent", reason, status, retryable: false };
}

/** Stable per-event key; same event always maps to the same key across retries. */
export function idempotencyKey(webhookType: string, webhookId: string): string {
  return `plaid:${webhookType}:${webhookId}`;
}

export function delayFor(attempt: number, policy: RetryPolicy = defaultPolicy): number {
  if (attempt < 1) return 0;
  return Math.min(policy.baseDelayMs * 2 ** (attempt - 1), policy.maxDelayMs);
}

/**
 * Deliver a webhook payload, retrying only transient failures.
 * `seen` must be a persistent set (Redis/DB), not an in-memory one.
 */
export async function deliverOnce<T>(
  event: { webhook_type: string; webhook_id: string },
  send: (key: string) => Promise<T>,
  seen: { has(key: string): Promise<boolean> | boolean; add(key: string): Promise<void> | void },
  policy: RetryPolicy = defaultPolicy,
  sleep: (ms: number) => Promise<void> = (ms) => new Promise((r) => setTimeout(r, ms)),
): Promise<{ status: "applied" | "duplicate"; result?: T } | { status: "failed"; failure: WebhookFailure }> {
  const key = idempotencyKey(event.webhook_type, event.webhook_id);
  if (await seen.has(key)) return { status: "duplicate" };

  let lastFailure: WebhookFailure | undefined;
  for (let attempt = 1; attempt <= policy.maxAttempts; attempt++) {
    try {
      const result = await send(key);
      await seen.add(key);
      return { status: "applied", result };
    } catch (error) {
      const status = (error as { status?: number; statusCode?: number }).status ??
        (error as { statusCode?: number }).statusCode;
      lastFailure = classify(status, error);
      if (!lastFailure.retryable || attempt === policy.maxAttempts) break;
      await sleep(delayFor(attempt, policy));
    }
  }
  return { status: "failed", failure: lastFailure! };
}
