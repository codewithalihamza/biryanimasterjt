"use client";

import Link from "next/link";
import { BrandWordmark } from "@/components/layout/brand-wordmark";
import { Menu, Phone, ShoppingBag, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navLinks, restaurant } from "@/data/restaurant";
import { cn } from "@/lib/utils";
import { useOrder } from "@/components/order/order-provider";
import { OrderSheet } from "@/components/order/order-sheet";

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

  return (
    <>
      <header className="relative bg-[var(--orange)]">
        <div className="mx-auto grid min-h-[5.75rem] grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 py-3 sm:min-h-[6.5rem] sm:px-6">
          <div className="flex flex-col justify-self-start gap-0.5">
            {restaurant.phones.map((phone, index) => (
              <a
                key={phone.tel}
                href={phone.tel}
                className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--ink)] sm:text-sm"
              >
                {index === 0 ? (
                  <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden />
                ) : (
                  <span className="inline-block w-3.5" aria-hidden />
                )}
                {phone.display}
              </a>
            ))}
          </div>

          <BrandWordmark className="justify-self-center" />

          <button
            type="button"
            className="inline-flex items-center justify-self-end gap-2 p-2 text-[var(--ink)]"
            onClick={() => setMobileOpen(true)}
            aria-expanded={mobileOpen}
            aria-label="Open site menu"
          >
            <Menu className="h-6 w-6" />
            <span className="hidden text-sm font-semibold sm:inline">Menu</span>
          </button>
        </div>
      </header>

      <div
        className={cn(
          "fixed inset-0 z-50",
          mobileOpen ? "pointer-events-auto" : "pointer-events-none",
        )}
      >
        <div
          className={cn(
            "absolute inset-0 bg-black/40 transition-opacity",
            mobileOpen ? "opacity-100" : "opacity-0",
          )}
          onClick={() => setMobileOpen(false)}
        />
        <div
          className={cn(
            "absolute right-0 top-0 flex h-full w-[min(100%,20rem)] flex-col bg-white px-6 py-6 shadow-xl transition-transform duration-300",
            mobileOpen ? "translate-x-0" : "translate-x-full",
          )}
        >
          <div className="mb-8 flex items-center justify-between">
            <span className="font-display text-xl text-[var(--ink)]">Biryani Master</span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center gap-1 text-sm font-medium text-[var(--muted)]"
              aria-label="Close menu"
            >
              <X className="h-4 w-4" />
              Close
            </button>
          </div>
          <nav className="flex flex-col gap-4" aria-label="Site">
            {navLinks.map((link) =>
              link.href.startsWith("/") ? (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-lg font-medium text-[var(--ink)]"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-lg font-medium text-[var(--ink)]"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </a>
              ),
            )}
          </nav>
          <div className="mt-auto flex flex-col gap-3 pt-8">
            {restaurant.phones.map((phone) => (
              <a
                key={phone.tel}
                href={phone.tel}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--ink)]"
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
