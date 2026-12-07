import Image from "next/image";
import {
  getMenuItem,
  signatureDishIds,
} from "@/data/menu";
import { formatPriceLabel } from "@/lib/format";
import { SectionHeading } from "@/components/ui/section-heading";

export function SignatureDishes() {
  const dishes = signatureDishIds
    .map((id) => getMenuItem(id))
    .filter(Boolean);

  return (
    <section className="bg-[var(--surface)] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Signatures"
          title="Dishes guests come back for."
          description="Highlighted biryani and pulao favourites with verified single and double portion prices. See the full menu or order cash on delivery."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {dishes.map((dish, index) => {
            if (!dish) return null;
            const featured = index === 0;
            return (
              <article
                key={dish.id}
                className={
                  featured
                    ? "group relative flex flex-col overflow-hidden bg-[var(--charcoal)] sm:col-span-2 xl:col-span-2 xl:row-span-2"
                    : "group relative flex flex-col overflow-hidden border border-[var(--border)] bg-[var(--cream)]"
                }
              >
                <div
                  className={
                    featured
                      ? "relative min-h-[18rem] flex-1 sm:min-h-[22rem]"
                      : "relative aspect-[5/4]"
                  }
                >
                  {dish.image ? (
                    <Image
                      src={dish.image}
                      alt={`${dish.name} — illustrative food photography`}
                      fill
                      sizes={
                        featured
                          ? "(max-width: 1280px) 100vw, 66vw"
                          : "(max-width: 1280px) 50vw, 33vw"
                      }
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-[var(--spice-brown)]/20" />
                  )}
                  <div
                    className={
                      featured
                        ? "absolute inset-0 bg-gradient-to-t from-[var(--charcoal)] via-[var(--charcoal)]/35 to-transparent"
                        : "absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent"
                    }
                  />
                </div>
                <div
                  className={
                    featured
                      ? "absolute inset-x-0 bottom-0 p-6 sm:p-8"
                      : "p-5"
                  }
                >
                  <h3
                    className={
                      featured
                        ? "font-display text-3xl text-[var(--cream)] sm:text-4xl"
                        : "font-display text-2xl text-[var(--spice-brown)]"
                    }
                  >
                    {dish.name}
                  </h3>
                  <p
                    className={
                      featured
                        ? "mt-2 max-w-lg text-sm leading-relaxed text-[var(--cream)]/75 sm:text-base"
                        : "mt-2 text-sm leading-relaxed text-[var(--muted)]"
                    }
                  >
                    {dish.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between gap-3">
                    <p
                      className={
                        featured
                          ? "font-semibold text-[var(--accent)]"
                          : "font-semibold text-[var(--chili)]"
                      }
                    >
                      {formatPriceLabel(
                        dish.price,
                        dish.priceMin,
                        dish.priceMax,
                      )}
                    </p>
                    <a
                      href="#menu"
                      className="text-xs font-semibold uppercase tracking-[0.16em] underline-offset-4 hover:underline"
                    >
                      View menu
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}