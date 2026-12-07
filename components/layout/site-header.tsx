"use client";

import Link from "next/link";
import { BrandWordmark } from "@/components/layout/brand-wordmark";
import { ShoppingBag } from "lucide-react";
import { useState } from "react";
import { navLinks, restaurant } from "@/data/restaurant";
import { useOrder } from "@/components/order/order-provider";
import { OrderSheet } from "@/components/order/order-sheet";

function resolveHref(href: string) {
  return href.startsWith("#") ? `/${href}` : href;
}

const navClass =
  "text-[13px] font-medium tracking-[0.04em] text-white/75 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--orange)]";

export function SiteHeader() {
  const [orderOpen, setOrderOpen] = useState(false);
  const { itemCount } = useOrder();

  return (
    <>
      <header className="border-b border-[var(--orange)]/70 bg-[#1a1410] text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 py-3 sm:gap-6 sm:px-6 sm:py-4 lg:px-8">
          <p className="max-w-[11rem] text-[11px] leading-snug text-white/75 sm:max-w-xs sm:text-sm sm:leading-relaxed">
            {restaurant.address.full}
          </p>

          <BrandWordmark />

          <div className="flex flex-col items-end gap-1 justify-self-end">
            {restaurant.phones.map((phone) => (
              <a
                key={phone.tel}
                href={phone.tel}
                className="text-[12px] font-medium tracking-wide text-white/85 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--orange)] sm:text-sm"
              >
                {phone.display}
              </a>
            ))}
          </div>
        </div>

        <nav
          className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-white/10 px-4 py-3 sm:gap-x-6 lg:gap-x-8"
          aria-label="Site"
        >
          {navLinks.map((link) => (
            <Link key={link.href} href={resolveHref(link.href)} className={navClass}>
              {link.label}
            </Link>
          ))}
        </nav>
      </header>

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
