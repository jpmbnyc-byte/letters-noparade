# Production readiness

Before enabling orders, run `node test.mjs`, `node scripts/check-store.mjs` and `python scripts/check-manuscripts.py` with the print dependencies installed. Review missing manuscripts; do not raise readiness counters without approved complete content.

The bearer-protected GET /api/admin/health endpoint reports configuration flags and probes Redis. It does not expose credentials or establish that Stripe, Lulu or email requests succeed. Verify these services in production separately.

Confirm final policies, tax settings, shipping costs, physical proof and support coverage. Place an authorized proof order and verify receipt, generated files, shipment and tracking. Test duplicate webhook delivery and ambiguous Lulu submission failures before retrying a print job. Never retry blindly if a job may already have been created.

The thank-you page is a checkout return, not authoritative proof of payment. Stripe receipt and the private order dashboard remain the sources of truth.

Static asset checks do not exercise JavaScript-generated links or browser interactions. Test mobile and desktop manually before publishing. The changed application asset needs cache invalidation/versioning before deployment because assets use immutable caching.
