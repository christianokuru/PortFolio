// Best effort: counts live in one Worker instance's memory, so this stops simple floods only.
// The lasting limit is the count of saved rows in Neon.
const hits = new Map<string, number[]>();

/** Records a hit and says whether this key has gone over the limit. */
export function isRateLimited(key: string, limit: number, windowMs: number, now = Date.now()) {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 1000) {
    // Drop only stale entries so a flood of fake IPs can't reset everyone's limit
    for (const [k, times] of hits) if (!times.some((t) => now - t < windowMs)) hits.delete(k);
  }
  return recent.length > limit;
}
