"use client";

import Image from "next/image";
import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { galleryImages } from "@/data/gallery";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/section-heading";

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const active = activeIndex !== null ? galleryImages[activeIndex] : null;

  return (
    <section id="gallery" className="bg-[var(--surface)] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Gallery"
          title="Flavour in focus."
          description="Illustrative Pakistani food photography for appetite and atmosphere. Replace with branch photography when available."
        />

        <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-4 sm:auto-rows-[10rem]">
          {galleryImages.map((image, index) => (
            <button
              key={image.src}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={cn(
                "group relative overflow-hidden text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]",
                image.aspect === "tall" && "sm:row-span-2",
                image.aspect === "wide" && "sm:col-span-2",
                index === 0 ? "min-h-[16rem] sm:min-h-[20rem]" : "min-h-[12rem]",
              )}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 640px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-white/90">
                  {image.caption}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <Dialog.Root
        open={activeIndex !== null}
        onOpenChange={(open) => !open && setActiveIndex(null)}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-[var(--charcoal)]/90" />
          <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[min(100%-1.5rem,56rem)] -translate-x-1/2 -translate-y-1/2 focus:outline-none">
            {active ? (
              <>
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                  <Image
                    src={active.src}
                    alt={active.alt}
                    fill
                    className="object-contain"
                    sizes="56rem"
                  />
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      className="absolute right-3 top-3 rounded-sm bg-black/50 p-2 text-white hover:bg-black/70"
                      aria-label="Close gallery"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </Dialog.Close>
                </div>
                <p className="mt-3 text-center text-sm text-[var(--cream)]/80">
                  {active.alt}
                </p>
              </>
            ) : null}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}