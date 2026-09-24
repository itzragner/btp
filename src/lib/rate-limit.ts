type RateLimitEntry = {
  timestamps: number[]
}

const cache = new Map<string, RateLimitEntry>()

interface RateLimitOptions {
  limit: number      // Max requests
  windowMs: number   // Rolling window time in ms
}

export function isRateLimited(ip: string, options: RateLimitOptions): boolean {
  const now = Date.now()
  const windowStart = now - options.windowMs

  let entry = cache.get(ip)
  if (!entry) {
    entry = { timestamps: [] }
    cache.set(ip, entry)
  }

  // Filter out timestamps outside of the window
  entry.timestamps = entry.timestamps.filter((t) => t > windowStart)

  if (entry.timestamps.length >= options.limit) {
    return true
  }

  entry.timestamps.push(now)
  return false
}
