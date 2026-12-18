# Vaani AI — voice studio UI (Next.js)

Production-ready front-end for an Indian AI text-to-speech product: marketing site +
full product flow (studio, voice library, voice clone, history, billing).
Dark premium theme, violet→magenta→amber gradient accents, fully responsive.

## Screens

| Landing | Studio |
| --- | --- |
| ![Landing](docs/screens/landing-desktop.png) | ![Studio](docs/screens/studio-desktop.png) |

| Pricing | Voice clone |
| --- | --- |
| ![Pricing](docs/screens/pricing-desktop.png) | ![Clone](docs/screens/clone-desktop.png) |

Mobile: `docs/screens/landing-mobile.png`, `docs/screens/studio-mobile.png`.
All nine captures are in `docs/screens/`.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

Node 18+ required. No env vars, no external services — the app runs as-is.

## Screens

| Route           | Screen                                                                 |
| --------------- | ---------------------------------------------------------------------- |
| `/`             | Landing: hero + live demo, features, emotion switcher, steps, voices, 24 languages, comparison table, testimonials, pricing, FAQ, CTA |
| `/pricing`      | Plans (4), feature matrix, billing FAQ                                 |
| `/signup`       | Signup with inline validation + plan picker (split-screen)             |
| `/login`        | Sign in                                                                |
| `/app`          | Studio: script editor, voice, emotion, pitch/speed, render + results   |
| `/app/voices`   | Voice library: search, language/gender filters, previews, save         |
| `/app/clone`    | Voice clone: 4-step flow (sample → consent → name → train)             |
| `/app/history`  | Renders, search, play, copy, delete, stats                             |
| `/app/billing`  | Current plan, usage, payment methods, plan switch, invoices            |

## Structure

```
app/
  layout.jsx            fonts/meta, imports globals.css
  globals.css           full design system (tokens, components, responsive)
  page.jsx              landing
  pricing/ login/ signup/
  app/                  product area (studio + sub-routes)
components/
  AppShell.jsx          sidebar + topbar shell for the product area
  SiteNav.jsx SiteFooter.jsx
  LiveDemo.jsx          hero "try it live" widget
  EmotionShowcase.jsx   emotion picker + playback
  VoicePreviewGrid.jsx  voice cards with play
  AuthForm.jsx Faq.jsx Icon.jsx Waveform.jsx
lib/
  data.js               voices, languages, emotions, plans, FAQ, testimonials
  tts.js                preview playback (browser speech engine)
  store.js              localStorage render history
```

## What is wired, what is demo

Wired for real: routing, forms + validation, session (localStorage), studio state,
render history (localStorage), filters, playback controls, clone wizard, all responsive
layouts, build-stamped footer.

Demo stand-ins — replace with your API:

1. **Audio preview** (`lib/tts.js`) — uses the browser's `speechSynthesis` so every Play
   button makes sound without a backend. Swap `speak()` for a call to your TTS endpoint
   and play the returned MP3; component props stay the same.
2. **Generation** (`app/app/page.jsx` → `generate()`) — simulated progress. POST the
   script, voice id, emotion, pitch and speed to `/api/tts` and store the returned file
   URL in the render record.
3. **Auth** (`components/AuthForm.jsx`) — writes a demo session object to localStorage.
   Point it at your auth endpoint and an httpOnly cookie.
4. **Data** (`lib/data.js`) — 16 sample voices, 24 languages, 4 plans. Replace with the
   voice list and plan table from your backend; the UI reads these shapes everywhere.

## Design tokens

All in `app/globals.css` under `:root` — colours (`--brand`, `--brand-2`, `--amber`),
the gradient (`--grad`), radii, shadows and type scale. Change those variables to
re-skin the whole product.

## Payments are OFF

`lib/config.js` has `PAYMENTS_ENABLED = false`. With it off, no gateway is wired, no
checkout runs and nothing can be charged: the plan buttons on the landing page and
`/pricing` are disabled and read "Payment coming soon", the billing screen shows a
notice, and its payment/upgrade actions are disabled. Set the flag to `true` after
connecting Razorpay / Cashfree / Stripe and wiring `createOrder` — the buttons come back.

## Notes

- Fonts are the system stack (no external font requests, no layout shift). Drop in a
  self-hosted display face by overriding `--font`.
- Accessibility: focus rings on all controls, `aria-label`s on icon buttons, labelled
  inputs, reduced-motion support.
- Prices are in INR and follow the one-time/lifetime model; GST wording is placeholder
  copy — have it reviewed before going live.

## License

Apache-2.0 — see `LICENSE`.
