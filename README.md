# Bharat Tour and Travels

Website for https://bharattourstravels.com, built with [Astro](https://astro.build) and served by a Cloudflare Worker with static assets.

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies (Node version in `.node-version`) |
| `npm run dev` | Local development server |
| `npm run build` | Build the site into `dist/` |
| `npm run preview` | Preview the build (without the redirect Worker) |
| `npx wrangler dev` | Run the build as Cloudflare does, with redirects, headers and the 404 page |
| `npm run check` | Type check |
| `npm test` | Unit and built-page tests (build first) |
| `npm run audit` | Build, then audit SEO, links, sitemap and contact links |
| `npm run icons` | Regenerate the favicons from the logo master |

## Folders

```
src/
  assets/img/
    brand/       logo used on the pages
    editorial/   heroes and story photography
    fleet/       vehicle photos
    pages/       service page heroes
    services/    service card photos
  components/    page sections
  data/          business details, rates, services, WhatsApp messages
  layouts/ pages/ scripts/ styles/
public/          favicons, manifest, robots.txt, _headers, _redirects (copied as they are)
worker/          canonical-address redirects (HTTPS, no www, no trailing slash or .html)
scripts/         audit, icon and sitemap helpers
source-files/    full-resolution masters; never deployed
docs/            design notes and the Search Console guide
tests/
```

## Contact buttons

Enquiries go through WhatsApp or a phone call. The email address is shown as a plain contact link; there is no email form or email service, and no server receives enquiries.

- WhatsApp number (digits only, with country code) and call numbers: `src/data/site.ts`.
- Message shown for each page: `src/data/pages.ts` and the `enquiry` field in `src/data/services.ts`.
- Message wording: `src/data/whatsapp.js` (buttons) and `src/data/enquiry.js` (form).

The enquiry form only writes a WhatsApp message. The visitor presses Send inside WhatsApp.

If a phone number changes, also update the allowed numbers in `scripts/audit.mjs` and `tests/site.test.js`, and the text in the contact page description.

## Deployment

Cloudflare builds and deploys the `main` branch of the GitHub repository (Worker `bharat-tour-and-travel`):

1. Run `npm run audit`, `npm test` and `npm run check`.
2. Commit and push to `main`.
3. Cloudflare runs `npm run build` and `npx wrangler deploy` using `wrangler.jsonc`.
4. Check the live site with the list in [docs/GOOGLE-SEARCH-CONSOLE.md](docs/GOOGLE-SEARCH-CONSOLE.md).

Custom domains and DNS are managed in the Cloudflare dashboard. The domain is registered at Hostinger, with its nameservers pointing to Cloudflare.
