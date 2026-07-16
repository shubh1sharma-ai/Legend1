import type { NextFunction, Request, Response } from "express";

/** Baseline security response headers for the API. */
export function securityHeaders(_req: Request, res: Response, next: NextFunction) {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "no-referrer");
  res.setHeader("X-Robots-Tag", "noindex, nofollow");
  if (process.env.NODE_ENV === "production") {
    res.setHeader(
      "Strict-Transport-Security",
      "max-age=63072000; includeSubDomains; preload"
    );
  }
  next();
}

type Bucket = { count: number; resetAt: number };

const loginBuckets = new Map<string, Bucket>();

/** Simple in-memory rate limit for login attempts (per IP). */
export function rateLimitLogin(req: Request, res: Response, next: NextFunction) {
  const ip =
    (req.headers["x-forwarded-for"] as string)?.split(",")[0]?.trim() ||
    req.socket.remoteAddress ||
    "unknown";
  const now = Date.now();
  const windowMs = 15 * 60 * 1000;
  const max = 20;
  const bucket = loginBuckets.get(ip);

  if (!bucket || bucket.resetAt < now) {
    loginBuckets.set(ip, { count: 1, resetAt: now + windowMs });
    next();
    return;
  }

  bucket.count += 1;
  if (bucket.count > max) {
    res.status(429).json({ error: "Too many login attempts. Try again later." });
    return;
  }
  next();
}
