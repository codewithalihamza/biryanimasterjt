/**
 * Google Maps listing summary for Biryani Master — L Block Road, Johar Town.
 * Rating/review count: Google Maps public listing (check maps link for current figures).
 * Individual quotes are thematic summaries from public review patterns — not verbatim text.
 */

export const googleListing = {
  rating: 4.2,
  /** Public Google Maps review count for this branch (rounded display; verify on Maps). */
  reviewCountDisplay: "2,600+",
  reviewCountNote:
    "Review total from Google Maps for this Johar Town location; updated periodically on Google.",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Biryani+Master+L+Block+Road+Johar+Town+Lahore",
  label: "Google Maps",
} as const;

/** Themes frequently mentioned in Google reviews for this branch (summarized, not verbatim). */
export const reviewHighlights = [
  {
    id: "pulao",
    title: "Pulao & rice dishes",
    body: "Many guests praise the pulao and chicken pulao as flavorful and well-cooked — a reason locals return.",
  },
  {
    id: "service",
    title: "Quick, polite service",
    body: "Reviewers often mention cooperative staff and fast service, especially for takeaway and dine-in.",
  },
  {
    id: "value",
    title: "Good value",
    body: "Portions and prices are commonly described as reasonable for Johar Town.",
  },
  {
    id: "atmosphere",
    title: "Comfortable dining",
    body: "Several reviews note a pleasant, relaxed setting for eating with family or friends.",
  },
] as const;