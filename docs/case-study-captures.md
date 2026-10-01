# Case-study screenshots — September 2026

Captured on 30 September 2026 through the native Codex browser, using the existing signed-in product sessions. These are actual interface screenshots, not generated mockups. Original screenshot proportions are retained in the case studies; each image opens in a keyboard-accessible enlarged viewer.

## InvoiceBirds

Source: https://app.invoicebirds.com/en/dashboard

Folder: `public/images/projects/invoicebirds/current-2026/`

| File | Feature shown |
| --- | --- |
| dashboard.jpg | Business overview and document navigation |
| proposals.jpg | Proposal workspace |
| builder.jpg | New-invoice editor, document preview, checklist and design controls |
| invoices.jpg | Invoice management |
| collections.jpg | Collections workspace |
| expenses.jpg | Expense records |
| tax-reports.jpg | Tax report interface |
| received-invoices.jpg | Received electronic invoices |

The editor was opened for inspection; no document was saved or sent. The case study preserves the February–September 2025 engagement dates and separately identifies the September 2026 interface captures. Current interface features are not presented as quantified results from that engagement.

## Compass

Source: https://www.compasssolutions.ai/dashboard

Folder: `public/images/projects/compass/current-2026/`

| File | Feature shown |
| --- | --- |
| overview.jpg | Fleet dashboard |
| map.jpg | Live fleet map and vehicle context |
| alerts.jpg | Fleet alerts |
| maintenance.jpg | Maintenance planning |
| fuel.jpg | Fuel overview and estimated consumption |
| assistant-missions.jpg | Assistant missions interface |
| assistant-conversation.jpg | Assistant conversation interface |

The user explicitly authorized screenshots from the existing partner workspace after being informed that it contained driver names, plates and live locations. No operational records were changed, messages sent, or assistant missions launched. Dashboard counts are snapshots, not performance claims. Fuel estimates are described as estimates.

## Other case studies

Atlas, AutoAlly, EasyRHIS, Pulse, Cassandra, Remorquage and Fallen Throne reuse the existing project screenshots. FLEDEM retains an explicitly labelled illustrative visual and text-based descriptions of the contribution, rather than suggesting access to private customer screens.

`src/lib/case-image-dimensions.json` records the original dimensions of all 48 referenced case-study images. Page content is maintained in `src/lib/case-studies.ts`.

## Verification

- Production build and scoped ESLint checks pass.
- Every case-study image path exists and has recorded dimensions.
- All ten rendered case studies have one H1, their own canonical URL, project-specific social image, and Article/BreadcrumbList structured data.
- Enlarged images support Escape, restore focus to their trigger, and release the page scroll lock.
- Representative case-study, hire and work-gallery layouts were checked at a 390px viewport, including the four-result independent-project filter.
