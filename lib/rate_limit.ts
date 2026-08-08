type TRateLimitEntry = {
    count: number
    resetAt: number
}

const hits = new Map<string, TRateLimitEntry>()

const WINDOW_MS = 60_000
const MAX_HITS = 8

export function isRateLimited(key: string): boolean {
    const now = Date.now()
    const existing = hits.get(key)

    if (!existing || existing.resetAt <= now) {
        hits.set(key, { count: 1, resetAt: now + WINDOW_MS })
        return false
    }

    existing.count += 1
    hits.set(key, existing)

    return existing.count > MAX_HITS
}
