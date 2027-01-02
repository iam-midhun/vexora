# VEXORA TRAVELS website (multi-page)

This is a static, GitHub Pages-friendly website. No build process is required.

## Pages
- `index.html` — default GitHub Pages entry point (home page)
- `home.html` — home page copy (optional; `index.html` is the canonical homepage)
- `about.html` — About Us
- `services.html` — Services
- `packages.html` — Tour Packages
- `fleet.html` — Fleet
- `faq.html` — Frequently Asked Questions
- `contacts.html` — Contact details and WhatsApp enquiry form

## Shared files
- `assets/styles.css` — custom CSS
- `assets/script.js` — mobile menu, fleet filters, FAQ accordion, WhatsApp form and scroll effects

## Editing guide
- Change page text, images and section layout in the relevant HTML file.
- Change site-wide colours, fonts and visual effects in `assets/styles.css` or the Tailwind configuration in each page's `<head>`.
- Change interactions in `assets/script.js`.
- The header and footer are currently repeated in each HTML page. This is intentional for reliable static GitHub Pages hosting without a server-side include system. When changing navigation or footer content, update all HTML pages.

## Deployment
Upload the contents of this folder to the root of your GitHub Pages repository, keeping the `assets` folder. `index.html` must remain at the repository root.

## Notes
- Existing page content, contact details and WhatsApp booking flow have been retained.
- Internal navigation now opens separate pages instead of scrolling to sections on one long page.
- GitHub Pages is case-sensitive: keep filenames and links exactly as provided.
