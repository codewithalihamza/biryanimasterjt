import Image from "next/image";
import { MapPin, Phone } from "lucide-react";
import { navLinks, restaurant } from "@/data/restaurant";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--charcoal)] text-[var(--cream)]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.2fr_1fr_1fr] lg:px-8">
        <div>
          <Image
            src="/images/logo.png"
            alt="Biryani Master"
            width={140}
            height={56}
            className="mb-4 h-10 w-auto brightness-110"
          />
          <p className="max-w-sm text-sm leading-relaxed text-[var(--cream)]/70">
            Pakistani biryani, pulao, BBQ, rolls, and desi favourites —
            serving Johar Town, Lahore. Call to order for dine-in, takeaway, or
            delivery availability.
          </p>
        </div>
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
            Explore
          </p>
          <ul className="space-y-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-[var(--cream)]/75 transition-colors hover:text-[var(--cream)]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
            Visit & contact
          </p>
          <ul className="space-y-3 text-sm text-[var(--cream)]/75">
            <li className="flex gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
              <span>{restaurant.address.full}</span>
            </li>
            <li>
              <a
                href={restaurant.phone.tel}
                className="inline-flex items-center gap-2 transition-colors hover:text-[var(--cream)]"
              >
                <Phone className="h-4 w-4 text-[var(--accent)]" />
                {restaurant.phone.display}
              </a>
            </li>
            <li>
              <a
                href={restaurant.website}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 hover:text-[var(--cream)] hover:underline"
              >
                biryanimaster.pk
              </a>
              <span className="text-[var(--cream)]/50"> (brand website)</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-[var(--cream)]/50 sm:px-6">
        © Biryani Master · Johar Town, Lahore
      </div>
    </footer>
  );
}