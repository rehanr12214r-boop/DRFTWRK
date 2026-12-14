# DRFTWRK — multi-page streetwear storefront prototype

A standalone static storefront demo built from a layout study of `awkwardxstore.com`.
**Original brand ("DRFTWRK®"), original product names, real Unsplash photography.**
No build step: plain HTML + Tailwind (CDN) + vanilla JS.

## Run it

```bash
npx serve -l 8123 .      # or: python -m http.server 8123
```

Then open `http://localhost:8123` (a local server is recommended so `localStorage`
works reliably — some browsers restrict it on `file://`).

> **Note:** `serve.json` disables `serve`'s clean-URL redirects and rewrites `/` to
> `index.html`. Without it, `serve` 301-rewrites `product.html?id=…` to `/product`
> and **drops the query string**, breaking `?id=` / `?cat=` / `?q=` links. If you use
> a different server, make sure it serves `.html` URLs as-is.

Needs internet for: Tailwind Play CDN, Google Fonts (Poppins + Inter), Unsplash images.

## Pages

| File | Contents |
| --- | --- |
| `index.html` | Announcement bar, sticky header, photo hero, category strip, editorial banner, tabbed product grid, dual marquee, rotating brand quote, footer |
| `shop.html` | Full catalog: category + fit tabs, live search, sorting, quick size pills, quick view, add to cart. Reads `?cat=` and `?q=` from the URL |
| `product.html` | Dynamic detail page (`?id=p01` …): gallery + thumbnails, GSM/fit specs, color swatches, size picker, fit notes, qty, add to cart / buy now, related items |
| `cart.html` | Full cart page: line items with size/color tags, qty ±, remove, order notes (persisted), free-shipping progress, subtotal/shipping/total, static demo checkout confirmation |
| `about.html` | Brand story, GSM & fabric guide, fit philosophy, values |
| `contact.html` | Validated contact form (name/email/subject/message) with error + success states, FAQ |
| `shipping-returns.html` | Shipping rates, times, 14-day return policy |
| `size-guide.html` | Measurement tables (tees / hoodies / bottoms) with a cm ⇄ inches toggle, fit definitions |

Every footer and drawer link resolves to one of the pages above.

## Architecture

```
test-clone/
├── index.html … size-guide.html   # 8 pages, each mounts the shared chrome
├── style.css                      # design tokens + component classes
├── favicon.svg                    # inline SVG favicon (no 404s)
├── serve.json                     # serve config: no clean-URL redirects
└── js/
    ├── catalog.js  # STORE: categories, 16 products (photo URLs), lookbook images
    ├── cart.js     # Cart store — localStorage-backed, cross-page + cross-tab sync
    ├── ui.js       # shared chrome: header, left sidebar drawer, search drawer,
    │               # cart drawer, login modal, quick view, toast, footer, dock
    └── main.js     # page controllers, selected by <body data-page="…">
```

Each page contains only its unique `<main>` content plus two mount points:

```html
<div id="chrome-header"></div>   <!-- announcement + header + all drawers/modals -->
…
<div id="chrome-footer"></div>   <!-- footer + mobile dock -->
```

### Shared state

- **Cart** — `localStorage` key `drftwrk_cart_v1`, item shape `{ key, id, size, color, qty }`
  where `key = id|size|color`. Every mutation dispatches a `cart:change` event, so the
  header badge, cart drawer, cart page and any open view all re-render together.
  A `storage` listener keeps multiple tabs in sync. Order notes live in `drftwrk_notes_v1`.
- **Free shipping** — flat Rs.250 under Rs.5,000, free at/above; progress bar in both
  the drawer and the cart page.

### Image safety

Every `<img>` carries `data-fallback="Label"`. `UI.armImageFallbacks()` attaches an
`error` handler (and covers already-broken cached images) that swaps in a generated
SVG placeholder — broken links never render as empty boxes. All Unsplash photo IDs
were HTTP-verified (200) and visually reviewed before shipping.

## Design tokens

| Token | Value | Use |
| --- | --- | --- |
| ink | `#171717` | text, buttons, footer |
| flame | `#F40E0E` | accent / highlight |
| sale | `#E11D48` | prices, sale badges |
| mist | `#FAFAFA` | surfaces |
| acid | `#FFE500` | marquee, hero accents |
| moss | `#0E6B5A` | success states |

Typography: **Poppins** (display) + **Inter** (body). Pill buttons (radius 999px),
card radius 10px, drawers slide on `transform` with a backdrop overlay.

## Notes

- Demo only: login and checkout are static confirmations, no data leaves the browser.
- All product names, copy and branding are original placeholders.
"# DRFTWRK" 
