# Cass Medical website

A static replacement for cass.co.nz, built to the Cass brand guidelines (v1.0, July 2026) and structured like the CHS website. Plain HTML, CSS and JavaScript: no framework, no build step needed on the server.

## How it works

Pages are generated from source by Node scripts. Edit the source, rebuild, and commit the output.

| Path | What it is |
| --- | --- |
| `tools/catalog.mjs` | Areas, categories and the product list (from the CASS sheet) |
| `tools/data/*.mjs` | Product copy: tagline, summary, features, at-a-glance, uses |
| `tools/build.mjs` | Generates every page, `search-index.json`, `sitemap.xml`, `robots.txt` |
| `tools/check.mjs` | Link and markup check |
| `tools/serve.mjs` | Local preview server |
| `css/styles.css`, `js/site.js` | Styles and behaviour (menu, scroll reveal, search, enquiry form) |
| `assets/logo/` | Logo files and icons |

```powershell
node tools/build.mjs      # regenerate the site
node tools/check.mjs      # check every internal link
node tools/serve.mjs 4190 # preview at http://localhost:4190
```

Never edit the generated `index.html` files by hand; the next build overwrites them.

## Brand rules applied

- Colours: Cass Green `#00AA4E`, Deep Green `#00602B`, Signal Teal `#00A0A8` (support only), Ink `#1D1D1B`, plus the green tints and greys from the guidelines.
- Type: Open Sans for headings and body text, served from this site (assets/fonts). Note: the Cass brand guidelines specify Comfortaa and Source Sans 3; Open Sans is used at the owner's request (it is what cass.co.nz uses today).
- Small text and buttons use Deep Green because Cass Green on white is only about 3:1 contrast.
- The logo is used only from the master artwork, unaltered. The animated ECG is the separate pulse device and is never applied to the logo.
- Animation respects `prefers-reduced-motion`; every animation is switched off for those visitors. To remove an animation, delete its rule in `css/styles.css` (search for `@keyframes`).

## Adding photos

Drop images in and rebuild. No code changes needed.

- Product photo: `assets/img/products/<product-slug>.jpg` (slugs are in `tools/catalog.mjs`)

Without a photo, products show a typographic card with the pulse device.

## Conventions

- No prices, no online shop, no downloadable brochures. Visitors contact Cass Medical for details (the "Request details" button prefills the contact form).
- The enquiry form opens the visitor's email app addressed to the sales mailbox until a form endpoint is set (`FORM_ENDPOINT` in `tools/build.mjs`). Do not reuse the CHS endpoint.
- NZ English spelling, metric units.

See `FACTS-TO-CONFIRM.md` for the claims and details that need sign-off before launch.

## Preview and launch builds

`node tools/build.mjs` makes the **preview** build: every page is `noindex, nofollow`, `robots.txt` disallows crawling, and there is no sitemap or canonical link. It is meant for the GitHub Pages review copy and works under the `/Cass-Website/` sub-path.

For launch on www.cass.co.nz, run `CASS_LIVE=1 node tools/build.mjs` (PowerShell: `$env:CASS_LIVE=1; node tools/build.mjs`). That adds canonical links, the sitemap and a crawlable `robots.txt`. Set `SITE_BASE=/` if the site is served from the root of its host.
