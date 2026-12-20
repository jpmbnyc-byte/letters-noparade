# Letters production migration to Netlify

The existing storefront and order-processing worker remain unchanged. The Netlify build packages a portable CPython runtime, the existing ReportLab/PyEphem generator, manuscripts and fonts. The build verifies all 36 manuscript/edition/mode combinations and the signed PDF endpoint. The printer schedule runs daily at 14:17 UTC; as before, automatic paid-order submission is off and orders wait for manual proof approval.

## Configure in Netlify (Functions scope, Production context)

Use the existing Stripe account and Upstash Redis database. **Do not create a blank database:** existing orders, subscription preferences and messages would not migrate.

- `KV_REST_API_URL`, `KV_REST_API_TOKEN` (or matching UPSTASH_REDIS_REST_URL/TOKEN)
- `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` (start with sandbox credentials; production keys only after testing)
- `ADMIN_TOKEN` (existing value to preserve signed links and administration; optionally ADMIN_PASSWORD)
- `LULU_CLIENT_KEY`, `LULU_CLIENT_SECRET`, `LULU_ENV` (sandbox or live, matching Stripe mode), `LULU_CONTACT_EMAIL`
- `SITE_URL` = canonical HTTPS URL (Netlify URL while testing, custom domain at cutover)
- `CRON_SECRET`, optional `PRINT_FILE_SECRET` (falls back to ADMIN_TOKEN; retain existing values if set)
- `PUSH_PUBLIC_KEY`, `PUSH_PRIVATE_KEY` to retain existing admin push notifications
- Optional `RESEND_API_KEY`, `EMAIL_FROM`, `EMAIL_REPLY_TO`, `NOTIFY_WEBHOOK` and existing shipping/tax settings.
- `LETTERS_CHECKOUT_ENABLED=0`, `LETTERS_SWEEP_ENABLED=0` initially. Production auto-print stays off.

Never place secret values in the repository or frontend configuration.

## Verification and cutover

1. Verify the deployed site's `/api/admin/health` using the bearer-protected endpoint, then check existing orders in `/admin`. Never overwrite or purge historical orders.
2. Open an existing order's PDF proof; verify interior, cover, page count and typography. A valid PDF must return HTTP 200; modified/expired links must return 403/410.
3. Test checkout in Stripe sandbox and Lulu sandbox against the target host using a sandbox webhook. Verify an order is recorded once, including duplicate webhook delivery. Keep live payment disabled until the custom domain, live credentials and webhook delivery are verified. Enable checkout only in the intended test or production context.
4. Add the custom domain in Netlify and set only the `letters` CNAME in DNS; leave other No Parade records alone. Confirm HTTPS.
5. Existing live Stripe and Lulu webhook URLs use the canonical domain; verify delivery after DNS cutover, don't duplicate active live webhooks. Verify Lulu proof links and status checks. Restore `LETTERS_SWEEP_ENABLED=1` only when the original order store is connected.
6. To activate production checkout after sandbox validation, set the live keys, live webhook secret, matching live Lulu credentials and `LETTERS_CHECKOUT_ENABLED=1`. Redeploy. No test should use a real card or create a live print job without explicit approval.

Runtime caveat: this uses a bundled portable CPython executable under the Netlify Node runtime. Local and build tests do not prove the deployed function's execution environment; verify PDF generation on the deployed site before accepting payments.
