# Aztec: Money, Made Simple.

Pre-launch website for Aztec, a digital finance brand being introduced in 2027.
Static HTML, CSS and JS with no build step and no dependencies. It opens straight from `index.html`, including over `file://`.

## Structure

```
aztec/
  index.html     all views (home, privacy, terms, contact), inline icon + logo sprite
  styles.css     navy theme tokens, components, responsive rules
  app.js         preloader, hash router, nav, demos, waitlist
  app-ui.css     Aztec app UI kit (tokens + components) at real iPhone size; the phone mockups use it and the Phase 2 dashboard should too
  mesh.js        "the prism": WebGL silk mesh gradient (navy, blue, sky) fixed behind every page; full strength in the hero, calmer below; pointer bends the flow; CSS mesh fallback. A faint triangle line pattern (media/pattern-web.png, from the user's webb.png) sits on top in core.css (.bgfx::after, soft-light, opacity .16)
  media/
    logo.svg            wordmark (white + sky q), traced from the supplied PNG
    favicon.svg         sky q on navy
    persona-*.webp      persona photos (Unsplash i6AyYe6Mbek Cemrecan Yurtman, DVaUtRbpO5M Roman, pg98MG0-yKQ atelierbyvineeth)
```

Concept, "The Turn": the Aztec sun stone is a calendar dial, so every signature element turns. The hero is a live silk mesh gradient (WebGL) whose bands bend around the pointer; its dial rotates as you scroll, the values sit on a dial, one pinned phone turns through the four products, a ruler slides to 2027, and the waitlist card flips into a founding-member card. The statistics are real and sourced (World Bank Global Findex 2021; S&P Global FinLit Survey).

Routes: `#home`, plus `#about`, `#products`, `#why`, `#vision` and `#waitlist`, which scroll to sections on home. `#privacy`, `#terms` and `#contact` are separate views that load behind the same preloader.

