import { cache, database } from "./cacheAndDatabase.ts";
import type { User } from "./types.ts";

async function getUserNaive(id: string): Promise<User> {
  if (cache.has(id)) {
    console.log("cache hit");
    return cache.get(id);
  }

  const user = await database.fetchUser(id);

  cache.set(id, user);

  return user;
}

await Promise.all(Array.from({ length: 20 }, () => getUserNaive("42")));
await Promise.all(Array.from({ length: 3 }, () => getUserNaive("42")));

export { getUserNaive };
