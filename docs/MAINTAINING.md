# Maintaining the site and brand assets

This repository is the source of **https://agenttooling.lazyway.io/** and of the
org's brand assets: the logo and each repository's social preview card.

## Layout

| Path | What it is |
| --- | --- |
| `README.md` | The front door: which toolkit to pick, and how installs work |
| `scripts/brand.mjs` | The single source: palette, logo mark, icons, and the tool list (names, taglines, accents, install anchors) |
| `scripts/build-site.mjs` | Writes `site/index.html` and `site/favicon.svg` |
| `scripts/render-images.mjs` | Renders `brand/` (logo PNGs, social cards) and `site/assets/og.png` with headless Chrome |
| `scripts/check.mjs` | Checks that `site/` is up to date, that the README covers every toolkit, and that links resolve |
| `DOX.md` | The rules for coding agents working here; `AGENTS.md`, `CLAUDE.md`, and `.gemini/` only point to it |
| `site/` | Generated site, committed; the Pages workflow publishes it as is |
| `brand/` | Generated logo and social preview cards, uploaded to GitHub by hand |

## Update

1. Edit `scripts/brand.mjs`. To add a toolkit, give it an entry in `tools` and an
   icon in `glyphs`; `install` is the anchor of its README's install heading. Then
   add it to the table in `README.md`.
2. Run `node scripts/build-site.mjs`, and `node scripts/render-images.mjs` if a
   name, tagline, color, or icon changed (macOS with Google Chrome; set `CHROME`
   to use another Chromium binary).
3. Run `node scripts/check.mjs`.
4. Commit `site/` and `brand/` together with the source change. A push to `main`
   that touches `site/` publishes it.

GitHub has no API for organization avatars or repository social previews, so
upload `brand/agenttooling-logo-1024.png` in the organization's profile
settings and each `brand/social-<repo>.png` under that repository's
**Settings → Social preview**.

The organization profile page has its own copy of the toolkit list, in
[AgentTooling/.github](https://github.com/AgentTooling/.github).

## Domain

`agenttooling.lazyway.io` is a DNS-only CNAME to `agenttooling.github.io`, and is
set as the custom domain in this repository's Pages settings. Keep it unproxied so
GitHub can renew the HTTPS certificate.
