# Norwyn Health bilingual review

Open either Norwyn-Health-Nextjs-EN.html or Norwyn-Health-Nextjs-AR.html in a desktop or mobile browser. Each file contains both languages and all local fonts, diagrams, and content. The language control preserves the page. Official references open online only when selected.

## Rebuild

From the repository root on the project’s pinned Node.js version, run `npm run review:html` to rebuild both review files. Run `npm run review:verify` to compare the generated files with the committed copies. Use `node review-edition/build.mjs --artifacts` for a separate local copy under artifacts.

The review generator reads the existing Next.js content and route definitions, makes a copy, and builds the review model in model.mjs, then applies the paired English and Arabic copy in editorial.mjs. The offline renderer and browser interactions live in view.mjs and navigation.mjs. The script checks both locales, internal destinations, old paths, examples, filtering, and program search before writing. The HTML edition is isolated from the default Next.js build. No change to production hosting or the live inquiry system is required to review it.

## Photographs in the offline edition

The review uses 22 existing WebP assets from `public/photos`. The choices and English and Arabic descriptions live in `photography.mjs`. The photos illustrate working situations. They do not identify Norwyn employees or customers, present live product interfaces, or establish the location of an office. Verify original image provenance and usage rights before marketing distribution.

Both languages share the same subject and focal point. `photography.css` controls placement and responsive framing without mirroring faces or equipment. The home page opens with an engineering team. The interactive quality comparison follows Who We Serve. All 20 product pages retain the buyer question, inputs, users, and outputs alongside a photograph. The clinical example includes separate images for the visit, dispensing, and follow-up. The contact form, technical specifications, guide index, legal, and utility pages retain their text layouts.

The generator embeds each asset once. It restores the home page image sources from the static markup when the offline application starts. The verifier checks coverage, embedded sources, and localized descriptions in both languages. The technical briefs remain self-contained and exclude the photographs.

## Review scope

- The three editorial articles link to the applicable primary sources. Publication dates and program requirements should be reviewed again before launch.
- Product evaluation options distinguish demonstrations from consultations. Confirm market availability and technical commitments before external distribution.
- Product pages include a standalone downloadable HTML brief and print styles for saving as PDF.
- The contact form creates a local draft. It has no submission endpoint. Use no patient, member, or confidential data.
- The pilot and design partnership are proposed formats. No named employees, certification status, client outcomes, hiring commitments, or response times have been invented.
- See [the content review](CONTENT-REVIEW.md) for the ten editorial changes and offline browser checks. Formal assistive technology testing and production verification remain separate release tasks.
