# Google Search Console guide

Domain: `bharattourstravels.com`. Registrar: Hostinger. **DNS: Cloudflare** (nameservers `aldo.ns.cloudflare.com` and `martha.ns.cloudflare.com`), so DNS records are added in Cloudflare, not Hostinger.

## 1. Pre-launch checklist (after deploying)

Run these in PowerShell or a browser.

- [ ] `http://bharattourstravels.com` moves to `https://`.
- [ ] `https://www.bharattourstravels.com/pricing` moves to `https://bharattourstravels.com/pricing` (301).
- [ ] `/about-us/`, `/about-us.html` and `/index.html` move to the clean address (301).
- [ ] A made-up address shows the "Wrong turn" page with status 404: `curl.exe -I https://bharattourstravels.com/nope`
- [ ] `/robots.txt` allows crawling and names the sitemap.
- [ ] `/sitemap-index.xml` opens.
- [ ] `/favicon.ico`, `/favicon.svg`, `/favicon-96x96.png`, `/apple-touch-icon.png` and `/site.webmanifest` return 200.
- [ ] On a phone: a WhatsApp button opens the chat with +91 82522 35529 with a message filled in (do not press Send unless agreed), and a call button opens the dialler.

## 2. Add the property

1. Open https://search.google.com/search-console and sign in with the Google account that should own the site (ideally the client's).
2. Add property → **Domain** → `bharattourstravels.com`.
3. Copy the `google-site-verification=...` TXT value.
4. Cloudflare dashboard → the domain → **DNS** → **Records** → Add record: Type `TXT`, Name `@`, Content = the value, TTL Auto.
5. Back in Search Console, press **Verify**. It usually works within minutes; allow up to a day.

A `google-site-verification` TXT record already exists on the domain. Check first whether someone already owns a property (the client, or whoever set up the earlier site). If so, ask to be added as a user. Do not delete the existing record; a second one can sit beside it.

## 3. Submit the sitemap

Sitemaps → enter `https://bharattourstravels.com/sitemap-index.xml` → Submit.

- Opening it in a browser may show "This XML file does not appear to have any style information". That is normal.
- "Couldn't fetch" or "Pending" just after submitting often clears in a few days. If it does not, check that the address returns 200, that `robots.txt` does not block it, and use URL Inspection → Test live URL.

## 4. Indexable pages (14)

Request indexing with URL Inspection, a batch a day. Google limits how many requests you can make.

**Batch 1 – main**
1. `https://bharattourstravels.com/`
2. `https://bharattourstravels.com/services`
3. `https://bharattourstravels.com/pricing`
4. `https://bharattourstravels.com/our-fleet`
5. `https://bharattourstravels.com/contact`

**Batch 2 – services**

6. `https://bharattourstravels.com/services/car-taxi-rentals`
7. `https://bharattourstravels.com/services/tempo-traveller`
8. `https://bharattourstravels.com/services/airport-transfers`
9. `https://bharattourstravels.com/services/pilgrimage-tours`
10. `https://bharattourstravels.com/services/group-tours`

**Batch 3 – the rest**

11. `https://bharattourstravels.com/services/corporate-travel`
12. `https://bharattourstravels.com/services/wedding-transportation`
13. `https://bharattourstravels.com/about-us`
14. `https://bharattourstravels.com/privacy-policy` (indexable, but low priority)

## 5. Do not submit

- `/404` and any missing address: it is `noindex` and answers 404.
- Redirecting addresses (`www`, `http`, `.html`, trailing slash, `/about`, `/fleet`, `/booking`, `/sitemap.xml`): submit the destination only.

There is no thank-you page.

## 6. Weeks 1–4

- **Week 1:** sitemap status shows Success. Pages report: note what is indexed. Set up Google Business Profile with the same name, address, phone and website.
- **Week 2:** Pages report: read each "not indexed" reason. "Discovered/Crawled – currently not indexed" often just needs time. Check the Enhancements section (Breadcrumbs, FAQ if listed). Google shows FAQ rich results for very few sites, so none is expected.
- **Week 3:** Run https://pagespeed.web.dev on the home page and a service page. Add the site to Bing Webmaster Tools (it can import from Search Console).
- **Week 4:** Performance report: see which searches show the site. Core Web Vitals field data appears only once there is enough traffic.

## Favicon in search results

Google picks up a new favicon only after it recrawls the home page, which can take days or weeks. Requesting indexing does not guarantee or speed up the change.
