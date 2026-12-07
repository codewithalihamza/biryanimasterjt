"use client";

import Link from "next/link";
import { BrandWordmark } from "@/components/layout/brand-wordmark";
import { Menu, Phone, ShoppingBag, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navLinks, restaurant } from "@/data/restaurant";
import { cn } from "@/lib/utils";
import { useOrder } from "@/components/order/order-provider";
import { OrderSheet } from "@/components/order/order-sheet";

function resolveHref(href: string) {
  return href.startsWith("#") ? `/${href}` : href;
}

const navClass =
  "text-[13px] font-medium tracking-[0.04em] text-white/75 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--orange)]";

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [orderOpen, setOrderOpen] = useState(false);
  const { itemCount } = useOrder();

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[var(--orange)]/70 bg-[#1a1410] text-white">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative flex h-[5.75rem] items-center justify-center sm:h-28">
            <button
              type="button"
              className="absolute left-0 inline-flex h-9 w-9 items-center justify-center text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--orange)] lg:hidden"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-controls="site-menu"
              aria-label="Open site menu"
            >
              <Menu className="h-5 w-5" />
            </button>

            <BrandWordmark className="relative z-10" />

            <div className="absolute right-0 flex items-center gap-2 sm:gap-3">
              <div className="hidden items-center gap-3 xl:flex">
                {restaurant.phones.map((phone, index) => (
                  <a
                    key={phone.tel}
                    href={phone.tel}
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium tracking-wide text-white/80 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--orange)]"
                  >
                    {index === 0 ? (
                      <Phone className="h-3.5 w-3.5 text-[var(--orange)]" aria-hidden />
                    ) : null}
                    {phone.display}
                  </a>
                ))}
              </div>

              <a
                href={restaurant.phone.tel}
                className="inline-flex h-9 items-center gap-1.5 bg-[var(--orange)] px-3 text-xs font-semibold tracking-wide text-[#1b1b1b] transition-colors hover:bg-[var(--orange-deep)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white xl:hidden"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden />
                <span className="hidden sm:inline">Call</span>
                <span className="sr-only sm:hidden">Call {restaurant.phone.display}</span>
              </a>
            </div>
          </div>

          <nav
            className="hidden items-center justify-center gap-6 border-t border-white/10 py-3 xl:gap-8 lg:flex"
            aria-label="Site"
          >
            {navLinks.map((link) => (
              <Link key={link.href} href={resolveHref(link.href)} className={navClass}>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <div
        id="site-menu"
        className={cn(
          "fixed inset-0 z-50 lg:hidden",
          mobileOpen ? "pointer-events-auto" : "pointer-events-none",
        )}
        hidden={!mobileOpen}
      >
        <div
          className={cn(
            "absolute inset-0 bg-black/55 transition-opacity",
            mobileOpen ? "opacity-100" : "opacity-0",
          )}
          onClick={() => setMobileOpen(false)}
        />
        <div
          className={cn(
            "absolute right-0 top-0 flex h-full w-[min(100%,22rem)] flex-col bg-[#14100d] px-6 py-6 text-white shadow-2xl transition-transform duration-300",
            mobileOpen ? "translate-x-0" : "translate-x-full",
          )}
        >
          <div className="mb-10 flex items-center justify-between border-b border-white/10 pb-5">
            <span className="font-display text-2xl tracking-tight">Biryani Master</span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-9 w-9 items-center justify-center text-white/80 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--orange)]"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="flex flex-col" aria-label="Site">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={resolveHref(link.href)}
                className="border-b border-white/10 py-3.5 font-display text-[1.65rem] leading-none text-white/90 transition-colors hover:text-[var(--orange)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--orange)]"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-auto flex flex-col gap-3 border-t border-white/10 pt-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--orange)]">
              Call to order
            </p>
            {restaurant.phones.map((phone) => (
              <a
                key={phone.tel}
                href={phone.tel}
                className="inline-flex items-center gap-2 text-sm font-medium text-white/85 transition-colors hover:text-white"
              >
                <Phone className="h-4 w-4 text-[var(--orange)]" />
                {phone.display}
              </a>
            ))}
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setOrderOpen(true)}
        className="fixed bottom-5 right-4 z-40 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--orange)] text-[var(--ink)] shadow-[0_8px_24px_rgba(241,134,51,0.45)] transition-transform hover:scale-105 sm:right-6"
        aria-label={
          itemCount > 0
            ? `Open order list, ${itemCount} ${itemCount === 1 ? "item" : "items"}`
            : "Open order list"
        }
      >
        <ShoppingBag className="h-7 w-7" aria-hidden />
        <span className="absolute -right-1 -top-1 flex h-6 min-w-6 items-center justify-center rounded-full bg-black px-1 text-xs font-bold text-white">
          {itemCount}
        </span>
      </button>

      <OrderSheet open={orderOpen} onClose={() => setOrderOpen(false)} />
    </>
  );
}
