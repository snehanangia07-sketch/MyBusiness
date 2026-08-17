# Eka designs — website

A five-page responsive website for **Eka designs**, a one-person studio that
makes beaded bracelets by hand.

Built as the final project for the IIMB Digital Learning Foundation web
development course.

- **Live site:** https://snehanangia07-sketch.github.io/MyWebsite/
- **Repository:** https://github.com/snehanangia07-sketch/MyWebsite

---

## What's here

| Page | File | Purpose |
|---|---|---|
| Home | `index.html` | Hero, collection teaser, why handmade, reviews, CTA |
| Collection | `collections.html` | Colourway builder, the five pieces, care |
| Custom orders | `custom-orders.html` | What can be changed, process, bulk work |
| About | `about.html` | The studio, how a bracelet is made, the promise |
| Contact | `contact.html` | Enquiry form, contact details, FAQ |
| Wireframes | `wireframes.html` | Structural sketches (course deliverable) |

```
eka-designs/
├── index.html, about.html, collections.html,
│   custom-orders.html, contact.html, wireframes.html
├── css/style.css        — all styling, hand-written
├── js/main.js           — all behaviour, vanilla JS
├── images/              — prepared from the one source photograph
├── favicon.ico
└── README.md
```

## Stack

Hand-written **HTML5, CSS3 and vanilla JavaScript**. No framework, no build
step, no dependencies — push the files and they are the site.

- CSS Grid for page structure, Flexbox for component internals
- CSS custom properties for the whole theme
- `IntersectionObserver` for scroll reveal and the bead rail
- Container query units to draw the circular bead strands
- Google Fonts: Fraunces (display), Figtree (body), DM Mono (spec data)
- Formspree for enquiry delivery, because GitHub Pages cannot run server code

## Two design decisions worth explaining

**The dark hero.** Only one photograph of the product exists, and it was shot
against a black background. The hero sits on a deep wine ground so the
photograph's surround dissolves into the page instead of sitting in an obvious
rectangle. The wine is baked into the image by `tools/build_images.py` and the
remaining edge is feathered in CSS.

**Bead strands drawn in CSS.** With one photograph, a photo grid was not
possible. Rather than duplicating, stretching or faking images, the collection
tiles are circular bead strands drawn in CSS — beads positioned around a circle
with container query units, sized so more beads means smaller beads, exactly as
on the real bracelets. They represent colourways honestly and never pretend to
be photographs of specific finished pieces. Every tile's real content — name,
description, specification, price, enquiry link — is in the HTML, and the
strands are `aria-hidden`.

## Accessibility

- Semantic landmarks, one `h1` per page, skip link
- All images carry meaningful `alt` text
- Real `<label>` for every form field; errors announced via `aria-live`
- Visible focus ring on every interactive element
- Every colour pair used for text meets WCAG AA (most reach AAA)
- `prefers-reduced-motion` disables all reveal, slide and hover motion
- Works with JavaScript off — the reveal styles are gated behind a `js` class
  the document sets on itself, so nothing is ever hidden without a way back

## Running it locally

No build step. Either open `index.html` directly, or:

```bash
python -m http.server 8000
# then visit http://localhost:8000
```

## Rebuilding the images

All image assets derive from the single source photograph in `photos_to_use/`.
The business already has a logo, so none was designed — the script wordmark is
recovered from its printed card:

```bash
python tools/build_images.py
```

This levels the card, lifts the white script and gold butterfly onto
transparency, seats the photograph on the wine ground, and cuts the favicon.

## Deploying to GitHub Pages

1. Push this folder to a GitHub repository
2. **Settings → Pages → Source:** deploy from branch `main`, folder `/ (root)`
3. Wait a minute, then load `https://<username>.github.io/<repo>/`

## Before this goes live

Search the source for `TODO` — every placeholder is marked. In short:

- Contact details: WhatsApp number, email, Instagram handle, city
- Prices and lead times on the collection and custom-order pages
- The Formspree endpoint in `contact.html` (the form reports that it is not
  connected rather than pretending to send)
- The testimonials on the home page are sample copy and must be replaced with
  real customer quotes
- The About page text is written from the product itself and should be
  replaced with the owner's own words

## Credit

Product photograph and the "Eka designs" wordmark belong to the business.
Website built with the owner's permission as a course project.
