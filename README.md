# Tutors Reference Manual

The reference manual for Tutors course authors, built with [Starlight](https://starlight.astro.build). Needs Node 22.23.4 or later.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # also checks every internal link, and writes llms.txt
npm run preview   # the built site, including search
```

- Pages: `src/content/docs/`
- Sidebar and plugins: `astro.config.mjs`
- Tutors code block syntax: `src/plugins/tutors-marks.mjs`
- "Experimental" notice: `src/components/Experimental.astro`

Published at <https://manual.tutors.dev>. If the address changes, update `site` in `astro.config.mjs`.
