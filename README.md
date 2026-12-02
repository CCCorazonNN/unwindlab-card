# UnwindLab — 3D Interactive Greeting Card

A zero-backend, pure-front-end interactive greeting card site for the
Instagram brand **UnwindLab** (`@unwind_lab_owo`).
A buyer opens a wax-sealed 3D envelope, breaks the seal, unfolds a
gold-foil card, and scratches to reveal a secret message — all built to be
screen-recorded in 9:16 and posted as Instagram Reels.

**Live flow:** Gumroad product → buyer gets the `create.html` link →
buyer makes their card → shares the card link → friend opens `index.html`
and unwraps it. No server, no database, no per-order code changes.

## What's new in v3 (2026-12-01)

- **A real two-page spread.** The card is now a proper book: two pages
  wide, the cover leaf rotates 0° → −172° around the left spine
  (`transform-origin: left center`). Closed, cover and inside page align
  exactly — the ivory inside page never peeks out from the cover's right
  edge (verified to 0.00px on desktop and phones, including under motion
  tilt). Open, the spread recentres itself; on wide screens the stage
  widens to 780px so the spread shows full-size.
- **The cover's back is a page, not a void.** The left inside page now
  shows the cover's reverse: warm ivory cotton paper, a gold foil
  snowflake/floral line illustration, a fine double gold frame with four
  corner stars, and a debossed UnwindLab emblem. It is visible during
  the flip and when fully open.
- **Cotton paper, spine and light.** Cover and both inside pages carry a
  subtle inline-SVG paper grain (feTurbulence, ~4.5% opacity); the spine
  has a fold shadow that deepens toward the crease; the card has a 1–2px
  paper-thickness edge and layered soft desk shadows; a soft sheen
  sweeps across the cover as it flips, and the foil lines glint as the
  pointer moves across the card.
- **Brushed-gold scratch foil.** The scratch coating is now a brushed
  champagne-gold metal foil (metallic gradient + fine brush lines + gold
  dust sparkles + pressed edge) instead of a flat yellow block. Scratching
  is smoother and still fully working; the hidden note shows through
  with a faint gold-dust feel.
- **Inside-page dressing.** The right inside page has a fine gold inner
  frame with four corner stars to match the left page, and To/From use
  more breathing room (letter/line spacing).
- **Cleaner bottom layout.** After opening, the hint and the
  `Close the card` button sit in the whitespace below the card, clear of
  its shadow, in all 6 languages — no overlap on 390px or 375px phones.
  On narrow phones the spread is wider than the screen (a page needs a
  minimum width for its message to fit), so the outer page edges are
  trimmed while the spine stays centred; the signature and date centre
  themselves in that case so they are never cut off.
- **Acceptance (headless Chromium).** Closed/open probes 7/7 + 9/9 at
  390px and 1280px; full runs 13/13 at 375×812, 390×844; regression
  27/27 at 390px and 1280px (6-language switch, countdown in 6
  languages, locked-card seal, flip sheen, music box, 3 themes, Japanese
  birthday preset, link + QR, `lang` round-trip, mini-book spread);
  tilt probe: no inside-page exposure at the closed right edge; zero
  console errors (except the environment's font fetch, which fails the
  same way in the test sandbox only).

## v3 fixes, round 2 (2026-12-01, same package)

- **No more cursor flicker, and one tap always opens the book.** Every
  decoration inside a cover face (frame, motif, title, sheen, grain) is
  now `pointer-events: none`, so only the leaf itself is the hit target
  and the cursor stays a hand everywhere on the cover — including the
  outer host, which also shows `pointer` now. The tap detector moved
  from the book to the outer host container: when the tilt rotates the
  leaf a few degrees, the point under the pointer can land on the host
  instead of the leaf, and a press there never reached a listener on
  the book, so taps were silently lost. Taps are still judged on the
  press itself (`pointerdown`/`pointerup`, < 12px and < 400ms), and the
  tilt still pauses while the leaf is mid-flip.
