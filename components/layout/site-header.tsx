"use client";

import Link from "next/link";
import { BrandWordmark } from "@/components/layout/brand-wordmark";
import { Menu, Phone, ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";
import { navLinks, restaurant } from "@/data/restaurant";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useOrder } from "@/components/order/order-provider";
import { OrderSheet } from "@/components/order/order-sheet";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [orderOpen, setOrderOpen] = useState(false);
  const { itemCount } = useOrder();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 transition-[background,box-shadow,border-color] duration-300",
          scrolled
            ? "border-b border-[var(--border)] bg-[var(--cream)]/95 shadow-sm backdrop-blur-md"
            : "border-b border-transparent bg-[var(--cream)]",
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <BrandWordmark onNavigate={() => setMobileOpen(false)} />

          <nav
            className="hidden items-center gap-8 lg:flex"
            aria-label="Primary"
          >
            {navLinks.map((link) =>
              link.href.startsWith("/") ? (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-[var(--spice-brown)]/85 transition-colors hover:text-[var(--chili)]"
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-[var(--spice-brown)]/85 transition-colors hover:text-[var(--chili)]"
                >
                  {link.label}
                </a>
              ),
            )}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setOrderOpen(true)}
              className="relative hidden items-center gap-2 rounded-sm border border-[var(--border-strong)] px-3 py-2 text-sm font-medium text-[var(--spice-brown)] hover:bg-[var(--surface)] sm:inline-flex"
              aria-label="Open order summary"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden />
              Order list
              {itemCount > 0 ? (
                <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center bg-[var(--chili)] px-1 text-[10px] font-bold text-white">
                  {itemCount}
                </span>
              ) : null}
            </button>
            <Button asChild className="hidden sm:inline-flex">
              <Link href="/order">
                <Phone className="h-4 w-4" aria-hidden />
                Order Now
              </Link>
            </Button>
            <button
              type="button"
              className="inline-flex items-center justify-center p-2 text-[var(--spice-brown)] lg:hidden"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-label="Open menu"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      <div
        className={cn(
          "fixed inset-0 z-50 lg:hidden",
          mobileOpen ? "pointer-events-auto" : "pointer-events-none",
        )}
      >
        <div
          className={cn(
            "absolute inset-0 bg-[var(--charcoal)]/50 transition-opacity",
            mobileOpen ? "opacity-100" : "opacity-0",
          )}
          onClick={() => setMobileOpen(false)}
        />
        <div
          className={cn(
            "absolute right-0 top-0 flex h-full w-[min(100%,20rem)] flex-col bg-[var(--cream)] px-6 py-6 shadow-xl transition-transform duration-300",
            mobileOpen ? "translate-x-0" : "translate-x-full",
          )}
        >
          <div className="mb-8 flex items-center justify-between">
            <span className="font-display text-lg text-[var(--spice-brown)]">
              Menu
            </span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="text-sm font-medium text-[var(--muted)]"
            >
              Close
            </button>
          </div>
          <nav className="flex flex-col gap-4" aria-label="Mobile">
            {navLinks.map((link) =>
              link.href.startsWith("/") ? (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-lg font-medium text-[var(--spice-brown)]"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-lg font-medium text-[var(--spice-brown)]"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </a>
              ),
            )}
          </nav>
          <div className="mt-auto flex flex-col gap-3 pt-8">
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setMobileOpen(false);
                setOrderOpen(true);
              }}
            >
              <ShoppingBag className="h-4 w-4" />
              Order list ({itemCount})
            </Button>
            <Button asChild>
              <Link href="/order">Delivery (COD)</Link>
            </Button>
          </div>
        </div>
      </div>

      <OrderSheet open={orderOpen} onClose={() => setOrderOpen(false)} />
    </>
  );
}