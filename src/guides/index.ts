import type { ComponentType } from "react";

import { codesAndTextGuides } from "./codes-and-text";
import { codesLongTailGuides } from "./codes-long-tail";
import { conversionsAndMoneyGuides } from "./conversions-and-money";
import { healthHomeUnitsGuides } from "./health-home-units";
import { imageGuides } from "./images";
import { imagesEverydayGuides } from "./images-everyday";
import { imagesFixesGuides } from "./images-fixes";
import { imagesQuickFixesGuides } from "./images-quick-fixes";
import { imagesSizesGuides } from "./images-sizes";
import { imagesWebAndPrintGuides } from "./images-web-and-print";
import { MERGED_GUIDES } from "./merged";
import { moneyAndEverydayGuides } from "./money-and-everyday-sums";
import { moneyHealthHomeGuides } from "./money-health-home";
import { numberGuides } from "./numbers";
import { pdfGuides } from "./pdf";
import { pdfFormsAndPrintingGuides } from "./pdf-forms-and-printing";
import { pdfLongTailGuides } from "./pdf-long-tail";
import { pdfPagesAndPrintingGuides } from "./pdf-pages-and-printing";
import { pdfPrivacyAndReadingGuides } from "./pdf-privacy-and-reading";
import { percentagesAndLoansGuides } from "./percentages-and-loans";
import { checkToolUploads } from "./check-tool-uploads";
import { redactPdfProperly } from "./redact-pdf-properly";
import { savingsPaySchoolGuides } from "./savings-pay-school";
import { textAndDeveloperGuides } from "./text-and-developer";
import { textLongTailGuides } from "./text-long-tail";
import { textTidyingGuides } from "./text-tidying";
import { webAndTextGuides } from "./web-and-text";
import { webBasicsGuides } from "./web-basics";
import { webDataAndTimeGuides } from "./web-data-and-time";
import { webSitesAndSecurityGuides } from "./web-sites-and-security";
import { whyCalculationsGuides } from "./why-calculations";
import { whyPdfAndImagesGuides } from "./why-pdf-and-images";
import { whyTextAndDataGuides } from "./why-text-and-data";
import { whyUnitsGuides } from "./why-units";
import { whyWebAndCodesGuides } from "./why-web-and-codes";
import { workAndDocumentsGuides } from "./work-and-documents";
import { workLongTailGuides } from "./work-long-tail";

/** Headings on the guides index, in display order. */
export const GUIDE_TOPICS = [
  "PDF",
  "Images",
  "Calculations",
  "Codes, passwords & text",
  "Work & documents",
  "Web & developer",
] as const;

/**
 * Long-form guides. Each one explains a real task and links to the tools that
 * do it, so the articles and the tool pages point at each other.
 */
export interface Guide {
  slug: string;
  topic: (typeof GUIDE_TOPICS)[number];
  /** The H1 on the page. */
  title: string;
  /** Page title before the layout's brand suffix; scripts/check-titles.mjs checks the length. */
  seoTitle: string;
  description: string;
  /** Real dates, YYYY-MM-DD. `updated` changes only when the text does. */
  published: string;
  updated: string;
  /** Tool slugs the guide uses, shown as cards and linked back from those tools. */
  tools: string[];
  Body: ComponentType;
}

