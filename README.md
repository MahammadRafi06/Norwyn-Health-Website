# Norwyn Health Website

This repository contains the English and Arabic editions of the Norwyn Health corporate website. Next.js App Router generates the website as static HTML. React handles the interactive controls. The site can run on a static host with no application server, remote fonts or third-party page requests.

## Local development

Use the Node version in `.nvmrc`. The committed lockfile pins the dependencies. The project uses npm, TypeScript, Next.js with Turbopack, React, ESLint, Prettier, Playwright and axe-core.

```sh
nvm install
nvm use
npm ci
npm run dev
```

Open [English](http://localhost:3000/) or [Arabic](http://localhost:3000/ar/). The first request in development compiles the corresponding route.

## Build and check

```sh
npx playwright install --with-deps --only-shell chromium
npm run check
npm start
```

`npm run check` runs lint, type checking, an optimized build, standalone preview generation and browser tests. Where the Playwright browser download is unavailable, set `CHROME_PATH` to an installed Chromium executable. The local server binds to `127.0.0.1` and accepts an optional `PORT` environment variable.

| Command           | Result                                                                                                                                                  |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run build`   | Export the bilingual site into `out/` and create both branded 404 documents.                                                                            |
| `npm start`       | Serve the export using only Node.js. The `out/` directory must exist first.                                                                             |
| `npm run offline` | Generate two independent HTML files under `artifacts/`. Each includes both languages, the search index, fonts, photos and React controls.               |
| `npm test`        | Regenerate the offline files and run browser checks against an existing export.                                                                         |
| `npm run review`  | Produce a local review gallery, phone and desktop PNGs and printable product, service and technical PDFs. Run after a build with the preview port free. |
| `npm run format`  | Format the tracked application, tests and tooling.                                                                                                      |

The workflow in `.github/workflows/quality.yml` runs the checks on pull requests and pushes to `main`. It has read-only repository permissions and no deployment step.

## Project map

- `src/app/[[...slug]]/` defines static routes, page metadata, document language and direction. English has no prefix and Arabic uses `/ar/`.
- `src/content/site.ts` contains stable URLs, product families, markets, service groups, search synonyms, image choices and related pages.
- `src/content/en.json` and `src/content/ar.json` hold localized copy. Keep the object keys and product names aligned. The English file defines the structural TypeScript contract for both.
- `src/lib/content.ts` resolves page titles, descriptions, product and service labels, and search records. The server generates the search files under `/search/`. The browser requests one file on first use.
- `src/components/` holds the page layouts and interactive components. Reuse these in both delivery formats. `scripts/offline/` adapts asset loading and hash navigation for local files.
- `src/styles/index.css` defines the cascade order. Layouts use logical properties for right-to-left support. Art direction and mobile crops live in `src/styles/assets.css`, `photography.css` `edition.css` and `enterprise.css`.
- `public/` contains the logo, local fonts and their license notices, and the 36 illustrative photographs and nine small-screen variants from version 8.3. These scenes use generated imagery. They do not depict customers or actual patient records. The homepage artwork is an original SVG. The quality and shared-savings examples use illustrative inputs and calculations in React.
- `tests/` covers public URLs, internal anchors, both text directions, phone and desktop widths, buyer journeys, search, filters, keyboard controls, form privacy, offline navigation and selected accessibility checks.

## Editing the portfolio

For a new offering, add its route, family or practice, audience associations, related links, photo and search terms in `site.ts`. Add the same key to `offering` in both language files. A product has a brand name, local function, short description, page headline, introductory copy, intended users, inputs, output, capability list, buyer example and acceptance criteria. A service has a scope, deliverables, a worked example and a link to related software. Update the expected portfolio counts in the route tests when the inventory changes.

The `consultations` list sends prospective products to a specialist discussion. Other products use a demo request. General contact and services each have a separate path through the form. Only recognized public targets are carried between languages.

## Release boundary

The default build is a review edition with indexing disabled. The inquiry form validates locally, clears the fields and displays a temporary summary. No inquiry is sent. Clearing the summary or leaving the page discards it. Do not enter personal health information.

Before publication, confirm product availability and brand approvals, approve legal and contact details in both languages, and integrate the organization's approved inquiry service with server-side validation, privacy controls and abuse prevention. Verify the content and run a manual accessibility review. Automated checks do not establish full conformance.

Set `SITE_URL` to the approved HTTPS origin at build time to enable canonical URLs, alternate language metadata, the sitemap and indexing of public pages. Configure the host to serve directory indexes, `/404.html` and `/ar/404.html` with the correct HTTP status. The export requires the domain root. No deployment credentials are stored here.
