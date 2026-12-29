# Norwyn Health content review

December 28, 2026 · English and Arabic · Offline edition

This pass addresses ten outstanding content requests. The comparison uses the saved *Norwyn Health Website Review* and the earlier 33-item *Website Review Audit*. The baseline is the bilingual review edition at commit `4f0c039`. The review findings below cover the copy and its behavior in the offline files.

## What to check

Open either file in a browser. To jump to a page, append a path such as `#/products/quality/` or `#/ar/products/quality/` to the file address. The language switch keeps the current page.

| # | Review recommendation | Where to verify the change |
|---|---|---|
| 1 | Explain the business and its areas of expertise | Home and About distinguish NorwynOne software from consulting and engineering on a buyer’s existing systems. Quality, population health, and data exchange anchor the examples. |
| 2 | Give each product a distinct evaluation | All 20 detail pages identify the operational problem, users, four capabilities, an illustrative case, preparation, configuration, and an acceptance test. Compare a change of risk model with an already reversed payment. |
| 3 | Organize the portfolio and show how the modules work together | Products groups 18 offerings into five core families. The EHR and patient app have a separate clinical section. The analytics family reconciles specialty drug spend. The data family follows one corrected result from intake to receipt. All existing product links remain available. |
| 4 | Clarify service engagements | Services presents seven disciplines. Each of 16 service pages describes three reasons to engage, the systems involved, what the team delivers, and how the customer accepts it. The four primary navigation groups remain compact. |
| 5 | Connect products and services to buyer decisions | Health Plans, Healthcare Providers, and Public Health Agencies each offer three decision paths with a relevant product, service, and regional context. The examples cover settlement, referral follow-up, and reporting differences. |
| 6 | Explain implementation through ongoing support | The Implementation Guide covers discovery, mapping, configuration and integration, testing, acceptance, deployment, and support. It includes six practical questions and links to a proposed 90-day quality pilot. |
| 7 | Edit US English consistently | The full English edition uses US spelling and consistent product names. The diabetes example distinguishes incomplete evidence from a confirmed need for care. |
| 8 | Adapt the Arabic edition for Gulf readers | Arabic opens with Gulf market links. Examples, form prompts, figures, product briefs, and acceptance criteria use Arabic copy. Product and standard names retain their Latin spelling with direction isolation. |
| 9 | Explain design partnerships | Design Partnerships sets out eligibility, weekly participation, responsibilities, proposed six-week milestones, and the decision to proceed or stop. Its dedicated inquiry option survives a language switch. |
| 10 | Make integration requirements concrete | The Technical Evaluation Guide and 20 briefs in each language address inputs, fields, interface scope, record matching, exceptions, controls, and acceptance. The data example accounts separately for 983 accepted, 12 rejected, and five missing records out of 1,000 expected. |

## Photography follow-up

The next visual pass kept the bilingual wording, colors, typography, and the original stylesheet intact and appended layout rules for photographs. It added 22 illustrative images from the website project, with the same visual selection in both languages. Images appear on 70 pages in each language, including every product and IT service. The interactive comparison moved below Who We Serve on the home page. All screenshots and product captures still require separate approval.

## Verification of the content pass

- Run `npm run review:verify` from the repository root to check the generated files, page coverage, internal destinations, 94 legacy route mappings, examples, and product and service content. This command also compares the saved output to a fresh build.
- Compared the main content of all 80 English and 80 Arabic routes with the baseline. All 160 changed. The complete embedded stylesheet, including fonts, colors, and artwork, matched the baseline byte for byte.
- Opened both local files offline in Chromium. Checked headings, direction, language links, text rendering, and horizontal overflow at 320, 390, 768, and 1,440 pixels. All 640 combinations passed.
- Tested search, filters, the quality and settlement calculations, 72 product and service inquiry routes, the design-partner language switch, form validation, and draft downloads. All 40 downloaded HTML briefs printed on one page at the tested Chromium settings.
- Automated axe-core checks using the WCAG 2.0 and 2.1 A and AA rule tags found no violations on the 160 default page states. Keyboard and assistive technology testing with representative users remains a separate release check.

## Scope and approvals

Examples are illustrative. The six-week partnership and 90-day pilot are proposals. Product availability, market coverage, customer evidence, legal identity and terms, leadership, certifications, authorized contacts, and service commitments require company approval. Inquiry drafts stay on the reader’s device. This update is confined to the review edition and does not publish a production site.
