"use client";

import { Plus } from "lucide-react";
import { useOrder } from "@/components/order/order-provider";
import { cn } from "@/lib/utils";

type MenuItemAddButtonProps = {
  itemId: string;
  itemName: string;
  variant?: "card" | "detail";
  className?: string;
};

export function MenuItemAddButton({
  itemId,
  itemName,
  variant = "card",
  className,
}: MenuItemAddButtonProps) {
  const { addItem } = useOrder();

  if (variant === "detail") {
    return (
      <button
        type="button"
        onClick={() => addItem(itemId)}
        className={cn(
          "inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--orange)] px-6 py-3.5 text-sm font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--orange-deep)] sm:w-auto",
          className,
        )}
      >
        <Plus className="h-5 w-5" aria-hidden />
        Add to order list
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        addItem(itemId);
      }}
      className={cn(
        "inline-flex items-center justify-center gap-1.5 rounded-full bg-[var(--orange)] px-5 py-2 text-sm font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--orange-deep)]",
        className,
      )}
      aria-label={`Add ${itemName} to order list`}
    >
      <Plus className="h-3.5 w-3.5" aria-hidden />
      Add
    </button>
  );
}