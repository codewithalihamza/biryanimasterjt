"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Plus } from "lucide-react";
import {
  menuCategories,
  menuItems,
  type MenuCategoryId,
  type MenuItem,
} from "@/data/menu";
import { restaurant } from "@/data/restaurant";
import { formatPriceLabel } from "@/lib/format";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/section-heading";
import { useOrder } from "@/components/order/order-provider";
import { DishDialog } from "./dish-dialog";

export function MenuSection() {
  const [activeCategory, setActiveCategory] =
    useState<MenuCategoryId>("biryani-pulao");
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const { addItem } = useOrder();

  const filteredItems = useMemo(
    () => menuItems.filter((item) => item.category === activeCategory),
    [activeCategory],
  );

  const activeMeta = menuCategories.find((c) => c.id === activeCategory);

  const openDish = (item: MenuItem) => {
    setSelectedItem(item);
    setDialogOpen(true);
  };

  return (
    <section id="menu" className="bg-[var(--cream)] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our menu"
          title="Explore biryani, BBQ, and desi favourites."
          description="Filter by category, add items to your order list, then request cash on delivery or call Biryani Master Johar Town to confirm your order."
        />
        <p className="mt-4 max-w-3xl text-sm text-[var(--muted)]">
          {restaurant.menuNote}
        </p>
        {activeCategory === "biryani-pulao" ? (
          <p className="mt-3 max-w-3xl border-l-2 border-[var(--accent)] pl-4 text-sm leading-relaxed text-[var(--spice-brown)]">
            {restaurant.cateringNote}
          </p>
        ) : null}

        <div className="mt-10 flex gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {menuCategories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setActiveCategory(category.id)}
              className={cn(
                "shrink-0 border px-4 py-2.5 text-sm font-medium transition-colors",
                activeCategory === category.id
                  ? "border-[var(--spice-brown)] bg-[var(--spice-brown)] text-[var(--cream)]"
                  : "border-[var(--border-strong)] bg-transparent text-[var(--spice-brown)] hover:bg-[var(--surface)]",
              )}
            >
              {category.label}
            </button>
          ))}
        </div>

        {activeMeta ? (
          <p className="mt-6 text-sm text-[var(--muted)]">{activeMeta.description}</p>
        ) : null}

        <ul className="mt-8 divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {filteredItems.map((item) => (
            <li key={item.id}>
              <div className="grid gap-4 py-5 sm:grid-cols-[5.5rem_1fr_auto] sm:items-center sm:gap-6">
                <button
                  type="button"
                  onClick={() => openDish(item)}
                  className="relative hidden aspect-square w-full overflow-hidden sm:block"
                  aria-label={`View details for ${item.name}`}
                >
                  {item.image ? (
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      sizes="88px"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-[var(--surface)] text-[10px] uppercase tracking-widest text-[var(--muted)]">
                      {activeMeta?.label.split(" ")[0]}
                    </div>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => openDish(item)}
                  className="text-left"
                >
                  <h3 className="font-display text-xl text-[var(--spice-brown)]">
                    {item.name}
                  </h3>
                  {item.nameUrdu ? (
                    <p
                      className="mt-0.5 text-sm text-[var(--muted)]"
                      lang="ur"
                      dir="rtl"
                    >
                      {item.nameUrdu}
                    </p>
                  ) : null}
                  <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">
                    {item.description}
                  </p>
                  <p className="mt-2 font-semibold text-[var(--chili)] sm:hidden">
                    {formatPriceLabel(item.price, item.priceMin, item.priceMax)}
                  </p>
                </button>

                <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end sm:justify-center">
                  <p className="hidden font-semibold text-[var(--chili)] sm:block">
                    {formatPriceLabel(item.price, item.priceMin, item.priceMax)}
                  </p>
                  <button
                    type="button"
                    onClick={() => addItem(item.id)}
                    className="inline-flex items-center gap-2 border border-[var(--border-strong)] px-3 py-2 text-xs font-semibold uppercase tracking-wide text-[var(--spice-brown)] transition-colors hover:border-[var(--spice-brown)] hover:bg-[var(--surface)]"
                    aria-label={`Add ${item.name} to order list`}
                  >
                    <Plus className="h-4 w-4" />
                    Add
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <DishDialog
        item={selectedItem}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
      />
    </section>
  );
}