Theme: a single navy theme (navy mesh #050C1F with sky blue #8AD4FF). There is no light/dark switch. The logo's q is sky blue.

## Phases

1. **Brand and website.** Done: hero, About, What we're building, Why Aztec, 2027 vision, waitlist and footer.
2. **Platform prototype.** Next: Dashboard, Wallet, Explore digital assets, Activity, Learn (sample data only).
3. **Refinement.** Accessibility audit (axe), Lighthouse, motion polish.
4. **Launch preparation.** Deployment and integration hand-off.

## Waitlist backend (to connect)

The form validates on the client. With no backend configured, entries are saved only in the visitor's browser (`localStorage` key `aztec.waitlist`).

To go live, set the endpoint in `index.html`:

```html
<script>window.AZTEC_CONFIG = { waitlistEndpoint: 'https://api.example.com/waitlist' };</script>
```

The form sends a `POST` request with a JSON body:

```json
{ "name": "…", "email": "…", "country": "PH", "consent": true, "consentText": "…", "submittedAt": "ISO-8601" }
```

The endpoint needs to:
- validate again on the server, and rate-limit or add bot protection (Turnstile or hCaptcha);
- send a double opt-in confirmation email;
- store the consent text and timestamp as a record of consent;
- de-duplicate by email;
- handle unsubscribe and deletion requests;
- allow CORS for the site origin.

Suitable providers include a mailing list API (Mailchimp, Brevo, Loops) or a small serverless function writing to a database.

## Security and regulatory dependencies

These must be in place before any real financial feature is switched on. None exist in this prototype.

- **Licensing** in each launch market (for example e-money or payment institution licences, VASP or CASP registration for crypto services, and money-transmitter licences).
- **KYC and AML programme**, sanctions screening and transaction monitoring.
- **Custody model** for digital assets: a regulated custodian or audited self-custody tooling. The site never asks for private keys.
- **Data protection**: GDPR / UK GDPR, PDPA and similar laws; a reviewed privacy policy; cookie consent if analytics are added.
- **Security**: a penetration test, a dependency audit, CSP headers, HTTPS only and secrets management.
- **Legal review** of the Privacy Policy and Terms. Both are marked as drafts on the site.
- **Marketing rules**: crypto promotion rules (for example FCA financial promotions and MiCA) and risk warnings.

## Content rules

- Every balance, price, contact and transaction is a sample and is labelled as one.
- No live market prices are shown.
- Products are described as planned or in development, never as available.
- No official social accounts, phone numbers or addresses have been invented; the placeholders are marked "coming soon".

## Deploy

Upload the folder to any static host (Netlify, Vercel, Cloudflare Pages, S3). No build step is needed.

## Platform preview (platform/)

A separate prototype of the planned app, `platform/index.html`, with its own hash routes:
`#dashboard`, `#wallet` (balances, card with freeze and show-number switches, savings goal), `#explore` (5 assets with risk first, filters and 7-day sample sparklines), `#activity` (14 transactions, filters, totals, a detail sheet per row) and `#learn` (the 5 basics guides, Getting started and a glossary). Plus `#settings` (profile and verification, security switches, signed-in devices, notifications, preferences, limits, documents, legal, sign out) and `#help` (searchable questions, chat preview, lost card, safety tips). On phones, Settings and Help open from the avatar.

Added 2026-11-25: `#asset/<sym>` (one page per asset: price chart with 1D/1W/1M/1Y, hover and arrow-key readout, holding, risk, price alert, own activity; Explore and asset rows open it), `#payments` (send, ask for money, repeating payments with pause switches synced to Wallet's weekly saving, requests to pay or decline, people, the next two weeks), `#insights` (September to November: in/out/kept, weekly bars, budgets you can edit, plain-English explanations, top places), `#card` (freeze and number synced with Wallet, press-and-hold PIN, monthly limit slider, cash machine limit, where it works, online-only card, card payments) and `#fees` (fees paid this month, every fee, calculator, what was free). Sidebar has Payments and Insights in the main nav and Card and Fees with the account pages; on phones they open from the avatar.

- `core.css` / `core.js` (repo root of this folder): brand tokens, icon and logo atoms and the ONE preloader, shared by the website and the platform. Change the loader there only.
- `app-ui.css`: the Aztec app UI kit (`--a-*` tokens, `.a-*` components). The phone mockups use it inside `.app` (a 393 x 852 canvas); the platform uses it under `.tq`.
- `platform/platform.css`: platform layout only (mobile first; tab bar under 1080px, sidebar above).
- `platform/platform.js`: one `SAMPLE` object feeds every number; preview sheets for Send, Receive, Add money, alerts and assets; Working preview flows: Send, Add money (bank or card, fee and limit checks), Buy/Sell (needs the identity check; Buy needs a risk tick), a 3-step identity check, card settings, statements, chat, sign out. Getting started progress saved in localStorage `aztec.start`, guides read in `aztec.learn`, settings, hidden balances and read alerts in `aztec.prefs`. The top search filters whatever the current page lists.

Everything in the platform is sample data. Nothing is sent anywhere, no money moves, and Buy/Sell are disabled.


## Sections adapted from Stripe's homepage structure (2026-11-25)
Own copy and Aztec styling; only the section patterns were borrowed.
- **Security** (after What we're building): bento of five cards, each with a working demo (freeze card, sign-in alert, risk bars, code check, never-ask message). Like Stripe's product bento.
- **Fees** (after Why Aztec): plain fee list plus a calculator (send free, card 1.5%, crypto 1%). Like Stripe's pricing link-out.
- **Learn** (before 2027): carousel of the ten guides (five digital money + five money basics), opening the app preview. Like Stripe's "What's happening" carousel.
- **Next cards** under the waitlist: Try the dashboard preview / See what it will cost. Like Stripe's closing CTA cards.
- Nav gains Security and Fees (Why Aztec stays in the menu); footer gains a Support column.
