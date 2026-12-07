import Image from "next/image";
import { restaurant } from "@/data/restaurant";
import { SectionHeading } from "@/components/ui/section-heading";

export function BrandIntro() {
  return (
    <section id="about" className="bg-[var(--cream)] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="relative">
          <div className="relative aspect-[4/5] max-h-[34rem] w-full overflow-hidden">
            <Image
              src="/images/chicken-pulao.jpg"
              alt="Double chicken pulao on a plate with garnish"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
          <div className="absolute -bottom-6 -right-2 hidden w-48 border border-[var(--border)] bg-[var(--surface)] p-4 shadow-lg sm:block lg:-right-6">
            <p className="font-display text-xl leading-tight text-[var(--spice-brown)]">
              Double Chicken Pulao
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">
              ڈبل چکن پلاؤ · Rs. 470
            </p>
          </div>
        </div>

        <div>
          <SectionHeading
            eyebrow="About"
            title="Made for the Love of Biryani."
            description="Biryani Master is a Pakistani desi-food restaurant focused on fragrant biryani and pulao, charcoal BBQ, paratha rolls, karahi, and familiar sides — served with the warmth Lahore expects from a neighbourhood favourite."
          />
          <p className="mt-6 text-base leading-relaxed text-[var(--muted)]">
            Our Johar Town branch on L Block Road brings together the dishes
            guests come for most: layered chicken and beef biryani, malai and
            tikka variations, grills from the BBQ menu, and quick paratha rolls
            when you are on the move.
          </p>
          <p className="mt-4 text-base leading-relaxed text-[var(--muted)]">
            {restaurant.menuNote}
          </p>
        </div>
      </div>
    </section>
  );
}