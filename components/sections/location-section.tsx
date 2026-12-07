import { Clock, MapPin, Phone } from "lucide-react";
import { restaurant } from "@/data/restaurant";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";

export function LocationSection() {
  return (
    <section id="contact" className="bg-[var(--surface)] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <SectionHeading
              eyebrow="Visit us"
              title="Find Biryani Master in Johar Town."
              description="L Block Road, Block L — call ahead for orders, timings, and delivery availability for this branch."
            />
            <ul className="mt-8 space-y-5">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[var(--chili)]" />
                <div>
                  <p className="font-semibold text-[var(--spice-brown)]">
                    Address
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">
                    {restaurant.address.full}
                  </p>
                </div>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[var(--chili)]" />
                <div>
                  <p className="font-semibold text-[var(--spice-brown)]">
                    Phone
                  </p>
                  <div className="mt-1 flex flex-col gap-1 text-sm text-[var(--muted)]">
                    {restaurant.phones.map((phone) => (
                      <a
                        key={phone.tel}
                        href={phone.tel}
                        className="underline-offset-4 hover:text-[var(--spice-brown)] hover:underline"
                      >
                        {phone.display}
                      </a>
                    ))}
                  </div>
                </div>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[var(--chili)]" />
                <div>
                  <p className="font-semibold text-[var(--spice-brown)]">
                    Hours
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">
                    {restaurant.hours.closingNote}
                  </p>
                </div>
              </li>
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild>
                <a
                  href={restaurant.maps.search}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get directions
                </a>
              </Button>
              <Button asChild variant="secondary">
                <a href={restaurant.phone.tel}>Call restaurant</a>
              </Button>
            </div>
          </div>

          <div className="min-h-[22rem] border border-[var(--border-strong)] bg-[var(--cream)]">
            <iframe
              title="Biryani Master Johar Town on Google Maps"
              src={restaurant.maps.embed}
              className="h-full min-h-[22rem] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}