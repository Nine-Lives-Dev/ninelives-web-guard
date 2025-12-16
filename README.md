# @ninelives/web-guard

A tiny, framework-native edge guard for SvelteKit projects.

`@ninelives/web-guard` blocks common bot and scanner junk paths like `.env`, `.php`, `wp-admin`, and similar noise before they ever hit your app.
No WAF. No heavy rules. Just clean, predictable behavior.

Built and used by **Nine Lives Development**.

---

## Why this exists

Modern sites constantly receive automated requests for:

- `.env`
- `.git`
- `.php`
- `/wp-admin`
- `/wp-login.php`
- `xmlrpc.php`

If you're running SvelteKit on Vercel (or similar), these requests are harmless but noisy.
They clutter logs, trigger SEO tool warnings, and waste cycles.

This package short-circuits those requests early and returns a dead end.

---

## Features

- SvelteKit-native
- Runs at the edge
- Zero configuration
- Returns safe 404 responses
- No impact on real users or SEO
- No dependency on robots.txt or WAFs

---

## Installation

Using GitHub directly:

```bash
pnpm add github:nine-lives-dev/ninelives-web-guard
```

Or npm:

```bash
npm install github:nine-lives-dev/ninelives-web-guard
```


Built by [Nine Lives Development](https://github.com/nine-lives-dev)


Usage (SvelteKit)

In src/hooks.server.js:
```
import { blockJunkPaths } from '@ninelives/web-guard/sveltekit';

export async function handle({ event, resolve }) {
  const blocked = blockJunkPaths(event);
  if (blocked) return blocked;

  return resolve(event);
}
```

Overrides

```
import { blockJunkPaths } from '@ninelives/web-guard/sveltekit';

export async function handle({ event, resolve }) {
  const blocked = blockJunkPaths(event);
  if (blocked) return blocked;

  return resolve(event);
}
```
