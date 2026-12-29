# Norwyn Health bilingual review

Open either Norwyn-Health-Nextjs-EN.html or Norwyn-Health-Nextjs-AR.html in a desktop or mobile browser. Each file contains both languages and all local fonts, diagrams, and content. The language control preserves the page. Official references open online only when selected.

## Rebuild

From the repository root on the project’s pinned Node.js version, run `npm run review:html` to rebuild both review files. Run `npm run review:verify` to compare the generated files with the committed copies. Use `node review-edition/build.mjs --artifacts` for a separate local copy under artifacts.

The review generator reads the existing Next.js content and route definitions, makes a copy, and builds the review model in model.mjs, then applies the paired English and Arabic copy in editorial.mjs. The offline renderer and browser interactions live in view.mjs and navigation.mjs. The script checks both locales, internal destinations, old paths, examples, filtering, and program search before writing. The HTML edition is isolated from the default Next.js build. No change to production hosting or the live inquiry system is required to review it.

## Review scope

- The three editorial articles link to the applicable primary sources. Publication dates and program requirements should be reviewed again before launch.
- Product evaluation options distinguish demonstrations from consultations. Confirm market availability and technical commitments before external distribution.
- Product pages include a standalone downloadable HTML brief and print styles for saving as PDF.
- The contact form creates a local draft. It has no submission endpoint. Use no patient, member, or confidential data.
- The pilot and design partnership are proposed formats. No named employees, certification status, client outcomes, hiring commitments, or response times have been invented.
- See [the content review](CONTENT-REVIEW.md) for the ten editorial changes and offline browser checks. Formal assistive technology testing and production verification remain separate release tasks.
