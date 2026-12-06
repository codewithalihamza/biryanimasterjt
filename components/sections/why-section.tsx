import { Clock, MapPin, UtensilsCrossed } from "lucide-react";
import { restaurant } from "@/data/restaurant";
import { SectionHeading } from "@/components/ui/section-heading";

const points = [
  {
    icon: UtensilsCrossed,
    title: "Food-first menu",
    body: "Biryani, pulao, BBQ, paratha rolls, karahi, sides, and drinks — built around Pakistani flavours guests expect from Biryani Master.",
  },
  {
    icon: MapPin,
    title: "Johar Town, Block L",
    body: "Conveniently on L Block Road for dine-in, pickup, and local delivery — confirm service options when you call.",
  },
  {
    icon: Clock,
    title: "Opens at 10:00 AM",
    body: restaurant.hours.closingNote,
  },
] as const;

export function WhySection() {
  return (
    <section className="border-y border-[var(--border)] bg-[var(--cream)] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          eyebrow="Why Biryani Master"
          title="Bold flavour, straightforward ordering."
          description="No invented awards or stories — just a focused menu, a clear Johar Town location, and a simple call-to-order experience."
        />
        <ul className="mt-12 grid gap-8 sm:grid-cols-3">
          {points.map((point) => (
            <li key={point.title} className="text-center sm:text-left">
              <point.icon
                className="mx-auto h-6 w-6 text-[var(--chili)] sm:mx-0"
                aria-hidden
              />
              <h3 className="mt-4 font-display text-xl text-[var(--spice-brown)]">
                {point.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                {point.body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}