import { ExternalLink, Star } from "lucide-react";
import { googleListing, reviewHighlights } from "@/data/google-reviews";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";

function Stars({ rating }: { rating: number }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${
            i < Math.floor(rating)
              ? "fill-[var(--accent)] text-[var(--accent)]"
              : i < rating
                ? "fill-[var(--accent)]/40 text-[var(--accent)]"
                : "text-[var(--border-strong)]"
          }`}
        />
      ))}
    </span>
  );
}

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="relative overflow-hidden bg-[var(--charcoal)] py-16 text-[var(--cream)] sm:py-20 lg:py-24"
    >
      <div
        className="pointer-events-none absolute -right-24 top-0 h-64 w-64 rounded-full bg-[var(--accent)]/10 blur-3xl"
        aria-hidden
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-start lg:gap-16">
          <div>
            <SectionHeading
              dark
              eyebrow="Guest trust"
              title="Loved on Google Maps."
              description="Johar Town guests have left thousands of reviews for Biryani Master on L Block Road. Here is what the listing reflects today."
            />

            <div className="mt-10 border border-white/10 bg-white/5 p-6 sm:p-8">
              <div className="flex flex-wrap items-end gap-4">
                <p className="font-display text-5xl leading-none text-[var(--accent)]">
                  {googleListing.rating.toFixed(1)}
                </p>
                <div>
                  <Stars rating={googleListing.rating} />
                  <p className="mt-2 text-sm text-[var(--cream)]/70">
                    {googleListing.reviewCountDisplay} reviews on{" "}
                    {googleListing.label}
                  </p>
                </div>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-[var(--cream)]/50">
                {googleListing.reviewCountNote}
              </p>
              <Button asChild size="lg" className="mt-6 w-full sm:w-auto">
                <a
                  href={googleListing.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Read reviews on Google
                  <ExternalLink className="h-4 w-4" aria-hidden />
                </a>
              </Button>
            </div>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2">
            {reviewHighlights.map((item, index) => (
              <li
                key={item.id}
                className="border border-white/10 bg-[var(--spice-brown)]/40 p-5 transition-colors hover:border-[var(--accent)]/40"
              >
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                  Top theme {index + 1}
                </span>
                <h3 className="mt-2 font-display text-xl text-[var(--cream)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--cream)]/75">
                  {item.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}