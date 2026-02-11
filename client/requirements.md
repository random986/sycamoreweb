## Packages
(none needed)

## Notes
Images are local imports from client/src/assets/images/* (no hotlinking).
Admin CRUD UI is implemented for all /api/admin/* routes; backend auth is not assumed (requests use credentials: "include").
SEO is handled client-side (title + meta description + OG tags) via a small utility component (no extra deps).
Tailwind config note: to use `font-display`/`font-body` classes, extend tailwind fontFamily (see index.css variables).
