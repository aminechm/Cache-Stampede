import { cache, database } from "./cacheAndDatabase.ts";
import type { User } from "./types.ts";

const pending = new Map<string, Promise<User>>();

async function getUserWithPromiseDeduplication(id: string): Promise<User> {
  if (cache.has(id)) {
    console.log("cache hit");
    return cache.get(id);
  }

  const existing = pending.get(id);
  if (existing) return existing;

  const promise = (async () => {
    try {
      const user = await database.fetchUser(id);
      cache.set(id, user);
      return user;
    } finally {
      pending.delete(id);
    }
  })();

  pending.set(id, promise);

  return promise;
}

export { getUserWithPromiseDeduplication };
