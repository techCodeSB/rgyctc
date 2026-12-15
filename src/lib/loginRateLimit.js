import { MemoryStore, ipKeyGenerator } from 'express-rate-limit';
import { isIP } from 'node:net';
import { headers } from 'next/headers';

const MAX_ATTEMPTS = 5;
const LOCK_MS = 15 * 60 * 1000;

const attempts = new MemoryStore();
attempts.init({ windowMs: LOCK_MS });

export async function reserveLoginAttempt(scope) {
    const requestHeaders = await headers();
    // The trusted reverse proxy must append the client IP or overwrite this header.
    const ip = requestHeaders.get("x-forwarded-for")?.split(",").at(-1)?.trim()
        || requestHeaders.get("x-real-ip");
    const key = scope + ":" + (isIP(ip) ? ipKeyGenerator(ip) : "unknown");
    const lockKey = "lock:" + key;
    const lock = await attempts.get(lockKey);
    if (lock?.resetTime?.getTime() > Date.now()) return false;

    const { totalHits } = await attempts.increment(key);
    // Start a full cooldown on the fifth attempt. Blocked retries leave it unchanged.
    if (totalHits === MAX_ATTEMPTS) await attempts.increment(lockKey);
    if (totalHits > MAX_ATTEMPTS) return false;
    return {
        lastAttempt: totalHits === MAX_ATTEMPTS,
        async reset() {
            await attempts.resetKey(key);
            await attempts.resetKey(lockKey);
        },
    };
}