export const GUIDES: Guide[] = [
  redactPdfProperly,
  ...pdfGuides,
  ...imageGuides,
  ...numberGuides,
  ...codesAndTextGuides,
  ...pdfFormsAndPrintingGuides,
  ...imagesWebAndPrintGuides,
  ...moneyAndEverydayGuides,
  ...webAndTextGuides,
  ...pdfPrivacyAndReadingGuides,
  ...imagesEverydayGuides,
  ...moneyHealthHomeGuides,
  ...textAndDeveloperGuides,
  ...pdfPagesAndPrintingGuides,
  ...imagesQuickFixesGuides,
  ...conversionsAndMoneyGuides,
  ...textTidyingGuides,
  ...workAndDocumentsGuides,
  ...webBasicsGuides,
  ...pdfLongTailGuides,
  ...imagesSizesGuides,
  ...imagesFixesGuides,
  ...percentagesAndLoansGuides,
  ...savingsPaySchoolGuides,
  ...healthHomeUnitsGuides,
  ...textLongTailGuides,
  ...codesLongTailGuides,
  ...workLongTailGuides,
  ...webDataAndTimeGuides,
  ...webSitesAndSecurityGuides,
  checkToolUploads,
  ...whyPdfAndImagesGuides,
  ...whyCalculationsGuides,
  ...whyTextAndDataGuides,
  ...whyUnitsGuides,
  ...whyWebAndCodesGuides,
];

const bySlug = new Map(GUIDES.map((guide) => [guide.slug, guide]));

/**
 * Guides kept out of search engines: their pages say noindex, and the sitemap
 * and llms.txt leave them out. People can still open them and the site still
 * links to them. To bring one back, delete its line.
 */
export const HIDDEN_FROM_SEARCH = new Set([
  "apr-vs-interest-rate",
  "best-image-size-for-a-website",
  "camelcase-vs-snake-case",
  "count-words-in-a-pdf",
  "ctc-vs-in-hand-salary",
  "curly-quotes-to-straight-quotes",
  "currency-conversion-and-fees",
  "email-signature-image-size",
  "height-in-feet-and-centimetres",
  "how-long-should-a-cover-letter-be",
  "how-much-car-loan-can-i-afford",
  "how-much-house-deposit-do-i-need",
  "how-to-add-bookmarks-to-a-pdf",
  "how-to-convert-svg-to-png",
  "how-to-convert-word-to-pdf",
  "how-to-decode-a-jwt",
  "how-to-download-a-youtube-thumbnail",
  "how-to-make-a-round-profile-picture",
  "how-to-pick-colours-from-an-image",
  "how-to-remove-duplicate-lines",
  "how-to-sort-a-list-naturally",
  "how-to-watermark-a-pdf",
  "how-to-watermark-photos",
  "knots-to-mph-and-kmh",
  "kw-vs-kwh",
  "markup-vs-margin",
  "meta-description-length",
  "one-page-resume",
  "photo-to-black-and-white",
  "print-pdf-in-black-and-white",
  "product-photo-size-for-online-shops",
  "qr-code-for-a-restaurant-menu",
  "qr-code-for-google-reviews",
  "remove-blank-pages-from-a-pdf",
  "resume-vs-cv",
  "resume-with-no-experience",
  "reverse-pdf-page-order",
  "running-pace-and-speed",
  "structured-data-schema-basics",
  "troy-ounce-vs-ounce",
  "uk-take-home-pay-2026-27",
  "vcard-qr-code-for-business-cards",
  "weekly-vs-monthly-loan-payments",
  "what-does-lorem-ipsum-mean",
]);

for (const slug of HIDDEN_FROM_SEARCH) {
  if (!bySlug.has(slug)) throw new Error(`HIDDEN_FROM_SEARCH names a guide that does not exist: ${slug}`);
}

for (const [from, to] of Object.entries(MERGED_GUIDES)) {
  if (bySlug.has(from) || !bySlug.has(to)) throw new Error(`MERGED_GUIDES is out of date: ${from} -> ${to}`);
}

export const SEARCHABLE_GUIDES = GUIDES.filter((guide) => !HIDDEN_FROM_SEARCH.has(guide.slug));

export function getGuide(slug: string): Guide | undefined {
  return bySlug.get(slug);
}

export function guideHref(guide: Pick<Guide, "slug">): string {
  return `/guides/${guide.slug}`;
}

/** Guides that use a tool, for the link on that tool's page. */
export function guidesForTool(toolSlug: string): Guide[] {
  return GUIDES.filter((guide) => guide.tools.includes(toolSlug));
}
