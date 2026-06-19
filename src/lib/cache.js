const cache = new Map();
const activeRequests = new Map();
const DEFAULT_TTL = 5 * 60 * 1000; // 5 minutes

export const localCache = {
  get(key) {
    const item = cache.get(key);
    if (!item) return null;
    if (Date.now() > item.expiry) {
      cache.delete(key);
      return null;
    }
    return item.value;
  },
  set(key, value, ttl = DEFAULT_TTL) {
    cache.set(key, {
      value,
      expiry: Date.now() + ttl
    });
  },
  delete(key) {
    cache.delete(key);
  },
  clear() {
    cache.clear();
  }
};

export async function fetchWithCache(key, fetcher, ttl = DEFAULT_TTL) {
  // 1. Check resolved cache
  const cachedData = localCache.get(key);
  if (cachedData !== null) {
    return cachedData;
  }

  // 2. Check if a duplicate request is currently in flight
  if (activeRequests.has(key)) {
    return activeRequests.get(key);
  }

  // 3. Perform fetch and cache promise
  const promise = (async () => {
    const label = `⚡ fetch-cache:${key}`;
    try {
      console.time(label);
      const data = await fetcher();
      console.timeEnd(label);
      localCache.set(key, data, ttl);
      return data;
    } catch (err) {
      console.error(`Error fetching key ${key}:`, err);
      throw err;
    } finally {
      activeRequests.delete(key);
    }
  })();

  activeRequests.set(key, promise);
  return promise;
}
