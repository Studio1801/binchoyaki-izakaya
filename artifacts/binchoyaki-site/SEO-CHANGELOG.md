# Binchoyaki SEO round 1: change log

Branch: `seo-improvements` (from `main` 378e247). Not merged, not on SiteGround.
Tested Dec 29, 2026 on a local copy of the SiteGround setup (Apache with the same .htaccess, HTTPS).

## What changed

### 1. Page titles, descriptions and official addresses
- One file now holds every page's title and description: `src/lib/seo.ts`. All wording comes from text already on the site.
- Each page now sets its own title, description, official address ("canonical", the one address Google should use), and share details (Facebook, iMessage, X previews).
- The "page not found" screen tells Google not to list it.
- Share image now uses the full address `https://binchoyaki.com/og.jpg`, so link previews show it.

| Page | New title |
|---|---|
| / | Binchoyaki Izakaya Dining \| Japanese Charcoal Grill in Sacramento |
| /menu | Menu \| Binchoyaki Izakaya Dining, Sacramento |
| /grill | The Charcoal Grill: Skewers over Binchotan \| Binchoyaki Sacramento |
| /story | Our Story \| Binchoyaki Izakaya Dining, Sacramento |
| /people | Chef Craig Takehara and Tokiko Sawada \| Binchoyaki Sacramento |
| /visit | Hours and Location \| Binchoyaki, 2226 10th St, Sacramento |
| /catering | Catering \| Binchoyaki Sacramento |
| /privacy, /terms, /accessibility | Privacy Policy / Terms of Use / Accessibility \| Binchoyaki Sacramento |

### 2. Restaurant details for Google (structured data, in `index.html`)
- Fixed: menu link was the old `/#menu`, now `https://binchoyaki.com/menu`. Website address now matches the live one (no www).
- Added: photo, logo, description, cuisines, Instagram, map link, owners (Craig Takehara, Tokiko Sawada), "Reserve" (Resy) and "Order for pickup" (Toast) actions.
- Unchanged: address, phone, email, dining hours.
- Not added on purpose: Sunday to Monday to-go hours (would tell Google the dining room is open), price range (sources disagree), map coordinates (not confirmed).
- New on /menu: the full dinner and lunch menu (every dish, description and plain price) as structured data, built from the same data the page shows. The flip book only shows two pages at a time, so Google could not read most dishes before.

### 3. Pages Google can read without running the site's code
- After the build, every page is saved as a finished copy (`menu.html`, `story.html` and so on). Search engines, AI search tools and link previews now get the real title, description and text straight away.
- Visitors see exactly the same thing as before: the saved copy stays hidden and the live page takes over the moment the code loads.
- New `sitemap.xml` (list of all 10 pages for Google) and `robots.txt` now points to it.

### 4. Addresses (in `.htaccess`)
- `www.binchoyaki.com` and `http://` both go to `https://binchoyaki.com` in one step. Before, both versions showed the site, which splits Google's ranking.
- Old addresses from the previous websites that Google still lists now go to the right page:
  - `/about/` to `/story`
  - `/page/the-charcoal-grill` to `/grill`
  - `/page/press` to `/people` (the Press page is still hidden, and /people mentions the James Beard recognition)
  - old WordPress menu PDFs (`/wp-content/uploads/...pdf`, for example the 2024 menu with old prices) to `/menu`
- Addresses that don't exist now return a real "not found" (404) with the site's own not found page. Before, every made-up address looked like a working page to Google.
- `/menu/`, `/menu.html` and `/index.html` go to the clean address.

### 5. Mobile speed
- Phones now download smaller copies of the photos (800 or 1200 pixels wide instead of 1600). The browser picks the smallest copy that is still sharp on that screen, so nothing looks blurry. The full-size photo is still used on large screens.
- Each page's code now loads on its own, and three unused add-ons left over from the starter template (pop-up messages, tooltips, data fetching) were removed. Main code went from 585 KB to 331 KB.
- The page a visitor opens is loaded first, then the other pages load quietly in the background, so moving around the site is still instant.

### 6. Build scripts (new)
- `scripts/build-siteground.sh`: builds the SiteGround version (site, phone photo copies, saved pages, sitemap).
- `scripts/images.mjs` and `scripts/prerender.mjs`: the two extra steps. They need Playwright, Chrome and sharp on the computer running the build. They are not part of the normal build, so Vercel previews build exactly as before (without the phone photos and saved pages).

## Before and after (Lighthouse, Google's free speed test, median of 3 runs on phone settings)

Local copy, same server for both. Google Fonts and the Resy script were blocked in both runs (the test computer can't reach them), so real numbers will differ slightly. The comparison is what matters.

| Page (phone) | Speed score | Main content shown (LCP) | Download size |
|---|---|---|---|
| Home | 64 to 77 | 7.7 s to 6.4 s | 2,099 KB to 989 KB |
| Menu | 71 to 90 | 10.7 s to 3.6 s | 2,383 KB to 1,307 KB |
| Our Story | 73 to 92 | 10.1 s to 3.3 s | 2,307 KB to 1,095 KB |
| Catering | 72 to 94 | 11.0 s to 3.0 s | 2,666 KB to 1,250 KB |

| Page (desktop) | Speed score |
|---|---|
| Home | 95 to 100 |
| Menu | 94 to 94 |
| Our Story | 91 to 95 |
| Catering | 90 to 97 |

SEO, accessibility and best practice scores: 100 before and after on every page tested.

| Address check | Before | After |
|---|---|---|
| A made-up address | 200 (looks like a real page) | 404 (not found) |
| /sitemap.xml | the home page (no sitemap) | real sitemap, 10 pages |
| www.binchoyaki.com | site shown twice | one redirect to binchoyaki.com |
| /about/, /page/the-charcoal-grill, /page/press | home page shell | redirect to the matching page |

## What was checked (nothing broke)
- 10 pages on 7 screen sizes (phone to large desktop): visible text and links identical to the live version, page heights identical, no sideways scrolling, no broken images, no errors.
- Screenshots compared pixel by pixel: the only differences are under 2% of pixels, from phones showing the smaller photo copies (not visible to the eye).
- Accessibility check (WCAG 2.1 AA rules): all pages pass, same as before.
- Menus, prices and catering PDFs: data files untouched.
- Reserve buttons still open the Resy booking window (venue 52781). Toast order, gift card, rewards and email links unchanged.
- Moving between pages, page titles and official addresses update correctly.

## Not done, needs a decision
- Google Analytics: not installed (waiting for Tokiko's approval).
- Old Owner.com addresses: only the ones Google still shows were redirected. A full list needs Google Search Console access.
- Old WordPress files still on SiteGround: not removed. Only their PDF menus are redirected.
- Home page on phones is still the slowest (6.4 s). The large headline waits for the page's code and fonts. Next step would be loading the fonts differently, which can briefly change how text looks while loading, so it needs a design check first.
- Found but not changed: Our Story says "Since 2009", but its own text says they opened about two years after moving back in 2009. On iPad portrait, the Our Story headline is partly covered by the photo (same on the live site).
- External links (Toast, Resy, Instagram) could not be opened from the test computer. They are the same links that are live today.
- SiteGround note: if SiteGround's own speed layer serves files directly, the .htaccess rules still apply to pages. Test all addresses right after upload.
