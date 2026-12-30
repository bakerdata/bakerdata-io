# BakerData.IO

All content is in `src/site.json`.

- `npm run dev`: local preview. Every `TODO:` and every `"draft": true` item shows as a dashed yellow placeholder.
- `npm run build`: the production build. TODOs and drafts are left out.

The home page is: header → testimonials → offers → footer.

- Testimonial photos: drop them in `public/img/testimonials/` and set each testimonial's `photo` (e.g. `/img/testimonials/farayi.jpg`). Until then an initials circle shows.
- Projects are hidden. Set `"showProjects": true` to bring them back (they appear under Offers).
- Offer card text is each offer's `short` field.

## Connecting the offer buttons to Stripe

Each paid service has two links in `site.json`:

| Field | Charges |
|---|---|
| `offers[].promo.checkout` | the discounted price, used until `promo.until` |
| `offers[].checkout` | the full price, used after that |

For **Market Research ($420 promo / $600 full)** and **Landing Page Redesign ($1,050 / $1,500)**:

1. Stripe Dashboard → **Product catalogue → + Add product**. Name it, set a **one-off** price of the full amount ($600 / $1,500 USD). Save.
2. Open the product → **+ Add another price** → the promo amount ($420 / $1,050). Optionally give it a nickname like "Dec 2026 30% off".
3. **Payment Links → + New**. Choose the product and the **promo** price.
   - **After payment** tab: choose "Don't show confirmation page" and redirect to
     `https://bakerdata.io/welcome/market-research` (or `/welcome/landing-page`).
   - Create the link, copy the `https://buy.stripe.com/…` URL, and paste it into that offer's `promo.checkout`.
4. Create a second Payment Link the same way with the **full** price. Paste it into `checkout`.
5. Settings → **Customer emails** → turn on receipts for successful payments (the welcome page tells buyers to expect one).
6. Commit and push. The site adds `client_reference_id=bakerdata_<service>` to each link, so every payment in Stripe shows which button it came from.

After 31 Dec the site shows the full price and switches to the full-price link by itself.
**Deactivate the promo Payment Links in Stripe on 1 Jan** so nobody can reuse an old URL.

The **SaaS Marketing Dojo** button just opens the Skool URL in `offers[dojo].checkout`.

Until a link is filled in, that button falls back to an email to you.

## Other pages
- `/services/market-research`, `/services/landing-page`: full detail on each service (not linked from the home page; share them directly).
- `/work/retainiq`: the RetainIQ case study (linked from Projects when they're shown). Other case studies appear once their `"draft"` is set to `false`.
- `/welcome/<service>`: where Stripe sends buyers. Fill in `welcome.steps` (booking link, onboarding form).

## Deploy
Push to `main` on GitHub. `.github/workflows/deploy.yml` builds and publishes to GitHub Pages (`public/CNAME` = bakerdata.io).
