# Calvin Huynh’s portfolio

Recruiter-focused portfolio built with React, Vite, Tailwind CSS and Lucide. Content and links are in `src/portfolio.js`.

## Local review

Use Node 22. Run `npm ci`, then `npm run build` and `node scripts/check-build.mjs`. Use `npm run preview -- --host 127.0.0.1 --port 4173` for a local preview. Do not publish the preview branch until Calvin approves it.

The downloadable one-page résumé and the 1200×630 share image are committed in `public/`. On macOS, `swift scripts/generate-assets.swift` regenerates them. Review the PDF before releasing changes.

## Media and claims

- DUPR visuals are a chart based on aggregate holdout counts and an actual notebook figure. No raw match data, access tokens or course recording are bundled.
- The Match Analyzer image is a crop of the actual review UI, without the third-party footage.
- Private prototypes have no placeholder repository/demo links. Confirm public sharing before adding their private media.
- Check the degree status, earned credentials and external links before publication. This draft omits certifications that were not confirmed earned.
