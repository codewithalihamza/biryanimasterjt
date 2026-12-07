"use client";

import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { restaurant } from "@/data/restaurant";
import { formatPKR } from "@/lib/format";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useOrder } from "./order-provider";

type OrderSheetProps = {
  open: boolean;
  onClose: () => void;
};

export function OrderSheet({ open, onClose }: OrderSheetProps) {
  const { resolvedLines, setQuantity, removeItem, clear, total, orderSummaryText } =
    useOrder();

  return (
    <>
      <div
        className={cn(
          "fixed inset-0 z-50 bg-[var(--charcoal)]/60 backdrop-blur-[2px] transition-opacity",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        aria-hidden={!open}
        onClick={onClose}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Your order"
        className={cn(
          "fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-[var(--border)] bg-[var(--cream)] shadow-2xl transition-transform duration-300 ease-out",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex items-center justify-between border-b border-[var(--border)] px-6 py-5">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-[var(--chili)]" aria-hidden />
            <h2 className="font-display text-xl text-[var(--spice-brown)]">
              Your order
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-sm p-2 text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--spice-brown)]"
            aria-label="Close order panel"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {resolvedLines.length === 0 ? (
            <p className="text-sm leading-relaxed text-[var(--muted)]">
              Add dishes from the menu. When you are ready, call Biryani Master
              with your list — we will confirm portions and the final total.
            </p>
          ) : (
            <ul className="space-y-4">
              {resolvedLines.map((line) => (
                <li
                  key={line.item.id}
                  className="border-b border-[var(--border)] pb-4 last:border-0"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold text-[var(--spice-brown)]">
                        {line.item.name}
                      </p>
                      {line.priceNote ? (
                        <p className="mt-1 text-xs text-[var(--muted)]">
                          {line.priceNote}
                        </p>
                      ) : null}
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(line.item.id)}
                      className="text-[var(--muted)] hover:text-[var(--chili)]"
                      aria-label={`Remove ${line.item.name}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center border border-[var(--border-strong)]">
                      <button
                        type="button"
                        className="px-2.5 py-1.5 hover:bg-[var(--surface)]"
                        onClick={() =>
                          setQuantity(line.item.id, line.quantity - 1)
                        }
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="min-w-8 text-center text-sm font-medium">
                        {line.quantity}
                      </span>
                      <button
                        type="button"
                        className="px-2.5 py-1.5 hover:bg-[var(--surface)]"
                        onClick={() =>
                          setQuantity(line.item.id, line.quantity + 1)
                        }
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="text-sm font-semibold text-[var(--spice-brown)]">
                      {line.lineTotal !== null
                        ? formatPKR(line.lineTotal)
                        : "Confirm on call"}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-[var(--border)] px-6 py-5">
          <div className="mb-4 flex items-center justify-between text-sm">
            <span className="text-[var(--muted)]">Estimated subtotal</span>
            <span className="font-display text-lg text-[var(--spice-brown)]">
              {resolvedLines.length > 0 ? formatPKR(total) : "—"}
            </span>
          </div>
          <p className="mb-4 text-xs leading-relaxed text-[var(--muted)]">
            Delivery requests use cash on delivery only. The restaurant will
            call to confirm your address and timing before dispatch.
          </p>
          <div className="flex flex-col gap-2">
            {resolvedLines.length > 0 ? (
              <Button asChild size="lg" className="w-full">
                <Link href="/order" onClick={onClose}>
                  Proceed to delivery (COD)
                </Link>
              </Button>
            ) : null}
            <Button asChild size="lg" variant={resolvedLines.length > 0 ? "secondary" : "primary"} className="w-full">
              <a href={restaurant.phone.tel}>Call to place order</a>
            </Button>
            {orderSummaryText ? (
              <Button
                type="button"
                variant="secondary"
                className="w-full"
                onClick={() => {
                  void navigator.clipboard?.writeText(orderSummaryText);
                }}
              >
                Copy order message
              </Button>
            ) : null}
            {resolvedLines.length > 0 ? (
              <Button
                type="button"
                variant="ghost"
                className="w-full text-[var(--muted)]"
                onClick={clear}
              >
                Clear order
              </Button>
            ) : null}
          </div>
        </div>
      </aside>
    </>
  );
}