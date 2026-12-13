# Jalnex – RO Water Solutions

Static multi-page website (no build step needed to deploy).

- `/` home, `/services/`, `/products/`, `/spare-parts/`, `/contact/`
- `assets/css/style.css`, `assets/js/app.js`, `assets/img/*` (images have a short hash in the file name; when you replace a photo, give it a new name)
- SEO / AI files: `robots.txt`, `sitemap.xml`, `llms.txt`, `site.webmanifest`, `og-image.jpg`, favicons, JSON-LD in every page
- Domain used in canonical links, sitemap and structured data: `https://jalnex-black.vercel.app`. If you move to your own domain, search-and-replace it in all `.html`, `sitemap.xml`, `robots.txt` and `llms.txt` files.
- Deploy: push to GitHub, Vercel serves the folder as is (`vercel.json` sets clean URLs and caching).
