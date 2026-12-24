// Small in-memory limiter. Each server instance keeps its own counts, so it
// slows abuse down rather than stopping a determined attacker.
const hits = new Map<string, number[]>();

export function tooMany(
  request: Request,
  bucket: string,
  limit: number,
  windowMs = 15 * 60 * 1000
): boolean {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  const key = `${bucket}:${ip}`;
  const now = Date.now();
  const recent = (hits.get(key) || []).filter((t) => now - t < windowMs);
  recent.push(now);
  if (hits.size > 5000) hits.clear();
  hits.set(key, recent);
  return recent.length > limit;
}
