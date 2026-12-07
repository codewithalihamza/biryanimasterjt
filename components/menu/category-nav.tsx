"use client";

import { browseCategories } from "@/data/menu";
import { cn } from "@/lib/utils";

type CategoryTabsProps = {
  activeId: string;
  onChange: (id: string) => void;
};

export function CategoryTabs({ activeId, onChange }: CategoryTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="Menu categories"
      className="category-scroll sticky top-0 z-30 flex gap-1 overflow-x-auto border-b border-[#eee] bg-white px-3 py-2.5 shadow-[0_1px_0_rgba(0,0,0,0.04)] sm:px-6 lg:px-8"
    >
      {browseCategories.map((category) => {
        const isActive = activeId === category.id;
        return (
          <button
            key={category.id}
            type="button"
            role="tab"
            id={`tab-${category.id}`}
            aria-selected={isActive}
            aria-controls={`panel-${category.id}`}
            onClick={() => onChange(category.id)}
            className={cn(
              "shrink-0 whitespace-nowrap px-2.5 py-1.5 text-[13px] font-medium text-[var(--nav)] transition-colors hover:text-[var(--orange)] sm:px-3 sm:text-sm",
              isActive && "text-[var(--orange)]",
            )}
          >
            {category.label}
          </button>
        );
      })}
    </div>
  );
}
