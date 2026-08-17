# Eka designs — Website Design Spec

**Date:** 2026-08-16
**Project:** IIMB Digital Learning Foundation — Web Development Final Project
**Deadline:** 17 Aug 2026, 10:30 PM

---

## 1. The Business

**Eka designs** is a home-run handmade jewellery micro-business making beaded
bracelets. The existing branding — recovered from the product card the owner
already uses — is:

- Wordmark: "Eka designs" in a white script face
- Tagline: "hand made with love"
- Motif: a small monarch butterfly above the wordmark
- Brand band: a strong crimson/magenta

The business already has a logo. Per the assignment brief ("Avoid creating a
logo if the business doesn't have one"), **no new logo is designed**. The
existing wordmark is cropped from the product card photograph and used as the
site's header mark.

Products are strung bead bracelets — currently seen in a rose/blush/fuchsia
palette, sold as stacking sets of three. The business also takes custom and
personalised orders, which is the primary revenue path for handmade jewellery
at this scale.

## 2. Website Goals

Ranked, because they drive layout priority:

1. **Generate enquiries.** The business sells through direct conversation, not
   checkout. Every page ends in a route to the enquiry form or WhatsApp.
2. **Showcase the craft.** Establish that these are hand-strung, one-at-a-time
   pieces — not resold factory stock.
3. **Explain custom orders.** Convert "these are pretty" into "can you make me
   one in my colours?"
4. **Be findable and credible.** A real address on the web that a customer can
   be sent to from Instagram or WhatsApp.

Explicitly **out of scope**: e-commerce checkout, payment processing, user
accounts, inventory. A static showcase-and-enquire site is the correct shape
for the business's actual size.

## 3. Target Audience

- **Primary:** women aged 16–35 buying for themselves — college students and
  young professionals who wear stacked bracelets.
- **Secondary:** gift buyers — friends, partners, family shopping for
  birthdays, Raksha Bandhan, Valentine's.
- **Tertiary:** bulk/occasion buyers — return gifts, bridesmaid sets, small
  event favours. This group has the highest order value and is why the Custom
  Orders page exists.

Device reality: this audience arrives from Instagram and WhatsApp on a phone.
**Mobile is the primary design target**, desktop is the adaptation.

## 4. The Photography Constraint

Only **one** usable product photograph exists. This is the single most
important constraint on the design, and it is designed *around* rather than
papered over:

- The one photo is used **once**, large, as the home page hero. Used once at
  full size it reads as intentional art direction; repeated across a grid it
  would read as a broken gallery.
- The Collections grid uses **CSS-rendered bead swatches** — actual styled
  circles in the real product colours — instead of duplicated or stretched
  photos. These are honest: they represent colourways, and never pretend to be
  photographs of specific finished pieces.
- No stock photography is used. Borrowed images of someone else's jewellery on
  a page selling this business's jewellery would be a misrepresentation.

When more photographs become available, the swatch tiles are designed to be
replaced by `<img>` tiles at the same aspect ratio with no layout change.

## 5. Features Required

| Feature | Where | Why |
|---|---|---|
| Responsive nav with mobile hamburger | All pages | Mobile-first audience |
| Hero with the real product photo | Home | Establishes the craft immediately |
| Collections grid with bead swatches | Collections, teaser on Home | Product showcase without fake photos |
| Live colour picker | Collections | Interactive JS demo; genuinely useful for custom orders |
| Enquiry deep-link | Collections → Contact | Pre-fills which piece the visitor wants |
| Contact form + validation | Contact | Primary conversion goal |
| WhatsApp button | Contact, footer | How this customer base actually talks |
| Testimonial slider | Home | Social proof, JS demo |
| Scroll reveal | All pages | Polish, JS demo |
| Custom order explainer | Custom Orders | Highest-value order type |
| Wireframe page | `wireframes.html` | Assignment deliverable §4 |

## 6. Design Direction

**Palette** — derived from the product card and the beads themselves, not
invented:

| Token | Value | Role |
|---|---|---|
| `--crimson` | `#C8134B` | Primary brand, from the card band |
| `--fuchsia` | `#E8408A` | Accent, from the bright bead strand |
| `--rose` | `#F5A9C0` | Mid pink, from the round beads |
| `--blush` | `#FBE0E7` | Section surfaces |
| `--cream` | `#FFFBF8` | Page background |
| `--ink` | `#2A1A20` | Body text — warm near-black, not pure black |
| `--gold` | `#E0A93B` | Sparingly; from the butterfly |

Contrast: body text and all interactive labels must clear WCAG AA (4.5:1).
`--crimson` on `--cream` passes; `--rose` is never used for text.

**Typography** — three faces from Google Fonts:

- **Fraunces** (display) — a soft serif with variable `SOFT` and `WONK` axes
  turned up. Revised from the Cormorant Garamond first proposed here: cream
  plus a high-contrast Garamond is the most templated look currently going,
  and more importantly it would fight the real brand, whose wordmark is soft,
  round and casual rather than formal. A typeface with deliberate irregularity
  suits a product with deliberate irregularity.
- **Figtree** (body) — a warm geometric sans; readable without going
  corporate-neutral.
- **DM Mono** (utility) — for maker's specification data only: bead sizes,
  wrist measurements, lead times. Makes those read as measurements rather than
  marketing.
- The script "Eka designs" wordmark is the recovered image, never re-set in a
  substitute font.

**Layout** — generous whitespace, a single accent colour doing the work,
asymmetric hero (image right, text left, stacking on mobile). Cards use soft
shadows and small radii rather than heavy borders. No carousel on the hero.

**The hero goes dark.** Revised from the all-pale scheme first proposed: the
one product photograph was shot against black, so a deep wine hero lets its
surround dissolve into the page instead of sitting in an obvious rectangle.
The wine is baked into the image file; the residual edge is feathered in CSS.

**Signature element — the bead rail.** A thread down the left edge with one
bead per section, filling as you scroll, naming the section on hover, and
jumping there on click. Chosen because it comes out of the product's own form
rather than being applied decoration. Dropped entirely on mobile.

**Breakpoints:** 640px, 900px, 1200px. Fluid type via `clamp()` so the site
never needs a breakpoint just to resize text.

## 7. Site Structure

```
Home (index.html)
├── Hero — product photo + wordmark + tagline + CTA
├── Collections teaser — 3 swatch cards
├── Why handmade — 3 value points
├── Testimonials — slider
└── CTA band → Contact

About (about.html)
├── The story
├── How a bracelet is made — 4 steps
└── The promise

Collections (collections.html)
├── Intro
├── Colour picker (live swatch recolour)
├── Product grid — 6 colourways w/ price bands + Enquire buttons
└── Care instructions

Custom Orders (custom-orders.html)
├── What can be customised
├── How it works — 4 steps
├── Occasions / bulk orders
└── Lead times + CTA

Contact (contact.html)
├── Enquiry form (Formspree + client validation)
├── WhatsApp / Instagram / email
└── FAQ

Wireframes (wireframes.html) — deliverable, not linked in main nav
```

## 8. Tools & Stack

**Hand-written HTML5 + CSS3 + vanilla JavaScript.** No framework, no build
step, no dependencies.

Rationale: this is a web-development course submission, so the code should
demonstrate what was learned rather than what Bootstrap ships. A five-page
brochure site does not need a framework — CSS Grid and Flexbox cover every
layout here natively. It also means the repository deploys to GitHub Pages by
pushing files, with nothing to compile and nothing to break later.

- **Layout:** CSS Grid (page/section structure) + Flexbox (component internals)
- **Theming:** CSS custom properties on `:root`
- **Interactivity:** vanilla JS, no libraries — nav toggle, IntersectionObserver
  scroll reveal, slider, colour picker, form validation
- **Form backend:** Formspree free tier (GitHub Pages is static and cannot run
  server code)
- **Fonts:** Google Fonts
- **Images:** Pillow (Python) for cropping the wordmark and generating the
  optimised hero + favicon
- **Hosting:** GitHub Pages
- **Version control:** Git / GitHub

## 9. Accessibility & Quality Bar

- Semantic landmarks (`header`/`nav`/`main`/`section`/`footer`), one `h1` per page
- Every image has meaningful `alt` text
- Form inputs have real `<label>`s; errors announced via `aria-live`
- Visible focus ring on every interactive element, never `outline: none` alone
- Keyboard-operable nav, slider, and colour picker
- `prefers-reduced-motion` honoured — all reveal/slide animation disabled
- Works with JavaScript disabled: nav links function, form still submits

## 10. Deliverables

1. Five-page responsive website
2. `wireframes.html` — digital wireframes (assignment §4)
3. `README.md` — repo documentation
4. Summary PDF — write-up **and** the GitHub link in one file, named
   `<RollNo>_WD_FinalProject.pdf`
5. Live GitHub Pages URL

## 11. Open Items (placeholders in code, must be filled before submission)

- Roll number → PDF filename
- GitHub username → repo + Pages URL
- Owner's name and the business's city
- WhatsApp number, email, Instagram handle
- Real prices
- Formspree endpoint ID

Each is marked in-source with a `TODO:` comment so they can be found with a
single search.
