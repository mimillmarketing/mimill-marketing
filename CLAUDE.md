# MiMill Marketing website

Static six-page site: plain HTML, one stylesheet, one small script. No build step or dependencies.

- `site/` is the public site. Publish only this folder.
  - Pages: `index`, `services`, `how-it-works`, `about`, `work`, `contact` (`.html`)
  - `css/styles.css`: all styling. Colors and heading font are variables at the top.
  - `js/main.js`: contact form only.
- `netlify.toml` tells Netlify to publish `site/`. Netlify project: `mimill-marketing`.
- `design-source/` is the original Claude design export, for reference. Don't publish or edit it.
  `One-page-backup.dc.html` is an older one-page version with unfilled placeholders.

## Working on it
- Preview: `python3 -m http.server 8000 -d site`, then open http://localhost:8000
- The header, footer and "Let's start a real conversation" block are copied into each page (Contact has no
  such block). Change every copy together. The current page's nav link has `aria-current="page"`.
- Some copy also repeats: the "How MiMill works" panel (index, services, about), the steps
  (index, how-it-works), the stats (index, work) and client quotes (index, services, work).
- Check changes at 1440, 768 and 390px wide.
- Use existing classes and color variables rather than inline styles. The only inline styles are gold bar heights.

## Contact form
Sends to mike@mimillmarketing.com through FormSubmit. The first live submission triggers an activation
email; nothing is delivered until its link is clicked. Don't send real test submissions without asking.

## Voice
First person ("I", Mike), warm and plain-spoken. Don't invent results, clients or quotes.
