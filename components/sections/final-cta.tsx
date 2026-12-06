import Image from "next/image";
import { restaurant } from "@/data/restaurant";
import { Button } from "@/components/ui/button";

export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-[var(--spice-brown)] py-16 sm:py-20">
      <div className="absolute inset-0 opacity-25">
        <Image
          src="/images/chicken-biryani.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
          aria-hidden
        />
        <div className="absolute inset-0 bg-[var(--spice-brown)]/85" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="font-display text-[clamp(2rem,5vw,3.25rem)] leading-tight text-[var(--cream)]">
          Your Next Biryani Craving Starts Here.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base text-[var(--cream)]/75">
          Browse the menu, build your order list, and call Biryani Master Johar
          Town — we will confirm portions and your total.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild size="lg">
            <a href="#menu">Explore Menu</a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="secondary"
            className="border-[var(--cream)]/25 bg-[var(--cream)]/10 text-[var(--cream)] hover:bg-[var(--cream)]/15"
          >
            <a href={restaurant.phone.tel}>Call Biryani Master</a>
          </Button>
        </div>
      </div>
    </section>
  );
}