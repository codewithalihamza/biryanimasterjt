"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Phone } from "lucide-react";
import { restaurant } from "@/data/restaurant";
import { Button } from "@/components/ui/button";

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative min-h-[min(92vh,56rem)] overflow-hidden bg-[var(--charcoal)]"
    >
      <div className="absolute inset-0">
        <Image
          src="/images/hero-biryani.jpg"
          alt="Aromatic chicken biryani in a traditional serving pot — illustrative food photography"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_42%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a120c]/92 via-[#211a16]/72 to-[#211a16]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#211a16]/80 via-transparent to-[#211a16]/30" />
      </div>

      <div className="relative mx-auto flex min-h-[min(92vh,56rem)] max-w-7xl flex-col justify-end px-4 pb-16 pt-28 sm:px-6 sm:pb-20 lg:px-8 lg:pb-24">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
            Johar Town · Lahore
          </p>
          <h1 className="font-display text-[clamp(2.5rem,6vw,4.25rem)] leading-[1.02] text-[var(--cream)]">
            Every Grain
            <br />
            Tells a Story.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--cream)]/80 sm:text-lg">
            From aromatic biryani to sizzling BBQ, discover the flavours that
            bring every meal to life at Biryani Master, Block L Johar Town.
          </p>
          <motion.div
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <Button asChild size="lg">
              <a href="#menu">Explore Menu</a>
            </Button>
            <Button asChild size="lg" variant="secondary" className="border-[var(--cream)]/25 bg-[var(--cream)]/5 text-[var(--cream)] hover:bg-[var(--cream)]/10">
              <a href={restaurant.phone.tel}>
                <Phone className="h-4 w-4" />
                Call to Order
              </a>
            </Button>
          </motion.div>
        </motion.div>

        <div className="mt-10 flex gap-8 border-t border-white/10 pt-6 text-[var(--cream)]/70 sm:mt-14">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
          >
            <p className="text-xs uppercase tracking-widest">Opens</p>
            <p className="mt-1 font-display text-lg text-[var(--cream)]">
              {restaurant.hours.opensAt}
            </p>
          </motion.div>
          <motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
          >
            <p className="text-xs uppercase tracking-widest">Specialties</p>
            <p className="mt-1 text-sm">Biryani · BBQ · Rolls</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}