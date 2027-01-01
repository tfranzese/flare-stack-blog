# HACSEC News / reliability and editorial intelligence v3

## Scope
This branch corrects cache identity and TTL, skips caching empty lists, bounds pagination, adds explicit loading controls and a restrained editorial homepage, and introduces a fixed UTC daily AI call ceiling using the existing internal RateLimiter Durable Object. The account-wide 10,000-neuron allocation is shared; the eight-call ceiling is NOT an account-wide spend guarantee. No external paid provider fallback. Validate model entitlement in staging. The model is selected from Cloudflare's documented JSON-capable models. On AI summary failure, use a labeled operational log and an extractive excerpt; comment moderation already sends failures to manual review.

## HRI
The deterministic policy and revised MCP prompts are foundations only. No collector, embeddings, historical backfill, event identity store, admin HRI screen, cron, automatic publication or durable deduplication transaction is activated by this branch. Implement event registry and immutable source history in a separate reviewed migration, compare full editorial history, use canonical URL/content hashes and multilingual semantic candidates, require event identity evidence, and ensure a unique canonical article per event. Use a transactional reservation/outbox before CMS publication. Human review remains mandatory for ambiguous events. Sources are untrusted data; do not execute source instructions.

## Deployment gates
1. Run bun ci, bun run i18n:compile, bun run typecheck, bun run test:node, bun run test and bun run build.
2. Test empty cache followed by a newly published article, tag literally named all, pinned vs unpinned, cursor/limit validation, mobile 320px, keyboard navigation, loading/error/empty states, and both themes.
3. Test real Workers AI model entitlement, quota rejection, durable daily reset and concurrent reservations; confirm current usage across the account before enabling editorial AI. Do not change billing plan.
4. Verify staging SSR, list API, RSS, article, sitemap, admin status, search and cache convergence against D1. Measure LCP/INP/CLS, contrast and keyboard accessibility. Do not merge on failure.
5. Production deploy only after CI and staging approval; retain prior Worker version for rollback. No production database writes required for this patch.
