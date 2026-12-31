# Cloudflare deployment

The Worker name is `adakansoftware`, serving `adakansoftware.com`.
`worker/entry.mjs` serves static assets and dispatches API requests directly to
the application handlers. The current deployment does not use OpenNext, R2 cache
bindings or a Worker self-reference service. `wrangler.jsonc` is authoritative.

## Workers Builds settings

- Connect this repository to the Worker named `adakansoftware`.
- Build command: leave empty; Wrangler runs `npm run build:cloudflare`.
- Deploy command: `npx wrangler deploy`.
- If the panel requires a build command, `npm run build:cloudflare` is safe but repeats the static build.
- Do not override the Worker name with `--name adakansoftwarewebsite`.
- Keep the custom domain `adakansoftware.com` attached to the intended Worker.

For a local build-and-deploy, use `npm run deploy`; Wrangler runs the configured
static build first and then verifies the live site. The build reads published
content from the live `/api/public-content` endpoint unless `DATABASE_URL` is
explicitly supplied. A failed snapshot aborts publication.
`npm run preview:cloudflare` runs a local Workers preview.

Configure application secrets in Cloudflare, never in `wrangler.jsonc`.
Database-only contact storage requires the database, encryption and rate-limit
credentials. Redis and email credentials are needed only for the optional email
outbox. A successful build does not establish DB write access or email delivery.
If enabling Turnstile, supply `NEXT_PUBLIC_TURNSTILE_SITE_KEY` during the build
as well as the matching `TURNSTILE_SECRET_KEY` at runtime.

The Publish portfolio changes workflow checks the live public API at minutes
08 and 38 UTC. It compares a digest of the published fields with the deployed
`/portfolio-revision.txt`. When they differ, the repository bot commits only
`portfolio-revision.json` to main, triggering the connected Workers Build.
Draft-only edits and unchanged content produce no commit. The schedule can be
delayed. The workflow needs permission to push that file to main.

If the same request remains pending, the workflow reports a failure instead of
creating a build loop. Check the Cloudflare build log and retry the failed
deployment there. A later change to the published data can queue a new build.
Run `node scripts/check-portfolio.mjs` in a clean checkout to compare the
published revisions locally. A difference updates the marker file only.

Never deploy an output built with `--fixtures`; `npm run deploy` rebuilds using
published content. No paid service or quota increase is required by this setup.

## Scheduled contact replay

`worker/entry.mjs` exposes the scheduled handler implemented in
`lib/server/scheduled-contact-replay.mjs`. `wrangler.jsonc` triggers it hourly at
minute zero UTC. Set
`CONTACT_CRON_SECRET` (or `CRON_SECRET`) to a random secret of at least 32
characters when `CONTACT_STATE_BACKEND=redis`. Database-only inbox deployments
skip scheduled replay because they have no Redis email outbox.

The handler calls the existing authenticated replay route internally, without
making a public network request or logging contact diagnostics. Failed requests
fail the cron invocation; a 409 indicates an overlapping replay. Verify cron
execution in Cloudflare observability after deployment. Local build success does
not prove production secrets or cron delivery are configured.

Use `npx wrangler deploy --dry-run --outdir .wrangler/review-build` to build and
verify packaging without publishing. Before a live deployment, record the active
version with `npx wrangler deployments list`. If verification fails after a
deployment, restore the recorded version with `npx wrangler rollback <version-id>`.
Do not weaken CSP or raise paid quotas to work around a failed release.