- **Tapping the scratch area never flips the book — even when tilted.**
  The scratch guard used to trust the press target (`closest('.scratch')`),
  but under `preserve-3d` + perspective Chrome's hit-test can return the
  host for a press on the scratch area when the book carries a tilt, so
  the guard missed and the book flipped. The guard now also checks the
  press coordinates against the scratch box's live rect (only while the
  book is open, so closed-cover taps are unaffected). As a second fix,
  scratch strokes no longer tilt the book (`stopPropagation()` on the
  stroke's `pointermove`), so scratching leaves the book flat.
- **Acceptance.** Real-pointer CDP checks 43/43, three consecutive full
  runs: cursor `pointer` on every cover spot (centre, title, emblem,
  tap-hint, edge) on index and preview; 20/20 taps flip on the main
  book and 5/5 on the preview, including right after tilting; scratch
  drags reveal the secret with zero text selection and a tap on the
  scratch area never flips; mid-flip screenshot shows no jump; closed
  cover/inside align at 0.00px; open spread centred; 6 languages, 5
  templates, lang round-trip, envelope, music, countdown, QR, 3 themes
  and the v3 spread all still green; 375/390px have no horizontal
  scroll and no overlap; zero console errors (font loads excluded).
  Note: at 390px the spread is intentionally clipped (the v3
  narrow-screen trade-off) — the wide script signature can extend ~28px
  past the right edge, the same as the message text; it stays centred
  on its page and the date is fully visible.

## v3 fixes (2026-12-01, same package)

- **No more blue text selection while scratching or tilting.** The book,
  the scratch area and the canvas now have `user-select: none` (plus
  `-webkit-user-select: none` and `touch-action: none`), and the scratch
  canvas calls `preventDefault()` on `pointerdown` (with `mousedown` /
  `touchstart` guards). Dragging the foil or the card no longer selects
  the card's text; scratching still reveals the secret normally.
- **The create-page preview book actually opens and closes.** The open
  cover leaf keeps `pointer-events: auto` in the mini-book (it was
  `none`, so an opened preview could never be tapped shut), its cursor
  is `pointer`, and the "tap the cover to peek inside" hint is clickable
  too. Tapping is judged on the press (via the stable preview host, so
  it survives the 220ms live-preview rebuild) with a 10px movement
  allowance — the tilt used to rotate the leaf out from under the
  pointer mid-drag and swallow the click. Rebuilds also keep the book's
  open state now, so live edits show on the inside page instead of
  snapping it shut on every keystroke.
- **Acceptance.** Real-mouse CDP checks 13/13 at 1280px and 390px
  (scratch drag, tilt drag, drag across the message text: zero selection;
  preview open/close by cover, by the open left page, by the hint, by a
  4px drag-click, and by a click right after typing); v3 regression
  still 27/27 at both widths; closed/open probes and the 375px full run
  still green; zero console errors.

## What's new in v2 (2026-12-01)

- **6 languages, EN by default.** A small pill at the top right of both
  pages switches between English, 中文（简体）, 日本語, 한국어, Español and
  Français. Everything switches: the brand tagline, the wax-seal / flip /
  scratch hints, the countdown ("Unlocks in X days, X hours" in each
  language), every button, form label and placeholder, and the official
  demo card itself. CJK text uses elegant font stacks (PingFang SC /
  Songti SC, Hiragino Kaku Gothic ProN / Mincho ProN, Apple SD Gothic
  Neo) — no system default face.
- **Quick Presets.** Five capsules above the Message box — Christmas,
  New Year, For My Love, Best Friend, Birthday — with names localized per
  language. One tap fills the Message and the Hidden Scratch Note in the
  current language (30 hand-written pairs, one per occasion × language);
  the buyer can still edit both afterwards. Presets follow the language
  only, never the theme.
- **The card link carries its language.** `create.html` writes the
  buyer's chosen language into the `#c=…` hash as a `lang` field
  (`"en"` / `"zh"` / `"ja"` / `"ko"` / `"es"` / `"fr"`), so the recipient
  opens the card in that language automatically — and can still switch
  manually. Links made before v2 (no `lang`) open in English.
- **Envelope halo fixed.** The glow behind the envelope is now a seamless
  radial gradient — the faint vertical rectangle edge seen on phones is
  gone, so 9:16 screen recordings stay clean.
- **Acceptance fixes in v2.** Long messages (e.g. the French demo text)
  now shrink to fit the inside page instead of clipping at the top and
  bottom; the brand tagline no longer runs under the top-right controls —
  the mute button now sits below the language pill instead of beside it.

## Files

| File | What it is |
| --- | --- |
| `index.html` | Recipient page — the unwrapping experience. Reads the card from the URL hash (`#c=…`). With no hash it shows the official UnwindLab Christmas demo card. |
| `create.html` | Buyer self-service maker — theme picker, To / Message / Hidden Scratch Note / From, optional Unlock Date, snowfall & music toggles, live preview, link generation, copy, preview, and QR code. |
| `card.css` | Shared styles: 3 themes, envelope, book, foil shimmer, scratch, create-page layout. |
| `card.js` | Shared logic: themes, hash encode/decode (UTF-8-safe Base64, deflate-compressed when available), Web Audio music-box synth, particles, foil tilt, scratch-to-reveal, the 6-language dictionaries + demo cards + 30 Quick Preset texts, and the language switcher. |
| `qrcode.js` | Vendored QR generator (qrcode-generator v1.4.4, MIT) — inlined locally so QR works with zero external requests. |
| `README.md` | This file. |

External requests at runtime: **only Google Fonts** (Cormorant Garamond +
Great Vibes, OFL). If fonts are blocked the site falls back to system
serif fonts and keeps working. Music is synthesized with the Web Audio API
("Silent Night", public domain) — no audio files, no autoplay (it fades in
on the first tap, per iOS Safari policy).

## Quick start (local preview)

```bash
cd UnwindLab_Card
python3 -m http.server 8000
# open http://localhost:8000/          (demo card)
# open http://localhost:8000/create.html   (maker)
```

> Opening the files directly with `file://` also works, but a local server
> matches GitHub Pages behaviour more closely.

## Deploy to GitHub Pages

```bash
cd UnwindLab_Card
git init
git add index.html create.html card.css card.js qrcode.js README.md
git commit -m "UnwindLab 3D greeting card"
git branch -M main
git remote add origin https://github.com/<YOUR-USERNAME>/<YOUR-REPO>.git
git push -u origin main
```

Then in the repo on GitHub: **Settings → Pages → Build and deployment →
Source: Deploy from a branch → Branch: main, /(root) → Save.**
Your site will be live at:

```
https://<YOUR-USERNAME>.github.io/<YOUR-REPO>/
https://<YOUR-USERNAME>.github.io/<YOUR-REPO>/create.html
```

All links inside the site are relative (`./card.css`, `./card.js`,
`index.html`), so it works identically at the domain root and in a
subdirectory.

## Configuration (do this before launch)

### 1. `SHOP_URL` — your store link (required)

The "Create your own card ✨" button on `index.html` (and "Visit the shop"
on `create.html`) points here. Replace the placeholder in **both** files:

```js
// index.html  (near the top, inside <script>)
// create.html (near the top, inside <script>)
var SHOP_URL = 'https://YOUR-GUMROAD-LINK';
```

→ e.g. `var SHOP_URL = 'https://corazonnn.gumroad.com/l/unwindlab-card';`

### 2. `ACCESS_PASSCODE` — optional buyer gate (default: off)

In `create.html`, top of file:

```js
var ACCESS_PASSCODE = '';            // off — anyone with the link can make a card
var ACCESS_PASSCODE = 'unwind2026';  // on — buyers must enter this code first
```

Give the code to buyers after they pay (Gumroad purchase confirmation
email / product description). Keep it empty while testing.

## Selling on Gumroad + Instagram

1. **Gumroad:** create a product (e.g. "UnwindLab 3D Christmas Card —
   $5"), and in the product description / confirmation email put the
   `create.html` URL (and the passcode, if you enabled one).
2. **Instagram bio:** paste your Gumroad product link in the
   `@unwind_lab_owo` bio (`Edit profile → Links`).
3. **Reels:** screen-record the demo card at
   `https://<YOUR-USERNAME>.github.io/<YOUR-REPO>/` in 9:16, or record a
   real card opening. Caption can point to the bio link.

## How a card link works

`create.html` packs the card into the URL hash:

```
https://<YOUR-USERNAME>.github.io/<YOUR-REPO>/index.html#c=z…
```

`#c=` holds the card JSON (theme, To, Message, secret, From, date, unlock
date, effect toggles, `lang`), UTF-8 encoded, deflate-compressed when the browser
supports it, and Base64-URL encoded. `index.html` decodes it on load —
nothing is stored anywhere, so the link works forever and needs no server.

Preview links add `?preview=1` before the hash (`index.html?preview=1#c=…`),
which shows a "skip the countdown" option for locked cards.

## Themes

| Theme | For | Look |
| --- | --- | --- |
| Silent Snow & Gold | Christmas (hero) | Deep pine envelope, warm ivory cotton paper, champagne foil, falling snow |
| Winter Meadow | New Year / friends | Misty blush & morning white, botanical gold line art, warm dust motes |
| Velvet Starlight | Valentine / birthday | Velvet burgundy-midnight, star-and-moon gold border, golden starlight |

## Credits & licence

- All HTML/CSS/JS in this project (except `qrcode.js`) is original work
  written for UnwindLab — free to use commercially.
- `qrcode.js`: qrcode-generator v1.4.4 by Kazuhiko Arase, MIT License.
- Fonts: Cormorant Garamond & Great Vibes via Google Fonts (SIL Open Font
  License); system serif fallbacks when offline.
- Music: "Silent Night" melody (public domain), synthesized live with the
  Web Audio API — no audio files.
- Interaction design inspired by (not copied from) two MIT-licensed
  references: `annnguyentt/interactive-greeting-card-skill` (foil shimmer,
  3D page turn, snow) and `freedom13728/birthday-gift` (wax-seal envelope,
  scratch-to-reveal, background music). No code was copied from either.
