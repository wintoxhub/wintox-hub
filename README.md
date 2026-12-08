# WINTOX HUB

A public, responsive movie and series catalogue starter for Cloudflare Workers Static Assets.

## Deploy
- Keep `wrangler.toml` at the repository root.
- Keep the website files inside `public/`.
- Cloudflare Workers Git integration:
  - Build command: leave empty
  - Deploy command: `npx wrangler deploy`
  - Root directory: `/` (repository root)
- Do not add API tokens or secrets for this static starter.

## Important
This starter contains sample/demo catalogue entries and placeholder artwork. Replace them with media you own, have licensed, or that is public domain. Add only authorized watch/download URLs.

The Admin Studio in this starter is a visual demo, not secure authentication or persistent content management. Before using it in production, connect a backend such as Supabase, implement server-side admin authentication and authorization, and store content records securely. Do not put service-role keys or private secrets in browser code.
