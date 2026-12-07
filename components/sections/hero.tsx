"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Phone } from "lucide-react";
import { restaurant } from "@/data/restaurant";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

const heroSlides = [
  {
    src: "/images/hero-biryani.jpg",
    alt: "Chicken biryani in a clay pot — illustrative food photography",
  },
  {
    src: "/images/chicken-biryani.jpg",
    alt: "Biryani rice in a bowl — illustrative food photography",
  },
  {
    src: "/images/beef-biryani.jpg",
    alt: "Biryani on a plate — illustrative food photography",
  },
  {
    src: "/images/bbq-platter.jpg",
    alt: "Grilled platter — illustrative food photography",
  },
] as const;

export function Hero() {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % heroSlides.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  const showSlide = (next: number) => {
    setIndex((next + heroSlides.length) % heroSlides.length);
  };

  return (
    <section
      id="home"
      className="relative min-h-[min(58vh,32rem)] overflow-hidden bg-[var(--charcoal)]"
    >
      <div className="absolute inset-0">
        {heroSlides.map((slide, slideIndex) => (
          <Image
            key={slide.src}
            src={slide.src}
            alt={slideIndex === index ? slide.alt : ""}
            fill
            priority={slideIndex === 0}
            sizes="100vw"
            className={`object-cover object-[center_42%] transition-opacity duration-700 ${
              slideIndex === index ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a120c]/75 via-[#211a16]/25 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#211a16]/55 via-transparent to-transparent" />
      </div>

      <div className="absolute left-3 top-[28%] z-10 sm:left-5">
        <button
          type="button"
          onClick={() => showSlide(index - 1)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur-sm transition-colors hover:bg-black/55"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden />
        </button>
      </div>
      <div className="absolute right-3 top-[28%] z-10 sm:right-5">
        <button
          type="button"
          onClick={() => showSlide(index + 1)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur-sm transition-colors hover:bg-black/55"
          aria-label="Next slide"
        >
          <ChevronRight className="h-5 w-5" aria-hidden />
        </button>
      </div>
      <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {heroSlides.map((slide, slideIndex) => (
          <button
            key={slide.src}
            type="button"
            onClick={() => showSlide(slideIndex)}
            className={`h-2.5 w-2.5 rounded-full ${
              slideIndex === index ? "bg-white" : "bg-white/45"
            }`}
            aria-label={`Go to slide ${slideIndex + 1}`}
            aria-current={slideIndex === index ? "true" : undefined}
          />
        ))}
      </div>

      <div className="relative mx-auto flex min-h-[min(58vh,32rem)] max-w-7xl flex-col justify-end px-4 pb-16 pt-16 sm:px-6 sm:pb-16 lg:px-8">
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