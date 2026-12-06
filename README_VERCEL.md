# Letters to God store on Vercel

Static site in `public/`, and one Vercel Function (`api/[...path].js`) that does checkout, the Stripe webhook, sign-ups, contact and the order list. Orders live in Upstash Redis. The same handler ran as a Cloudflare Worker before, and is tested here (`node test.mjs`).

## Deploy (works from a phone browser)

1. **Put this folder in a GitHub repo** (Vercel deploys from Git). 
2. **Vercel > Add New > Project > import the repo.** Leave the framework as Other. Deploy.
3. **Vercel > Storage > Create Database > Upstash Redis** (free plan is fine). Connect it to the project. It adds `KV_REST_API_URL` and `KV_REST_API_TOKEN` for you.
4. **Project > Settings > Environment Variables**, add:
   - `STRIPE_SECRET_KEY` (start with `sk_test_...`)
   - `ADMIN_TOKEN` (any long random string; it opens `/api/admin/orders`)
   - `SITE_URL` = `https://letters.noparade.store`
   - `SHIPPING_BASE_CENTS` = `500` and `SHIPPING_EXTRA_CENTS` = `200` (placeholders: replace with Lulu's real quote)
   - `STRIPE_AUTOMATIC_TAX` = `0` (set `1` once Stripe Tax is on)
   - optional `NOTIFY_WEBHOOK` (a Slack or Discord webhook URL)
5. **Project > Settings > Domains > add `letters.noparade.store`.** Vercel shows a DNS record. In Namecheap, Domain List > noparade.store > Advanced DNS, add a **CNAME**: Host `letters`, Value = what Vercel shows (usually `cname.vercel-dns.com`), TTL Automatic. Leave the `www` and `@` records alone.
6. **Stripe > Developers > Webhooks > add endpoint** `https://letters.noparade.store/api/stripe-webhook`, events `checkout.session.completed` and `checkout.session.expired`. Copy its signing secret into Vercel as `STRIPE_WEBHOOK_SECRET`.
7. **Redeploy** (Deployments > the latest one > Redeploy) so the new variables apply.
8. Buy a test book with card 4242 4242 4242 4242. It should appear at `/api/admin/orders` with header `Authorization: Bearer <ADMIN_TOKEN>`.

## Orders page

Open `https://letters.noparade.store/admin` on your phone or computer and sign in.

- **Password:** add `ADMIN_PASSWORD` in Vercel → Settings → Environment Variables (something you can type), then redeploy.
  Without it, the password is your `ADMIN_TOKEN`. `ADMIN_TOKEN` must be set either way; it signs the login cookie.
- **Tabs:** To do (needs attention, paid, files ready, problems) · At the printer · Shipped · Done · All · Messages.
- **Each order** shows the books (edition, name, start date, time zone, style), the shipping address, what was paid,
  and its history. Update the status, the printer's order number (e.g. RPI), and the carrier and tracking number. USPS/UPS/FedEx/DHL
  links are built for you. Every change is added to the history.
- Stages: Paid → Files ready → Sent to printer → Printing → Shipped → Delivered (plus Needs attention, Problem, Refunded).
- The JSON routes used by `fulfil.py` are unchanged and still take `Authorization: Bearer <ADMIN_TOKEN>`.

## Fulfilment: automatic, through Lulu

When Stripe confirms a payment, the order goes straight to Lulu as a print job. Lulu downloads each book's interior and
cover from `/api/print-file` (built on the spot from the order's volume, length, style, name, start date and time zone by
`print/build.py`; the links are signed, so nobody else can use them). Lulu prints, ships, and tells the site at each step.
When it ships, the customer gets an email with the tracking link. You watch it all at `/admin`.

### Turn it on (sandbox first: nothing prints, nothing is charged)

1. **developers.lulu.com** → sign up → **API Keys** → use the **Sandbox** tab (api.sandbox.lulu.com). Copy the client key and secret.
   In the sandbox account, add a payment method using one of the test cards Lulu lists in its sandbox help (sandbox jobs are never charged or printed).
2. **Vercel → Settings → Environment Variables**, add:
   - `LULU_CLIENT_KEY` and `LULU_CLIENT_SECRET` (from step 1)
   - `LULU_ENV` = `sandbox`
   - `LULU_CONTACT_EMAIL` = your email (Lulu writes here if a job has a problem)
   - `PRINT_FILE_SECRET` = any long random string (signs the file links; falls back to `ADMIN_TOKEN`)
   - `CRON_SECRET` = any long random string (Vercel sends it with the daily check)
   - optional `LULU_SHIPPING_LEVEL`: `MAIL` (default, cheapest), `PRIORITY_MAIL`, `GROUND`, `EXPEDITED` or `EXPRESS`
3. **Tracking emails** (optional but promised in the FAQ): make a free account at **resend.com**, verify `noparade.store`
   (it gives you DNS records for Namecheap), create an API key, then add `RESEND_API_KEY` and
   `EMAIL_FROM` = `Letters to God <orders@noparade.store>` (and optionally `EMAIL_REPLY_TO` = your inbox).
   Without these, the order page notes that the email wasn't sent, and you can email the customer yourself.
4. **Redeploy**. Open `/admin`: the **Printer: Lulu** panel should say SANDBOX. Press **Connect** next to "Status updates".
5. **Test:** buy a book on the live site with a Stripe test card. Within seconds the order should show "Sent to printer" with a
   Lulu job number, and appear under Print Jobs at sandbox.lulu.com. The sandbox never ships, so use **Check status at Lulu**
   on the order to see it move.
6. **Go live:** on developers.lulu.com switch to the **Production** keys, add your real card to the Lulu account, put the
   production key/secret in Vercel, set `LULU_ENV` = `live`, redeploy, and press **Connect** again (live has its own webhook).
   Place one real order for yourself first, to see the book and the real Lulu bill.

### What can stop an order (it shows on the order page, in plain words)
- **Needs attention:** the edition can't be printed yet. Volumes II and III only have week 1 of their prompts written
  (`print/prompts_future.py`, `print/prompts_body.py`), so those books and the trilogy are held. When you add prompts, update
  the counts in `lib/print-ready.js` (the tests check they match). Also: missing phone or address, or a cart that expired before payment.
- **Problem:** Lulu refused the job or rejected the files. The reason is on the order; press **Send to Lulu again** once fixed.
- Once a day (14:17 UTC) a check sends anything still waiting and pulls the latest status of jobs at the printer, in case
  a status update was missed. `LULU_AUTO=0` turns off automatic sending; the buttons still work.
- Lulu can't download files from a password-protected preview deployment. Test on the real domain.

### By hand (still works)
`python print/build.py --volume god --months 12 --mode deep --name "…" --start YYYY-MM-DD --tz America/New_York --out out/`
makes the two PDFs for uploading on lulu.com yourself. See `print/README.md`.

Tests: `node test.mjs && node test-lulu.mjs` (the second also runs the Python side if `pip install -r requirements.txt` was done).

## Changing the site

The pages, styles and animations live in `site/app.js` and `site/app.css`. Edit those, then run
`python site/build.py` (needs `pip install playwright && python -m playwright install chromium` once). It copies them into
`public/assets/` with fresh file names (so browsers pick up the change), and saves each page's rendered HTML into
`public/…/index.html` so search engines and link previews see the current page. `--shots` also saves phone and desktop
screenshots to `site/shots/` and fails if any page scrolls sideways. Fonts are served from `public/assets/fonts/`.
After launch, `public/config.js` is where you set `legalDraft: false` once you have reviewed the legal pages, and the real `leadTime`.

## Notes

- The function needs Node 20+ (set in `package.json`).
- If checkout says "Redis is not connected", step 3 is not done or needs a redeploy.
- Stripe Checkout cannot run inside a frame, so link to the store; do not iframe it.
