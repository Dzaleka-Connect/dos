# Designing a service journey

Start with a task someone can finish. Use the same destination for a task in navigation, search and a guide. Keep background research in the encyclopedia or publications.

## Page patterns

| Need | Starting point | What to check |
| --- | --- | --- |
| Find a task | `commonTasks.ts`, `TaskLinks.astro` | Start labels with a verb. Use a real destination and check its filters. |
| Browse a collection | `CollectionHeader.astro`, `Pagination.astro` | Use one heading, an ordinary GET form and links that retain the search term. |
| Explain a process | `taskGuides.ts`, `guides/[slug].astro` | Give each step an action, the reason for it and a specific link. Include non-digital options where known. |
| Decide whether to visit | `ServiceDetail.astro`, `SummaryList.astro` | Show supplied conditions, flag missing details and offer a correction link. |
| Check a claim | Encyclopedia sources and corrections | Link the original record, identify the period it covers and keep dated corrections. |

Use the existing primary blue for links, slate for text and a white or pale background. Underline text links. Use one primary action per form. Keep interactive targets at least 44 CSS pixels tall where possible. Avoid turning every link into a card. Use the existing page feedback form and keep private information out of feedback.

## Keeping information accurate

1. Check the original provider notice. Confirm which location, service and dates it covers. When sources disagree, leave the disputed fact out and say what needs checking.
2. Record the provider, date and public evidence when a provider confirms details. A publication, edit or import date alone cannot establish confirmation. The staff page lists active services without a dated confirmation and those over 180 days old.
3. For guides, check the destination, responsible organisation, requirements, fees and any deadlines before changing the guide date. Explain the scope when a link leaves the site. The four newcomer editions are separate from the English task guides.
4. Check the rendered service page, search result and directory. The public site reads service data from the CMS. When the CMS replaces the contradictory 9 February 2024 health centre record, retire the temporary exception in `src/lib/content.ts` and its regression test. The archived news item has a separate correction.
5. Before release, try narrow and wide screens, keyboard navigation, JavaScript disabled and print. Test an empty result, a missing contact and a correction link. Never submit a test case to a real provider.

The [GOV.UK Service Standard](https://www.gov.uk/service-manual/service-standard/point-2-solve-a-whole-problem) informed the task structure. Dzaleka Online Services is community maintained.
