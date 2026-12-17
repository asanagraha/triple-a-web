import { headers } from "next/headers";

type Bucket = {
  count: number;
  resetAt: number;
};

const globalForLimiter = globalThis as unknown as {
  rateLimitBuckets?: Map<string, Bucket>;
};

const buckets = globalForLimiter.rateLimitBuckets ?? new Map<string, Bucket>();
globalForLimiter.rateLimitBuckets = buckets;

export type RateLimitResult = {
  ok: boolean;
  retryAfterSeconds: number;
};

/**
 * In-memory limiter for the prototype. It resets when the server restarts and
 * is not shared between instances; replace with a persistent store before launch.
 */
export function checkRateLimit(
  key: string,
  limit = 5,
  windowMs = 10 * 60 * 1000,
): RateLimitResult {
  const now = Date.now();
  const current = buckets.get(key);

  if (!current || current.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true, retryAfterSeconds: 0 };
  }

  if (current.count >= limit) {
    return {
      ok: false,
      retryAfterSeconds: Math.max(1, Math.ceil((current.resetAt - now) / 1000)),
    };
  }

  current.count += 1;
  return { ok: true, retryAfterSeconds: 0 };
}

export async function getClientIp(): Promise<string> {
  const store = await headers();
  const forwarded = store.get("x-forwarded-for");

  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }

  return store.get("x-real-ip") ?? "local";
}
