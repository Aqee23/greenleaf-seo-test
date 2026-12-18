# GreenLeaf Gardening — SEO Test Website

A small static HTML/CSS/JavaScript website created to test the SEO EXPERT crawler and audit features.

## Run locally
1. Extract this folder.
2. Open a terminal in this folder.
3. Run: `py -m http.server 5500`
4. Open `http://localhost:5500` in your browser.

If Python is not installed, use VS Code's Live Server extension and update the test URLs/canonical URLs/sitemap URLs to the Live Server port.

## Pages
- `index.html` — homepage with normal SEO metadata.
- `about.html`, `services.html`, `blog.html`, `watering-guide.html` — normal sample pages.
- `contact.html` — intentionally missing meta description.
- `duplicate-title.html` — intentionally duplicates the About page title, has two H1 headings, and an image without alt text.
- `blog.html` links to `missing-article.html`, which does not exist (broken internal link).
- `private/secret.html` — disallowed by robots.txt and marked noindex.
- `robots.txt` and `sitemap.xml` — crawler discovery files.

## Suggested SEO EXPERT tests
1. Add `http://localhost:5500` as a website if your crawler can access your local machine.
2. Run a crawl and check page discovery, titles, meta descriptions, headings, image alt text, broken links, canonical URLs, robots.txt, and sitemap parsing.
3. Check that the contact page is flagged for missing description.
4. Check that duplicate-title.html is flagged for duplicate title, multiple H1s, and missing image alt.
5. Check whether the broken link from Blog is reported.
6. Check how the crawler handles the private page and robots directives.

## Important: local vs public crawling
A local URL is only reachable by a crawler running on the same computer/network. If SEO EXPERT runs on another server, a hosted public URL is needed. Do not use `localhost` as the target for a remote crawler. For public testing, deploy this static folder to a test hosting service and replace `localhost:5500` in canonical tags, `robots.txt`, and `sitemap.xml` with the deployed domain.

This is a fictional demo site. The contact form is front-end only and does not send messages.
