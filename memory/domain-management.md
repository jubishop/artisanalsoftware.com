---
name: domain-management
description: Domain ownership history, the authority for current DNS settings, and why Cloudflare's Web Analytics script injection is off.
type: reference
---

# Domain management

`artisanalsoftware.com` transferred from Squarespace to Cloudflare in March
2026. Cloudflare is the recorded registrar and DNS provider; any mention of
Squarespace as current is stale.

Check the Cloudflare account and Railway domain settings before changing DNS.
Use [the deployment runbook](../docs/deployment.md) for service context and the
source of current DNS targets. On 2026-12-24, public WHOIS named Cloudflare as
registrar and public DNS listed Cloudflare nameservers; neither account was
checked.

## Web Analytics injection

Keep Cloudflare's Web Analytics off for this zone. While it is on, Cloudflare
adds its `static.cloudflareinsights.com` script to every page. The site allows
no client-side JavaScript, so its Content Security Policy blocks that script,
which then collects nothing and logs a console error that could hide a real
one.

It was turned off on 2026-12-28 with Cloudflare's API, as
`PATCH /zones/{zone_id}/settings/rum` with `{"value": "off"}`
([#46](https://github.com/jubishop/artisanalsoftware.com/issues/46)). Pages
kept the script for about a minute after that. If it returns, read the same
setting with `GET`, and check the pages in a real browser: Cloudflare leaves
the script out of its response to a plain `curl`.
