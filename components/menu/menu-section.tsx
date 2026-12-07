import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { menuItems } from "@/data/menu";
import { restaurant } from "@/data/restaurant";
import { formatPKR } from "@/lib/format";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { MenuItemAddButton } from "./menu-item-add-button";

const lowestPrice = Math.min(...menuItems.map((item) => item.price));

export function MenuSection() {
  return (
    <section id="menu" className="relative bg-[var(--cream)] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            className="max-w-xl"
            eyebrow="Our menu"
            title="Biryani & pulao — full Johar Town menu."
            description="Tap any dish for details, then add to your order list or request cash on delivery."
          />
          <div className="flex shrink-0 flex-wrap gap-3 border border-[var(--border)] bg-[var(--surface)] px-5 py-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
                Dishes
              </p>
              <p className="font-display text-2xl text-[var(--spice-brown)]">
                {menuItems.length}
              </p>
            </div>
            <div className="w-px bg-[var(--border)]" aria-hidden />
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
                From
              </p>
              <p className="font-display text-2xl text-[var(--chili)]">
                {formatPKR(lowestPrice)}
              </p>
            </div>
          </div>
        </div>

        <p className="mt-6 max-w-3xl text-sm text-[var(--muted)]">
          {restaurant.menuNote}
        </p>
        <p className="mt-3 max-w-3xl border-l-2 border-[var(--accent)] pl-4 text-sm leading-relaxed text-[var(--spice-brown)]">
          {restaurant.cateringNote}
        </p>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {menuItems.map((item) => (
            <li key={item.id}>
              <Link
                href={`/menu/${item.id}`}
                className="group flex h-full flex-col overflow-hidden border border-[var(--border)] bg-[var(--cream)] shadow-sm transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-[var(--spice-brown)]/30 hover:shadow-md"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[var(--surface)]">
                  {item.image ? (
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  ) : null}
                  <span className="absolute left-3 top-3 bg-[var(--charcoal)]/85 px-2.5 py-1 text-xs font-semibold text-[var(--cream)]">
                    {formatPKR(item.price)}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <h3 className="font-display text-xl text-[var(--spice-brown)] group-hover:text-[var(--chili)]">
                    {item.name}
                  </h3>
                  {item.nameUrdu ? (
                    <p
                      className="mt-0.5 text-sm text-[var(--muted)]"
                      lang="ur"
                      dir="rtl"
                    >
                      {item.nameUrdu}
                    </p>
                  ) : null}
                  <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-[var(--muted)]">
                    {item.description}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-[var(--spice-brown)]">
                      View dish
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                    <MenuItemAddButton itemId={item.id} itemName={item.name} />
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Button asChild size="lg">
            <Link href="/order">Order delivery (COD)</Link>
          </Button>
          <Button asChild variant="secondary" size="lg">
            <a href={restaurant.phone.tel}>Call to order</a>
          </Button>
        </div>
      </div>
    </section>
  );
}