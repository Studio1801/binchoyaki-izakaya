#!/bin/sh
# Builds the SiteGround version: the site, smaller photo copies for phones, and a saved copy of every page.
# Run from artifacts/binchoyaki-site. Upload the contents of dist/public (including .htaccess).
set -e
VITE_RESPONSIVE_IMAGES=1 BASE_PATH=/ PORT=5173 npx vite build
node scripts/images.mjs
node scripts/prerender.mjs
