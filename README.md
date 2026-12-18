# unfortunatevent.ca (4VR)

Plain static site that replaces the Framer build. No build step, no framework.

## Editing content

Everything the client changes lives in **`config.js`**:

| What | Where in config.js |
| --- | --- |
| Top-left nav buttons (SHOP, ARCHIVE) | `navLeft` |
| YouTube / SoundCloud / Tumblr / Instagram links | `socials` (empty `""` hides an icon) |
| Photos on the spinning sphere | `sphere.images` |
| Homepage background video | `hero.video` |
| Archive sections (title, cover, gallery photos) | `archive.sections` |
| Shop products and their Stripe links | `shop.products` |
| Email list form URL | `emailListAction` |
| Refund policy text | `refundPolicy` |

Put new photos in `assets/images/photos/` and add their path to the list.
Archive sections open at `archive.html#<slug>`.

## Shop and Stripe

Each product's **Buy** button opens a Stripe Payment Link. In the Stripe Dashboard:
Product catalogue → add the product → Payment Links → New → turn on shipping address
collection if needed → copy the `https://buy.stripe.com/...` link into `stripeLink`.
Stock limits, shipping rates and taxes are set on the Payment Link in Stripe.
No API keys are stored in this site.

## Pages

- `index.html` – homepage: video hero + photo sphere (drag to spin, click a photo to open it)
- `archive.html` – grid of sections, each opens a photo gallery
- `shop.html`, `contact.html`, `refund-policy.html`

## Preview locally

```
npx serve .
```
or `python -m http.server`, then open http://localhost:3000 (or :8000).

## Deploy

Works on Vercel (`vercel.json` turns on clean URLs, so `/archive` serves `archive.html`)
or Netlify (pretty URLs are on by default). Point the domain at the host once the
Framer site is ready to retire.
