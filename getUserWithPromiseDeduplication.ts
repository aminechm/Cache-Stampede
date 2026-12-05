import { cache, database } from "./cacheAndDatabase.ts";
import { User } from "./types.ts";

const pending = new Map<string, Promise<User>>();

async function getUserWithPromiseDeduplication(id: string): Promise<User> {
  const cached = cache.get(id);

  if (cached !== undefined) {
    console.log("cache hit");
    return cached;
  }

  const existing = pending.get(id);
  if (existing) return existing;

  const promise = database
    .fetchUser(id)
    .then((user) => {
      cache.set(id, user);
      return user;
    })
    .finally(() => pending.delete(id));

  pending.set(id, promise);

  return promise;
}

await Promise.all(
  Array.from({ length: 20 }, () => getUserWithPromiseDeduplication("42")),
);
await Promise.all(
  Array.from({ length: 3 }, () => getUserWithPromiseDeduplication("42")),
);

export { getUserWithPromiseDeduplication };
