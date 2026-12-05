import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";

import { cache, database } from "#src/cacheAndDatabase.ts";
import { getUserBreaksWhenCacheStampede } from "#src/getUserBreaksWhenCacheStampede.ts";
import { getUserWithPromiseDeduplication } from "#src/getUserWithPromiseDeduplication.ts";

beforeEach(() => cache.clear());

test("naive implementation causes a cache stampede", async (t) => {
  const fetch = t.mock.method(database, "fetchUser");

  await Promise.all(
    Array.from({ length: 20 }, () => getUserBreaksWhenCacheStampede("42")),
  );

  assert.equal(fetch.mock.callCount(), 20);
});

test("deduplicates concurrent requests", async (t) => {
  const fetch = t.mock.method(database, "fetchUser");

  await Promise.all(
    Array.from({ length: 20 }, () => getUserWithPromiseDeduplication("42")),
  );

  assert.equal(fetch.mock.callCount(), 1);
});

test("subsequent requests use the cache", async (t) => {
  const fetch = t.mock.method(database, "fetchUser");

  await getUserWithPromiseDeduplication("42");
  await getUserWithPromiseDeduplication("42");

  assert.equal(fetch.mock.callCount(), 1);
});

test("different IDs are not deduplicated together", async (t) => {
  const fetch = t.mock.method(database, "fetchUser");

  await Promise.all([
    getUserWithPromiseDeduplication("42"),
    getUserWithPromiseDeduplication("43"),
  ]);

  assert.equal(fetch.mock.callCount(), 2);
});
