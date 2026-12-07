"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Image from "next/image";
import { X } from "lucide-react";
import type { MenuItem } from "@/data/menu";
import { restaurant } from "@/data/restaurant";
import { formatPriceLabel } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { useOrder } from "@/components/order/order-provider";

type DishDialogProps = {
  item: MenuItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function DishDialog({ item, open, onOpenChange }: DishDialogProps) {
  const { addItem } = useOrder();

  if (!item) return null;

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-[var(--charcoal)]/65" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 max-h-[90vh] w-[min(100%-2rem,32rem)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto border border-[var(--border)] bg-[var(--cream)] shadow-2xl focus:outline-none">
          {item.image ? (
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={item.image}
                alt={`${item.name} — illustrative food photography`}
                fill
                className="object-cover"
                sizes="32rem"
              />
            </div>
          ) : null}
          <div className="p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <Dialog.Title className="font-display text-2xl text-[var(--spice-brown)]">
                  {item.name}
                </Dialog.Title>
                {item.nameUrdu ? (
                  <p className="mt-1 text-sm text-[var(--muted)]" lang="ur" dir="rtl">
                    {item.nameUrdu}
                  </p>
                ) : null}
              </div>
              <Dialog.Close asChild>
                <button
                  type="button"
                  className="rounded-sm p-1 text-[var(--muted)] hover:text-[var(--spice-brown)]"
                  aria-label="Close"
                >
                  <X className="h-5 w-5" />
                </button>
              </Dialog.Close>
            </div>
            <Dialog.Description className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
              {item.description}
            </Dialog.Description>
            <p className="mt-4 text-lg font-semibold text-[var(--chili)]">
              {formatPriceLabel(item.price, item.priceMin, item.priceMax)}
            </p>
            {item.hasVariants ? (
              <p className="mt-2 text-xs text-[var(--muted)]">
                Multiple portion sizes may be available. Please confirm your
                preferred size when ordering.
              </p>
            ) : null}
            <div className="mt-6 flex flex-col gap-2 sm:flex-row">
              <Button
                type="button"
                className="flex-1"
                onClick={() => {
                  addItem(item.id);
                  onOpenChange(false);
                }}
              >
                Add to order list
              </Button>
              <Button asChild variant="secondary" className="flex-1">
                <a href={restaurant.phone.tel}>Call to order</a>
              </Button>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}