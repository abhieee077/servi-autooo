// Rate limiting to protect the quote form from spam/bots
// Uses Upstash Redis (free tier: 10,000 requests/day)
// If you don't want rate limiting yet, skip UPSTASH env vars
// and the API route will just skip this check gracefully.

export async function checkRateLimit(ip: string): Promise<{ allowed: boolean; remaining: number }> {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;

  // If Upstash not configured, allow all requests
  if (!url || !token) {
    return { allowed: true, remaining: 99 };
  }

  try {
    const key = `quote_rate:${ip}`;
    const limit = 5;        // max 5 submissions
    const window = 3600;    // per hour

    // Increment counter
    const incrRes = await fetch(`${url}/incr/${key}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const { result: count } = await incrRes.json();

    // Set expiry on first request
    if (count === 1) {
      await fetch(`${url}/expire/${key}/${window}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
    }

    const remaining = Math.max(0, limit - count);
    return { allowed: count <= limit, remaining };
  } catch {
    // If Redis fails, fail open (allow request)
    return { allowed: true, remaining: 99 };
  }
}

export function getIP(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  const ip = forwarded ? forwarded.split(",")[0].trim() : "unknown";
  return ip;
}
