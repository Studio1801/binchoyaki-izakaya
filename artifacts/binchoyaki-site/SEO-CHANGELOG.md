# Binchoyaki SEO: change log (rounds 1 and 2)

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


# Round 2 (Dec 30, 2026)

Same branch, `seo-improvements`. Still not merged, not on SiteGround. Everything below was tested on the real SiteGround build (`scripts/build-siteground.sh`) served by a local copy of SiteGround's setup: Apache, the same .htaccess, HTTPS and file compression.

## What changed in Round 2

### 1. The page shows straight away (no blank screen)
- Round 1 hid the saved page until the site's code arrived. Now the saved page is shown as soon as it arrives, and when the code loads, React takes over that same page in place ("hydration") instead of redrawing it.
- Checked on every page, phone and desktop: no photos or text are removed and redrawn during the takeover, and nothing on screen fades out and back in.
- Blocks further down still fade in when scrolled to, exactly as now. On the very first view, blocks already on screen stay shown instead of replaying their fade.
- If a visitor starts scrolling before the code arrives, the page no longer jumps back to the top.
- The footer year shows the build year at first, then the current year (matters only after New Year).
- Menu book: pages are saved at phone width. On a computer the book first shows one page, then opens to the two-page spread when the code loads (about a second). Phones see no change.

### 2. Faster on phones
- The first photo of each page now downloads first (Home, Menu, Grill, Story, People, Visit, Catering).
- Photos far down the Catering, Story and Grill pages now wait until the visitor scrolls near them, so they no longer slow the top of the page. They sit in fixed-size frames, so nothing jumps when they appear.

### 3. Old PDF redirect, one by one
- Removed the Round 1 rule that sent every old WordPress PDF to /menu.
- The only old PDF Google still lists is `/wp-content/uploads/2024/08/Main-Menu-88-1.pdf` (August 2024 dinner menu, old prices). It now goes to the current dinner menu PDF, `/menus/main-menu-2026.pdf`.
- Any other old PDFs still in the old WordPress folder on SiteGround open as they are. We need the list of files in `public_html/wp-content/uploads` from SiteGround to add each one, or delete that old folder.

## Before and after, phones (Lighthouse, median of 3 runs)

File compression on for both, like SiteGround. Google Fonts and the Resy script were blocked in the test (the test computer can't reach them), so real-world numbers will be a little slower, for both versions alike.

| Page | Live now | Round 1 | Round 2 |
|---|---|---|---|
| Home: speed score | 80 | 77 | 99 |
| Home: main content shown (LCP) | 4.8 s | 6.4 s | **1.6 s** |
| Menu: LCP | 6.5 s | 3.6 s | 3.6 s |
| Our Story: LCP | 5.2 s | 3.3 s | 3.3 s |
| Catering: LCP | 8.8 s | 3.0 s | 3.0 s |
| Home download size | 1,702 KB | 989 KB | 682 KB |

Desktop speed scores in Round 2: Home 100, Catering 97, Menu 95, Story 96. SEO, accessibility and best practice: 100 on every page tested, before and after.

The Home page target (under 3 seconds) is met. Menu, Story and Catering sit between 3.0 and 3.6 seconds, where the main element is a large photo that has to download over a slow phone connection. Going lower would mean smaller or lower-quality photos, which we did not want.

## Round 2 checks (SiteGround build)

| Check | Result |
|---|---|
| Page visible before the code loads (Home, phone and desktop) | Yes, pixel-identical to the fully loaded page |
| React takes over without redrawing (11 pages, phone and desktop) | Yes. Only the desktop menu book switches from one page to the spread, as designed |
| 10 pages on 7 screen sizes vs the live site | Text, links and layout identical. Catering is 1 to 2 pixels shorter on large screens (rounding). Under 2.1% of pixels differ, from the smaller phone photos |
| Menus | Every page of the Dinner and Lunch books (phone and desktop) and both list views: identical to live, every dish and price |
| Menu PDFs | All 5 files byte-for-byte identical |
| Resy | Reserve opens the Resy booking window (venue 52781) |
| Toast | Order online, gift cards, rewards and email sign-up links unchanged and present |
| Fonts | Same Google Fonts link as live (DM Sans, IBM Plex Mono, Shippori Mincho, Zen Kaku Gothic New); the link was confirmed to return a font stylesheet |
| Accessibility check (WCAG 2.1 AA rules) | All pages pass |
| Addresses | Every sitemap page 200, made-up address 404, www and http to https://binchoyaki.com in one step, old addresses redirected |

Not checked from here: the Toast and Resy websites themselves could not be opened from the test computer. The links are the same ones live today.

## Still needs a decision (unchanged from Round 1)
- Google Analytics: waiting for Tokiko.
- List of old WordPress files on SiteGround (for individual redirects or removal).
- After upload: test every address on the live server, since SiteGround's speed layer sits in front of Apache.
