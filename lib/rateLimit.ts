import { prisma } from "./db";

const RATE_LIMIT_WINDOW = 60 * 60 * 1000; // 1 hour
const MAX_REQUESTS = 5;

export async function checkRateLimit(ip: string, action: string): Promise<boolean> {
  const now = new Date();
  const windowStart = new Date(now.getTime() - RATE_LIMIT_WINDOW);

  // Clean up expired entries
  await prisma.rateLimit.deleteMany({
    where: {
      expiresAt: {
        lt: now,
      },
    },
  });

  // Get or create rate limit record
  const record = await prisma.rateLimit.findUnique({
    where: {
      ip_action: {
        ip,
        action,
      },
    },
  });

  if (!record) {
    // Create new record
    await prisma.rateLimit.create({
      data: {
        ip,
        action,
        count: 1,
        expiresAt: new Date(now.getTime() + RATE_LIMIT_WINDOW),
      },
    });
    return true;
  }

  // Check if within limits
  if (record.count >= MAX_REQUESTS && record.expiresAt > now) {
    return false;
  }

  // Update count
  await prisma.rateLimit.update({
    where: {
      ip_action: {
        ip,
        action,
      },
    },
    data: {
      count: {
        increment: 1,
      },
    },
  });

  return true;
}

export function getClientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }
  return request.headers.get("x-real-ip") || "unknown";
}
