"use client";

import { CategoryTabs } from "@/components/menu/category-nav";
import { MenuItemAddButton } from "@/components/menu/menu-item-add-button";
import { bbqHighlights } from "@/data/bbq-highlights";
import { browseCategories, drinkItems, menuItems } from "@/data/menu";
import { restaurant } from "@/data/restaurant";
import { formatPKR } from "@/lib/format";
import { Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export function MenuSection() {
  const [activeId, setActiveId] = useState(browseCategories[0].id);
  const category =
    browseCategories.find((item) => item.id === activeId) ?? browseCategories[0];
  const isMenu = category.id === "biryani-pulao";

  return (
    <section id="menu" className="bg-white">
      <CategoryTabs activeId={category.id} onChange={setActiveId} />

      <div
        role="tabpanel"
        id={`panel-${category.id}`}
        aria-labelledby={`tab-${category.id}`}
      >
        <div className="bg-[var(--orange)] px-4 py-3.5 sm:py-4">
          <h2 className="text-center font-display text-[1.65rem] leading-none text-[var(--ink)] sm:text-[1.85rem]">
            {category.label}
          </h2>
        </div>

        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
          <p className="mx-auto max-w-2xl text-center text-sm leading-relaxed text-[var(--muted)] sm:text-base">
            {category.summary}
          </p>

          {isMenu ? (
            <>
              <ul className="mt-8 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
                {menuItems.map((item) => (
                  <li key={item.id}>
                    <article className="flex h-full flex-col overflow-hidden rounded-[25px] border-2 border-white bg-white shadow-[0_0_19px_-7px_rgba(0,0,0,0.45)]">
                      <Link href={`/menu/${item.id}`} className="group block">
                        <div className="relative aspect-square overflow-hidden bg-[var(--surface)]">
                          {item.image ? (
                            <Image
                              src={item.image}
                              alt={item.name}
                              fill
                              sizes="(max-width: 640px) 50vw, (max-width: 1280px) 33vw, 25vw"
                              className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                            />
                          ) : null}
                        </div>
                        <div className="px-3 pt-3 text-center">
                          <h3 className="text-sm font-semibold leading-snug text-black">
                            {item.name}
                          </h3>
                          {item.nameUrdu ? (
                            <p
                              className="mt-0.5 text-xs text-[var(--muted)]"
                              lang="ur"
                              dir="rtl"
                            >
                              {item.nameUrdu}
                            </p>
                          ) : null}
                          <p className="mt-1.5 text-base font-semibold text-[var(--orange)]">
                            {formatPKR(item.price)}
                          </p>
                        </div>
                      </Link>
                      <div className="mt-auto flex justify-center px-3 pb-4 pt-3">
                        <MenuItemAddButton
                          itemId={item.id}
                          itemName={item.name}
                        />
                      </div>
                    </article>
                  </li>
                ))}
              </ul>
              <p className="mx-auto mt-6 max-w-2xl text-center text-xs text-[var(--muted)]">
                {restaurant.menuNote}
              </p>
            </>
          ) : (
            <div className="mx-auto mt-8 max-w-5xl">
              {category.id === "drinks" ? (
                <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5">
                  {drinkItems.map((drink) => (
                    <li
                      key={drink.id}
                      className="overflow-hidden rounded-[25px] border-2 border-white bg-white shadow-[0_0_19px_-7px_rgba(0,0,0,0.45)]"
                    >
                      <div className="relative aspect-square bg-[var(--surface)]">
                        <Image
                          src={drink.image}
                          alt={drink.imageAlt}
                          fill
                          sizes="(max-width: 640px) 50vw, 320px"
                          className="object-cover"
                        />
                      </div>
                      <div className="px-3 py-4 text-center">
                        <h3 className="text-base font-semibold text-black">
                          {drink.name}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-[var(--orange)]">
                          {drink.priceLabel}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : null}

              {category.image ? (
                <div className="relative aspect-[16/9] overflow-hidden rounded-[25px] shadow-[0_0_19px_-7px_rgba(0,0,0,0.45)] sm:aspect-[2/1]">
                  <Image
                    src={category.image}
                    alt={category.imageAlt ?? category.label}
                    fill
                    sizes="(max-width: 1024px) 100vw, 960px"
                    className="object-cover"
                  />
                </div>
              ) : null}

              {category.showBbqHighlights ? (
                <ul className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-5">
                  {bbqHighlights.map((item) => (
                    <li
                      key={item.id}
                      className="overflow-hidden rounded-[25px] border-2 border-white bg-white shadow-[0_0_19px_-7px_rgba(0,0,0,0.45)]"
                    >
                      <div className="relative aspect-square">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="(max-width: 1024px) 50vw, 20vw"
                          className="object-cover"
                        />
                      </div>
                      <div className="px-3 py-3 text-center">
                        <h3 className="text-sm font-semibold text-black">
                          {item.name}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-[var(--orange)]">
                          {item.priceLabel}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : null}

              <div className="mt-6 flex flex-wrap justify-center gap-3">
                {restaurant.phones.map((phone) => (
                  <a
                    key={phone.tel}
                    href={phone.tel}
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--orange)] px-5 py-2.5 text-sm font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--orange-deep)]"
                  >
                    <Phone className="h-4 w-4" aria-hidden />
                    {phone.display}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <p className="mx-auto max-w-3xl px-4 pb-12 text-center text-sm leading-relaxed text-[var(--muted)]">
        {restaurant.cateringNote}
      </p>
    </section>
  );
}
