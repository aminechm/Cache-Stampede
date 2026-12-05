# Cache Stampede

A small TypeScript exercise demonstrating the cache stampede problem and how to prevent it using promise deduplication.

- **Naive implementation:** 20 concurrent requests trigger 20 database calls.
- **Optimized implementation:** 20 concurrent requests share a single database call.

## Run tests

```bash
npm install
npm run test tests/cache.test.ts
```

Uses Node.js 22.18+ and its built-in test runner, with no external runtime dependencies.
