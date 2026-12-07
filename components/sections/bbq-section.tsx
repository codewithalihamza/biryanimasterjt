import Image from "next/image";
import { bbqHighlights } from "@/data/bbq-highlights";
import { restaurant } from "@/data/restaurant";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";

export function BbqSection() {
  return (
    <section className="relative overflow-hidden bg-[var(--charcoal)] py-16 text-[var(--cream)] sm:py-20 lg:py-24">
      <div className="absolute inset-0 opacity-30">
        <Image
          src="/images/bbq-platter.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
          aria-hidden
        />
        <div className="absolute inset-0 bg-[var(--charcoal)]/88" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          dark
          eyebrow="From the grill"
          title="BBQ that hits the charcoal notes."
          description="Malai boti, Bihari boti, reshmi and gola kabab, and leg tikka — grilled favourites from the BBQ menu. Availability and portions may vary by branch."
        />

        <div className="mt-12 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-5">
          {bbqHighlights.map((item) => (
              <article
                key={item.id}
                className="group relative min-h-[17rem] overflow-hidden bg-[var(--charcoal)]"
              >
                <Image
                  src={item.image}
                  alt={`${item.name} — illustrative food photography`}
                  fill
                  sizes="(max-width: 1024px) 50vw, 20vw"
                  className="object-cover opacity-80 transition-opacity group-hover:opacity-95"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-black/10" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <h3 className="font-display text-xl">{item.name}</h3>
                  <p className="mt-1 text-sm text-[var(--accent)]">
                    {item.priceLabel}
                  </p>
                </div>
              </article>
            ))}
        </div>

        <div className="mt-10 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
          <Button asChild variant="primary">
            <a href="#menu">Browse full BBQ menu</a>
          </Button>
          <Button asChild variant="secondary" className="border-[var(--cream)]/20 bg-transparent text-[var(--cream)] hover:bg-white/5">
            <a href={restaurant.phone.tel}>Call for grill orders</a>
          </Button>
        </div>
      </div>
    </section>
  );
}