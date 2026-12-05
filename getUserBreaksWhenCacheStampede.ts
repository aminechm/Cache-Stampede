import { cache, database } from "./cacheAndDatabase.ts";
import type { User } from "./types.ts";

async function getUserBreaksWhenCacheStampede(id: string): Promise<User> {
  if (cache.has(id)) {
    console.log("cache hit");
    return cache.get(id);
  }

  const user = await database.fetchUser(id);

  cache.set(id, user);

  return user;
}

export { getUserBreaksWhenCacheStampede };
