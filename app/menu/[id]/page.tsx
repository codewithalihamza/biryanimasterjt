import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { MenuItemAddButton } from "@/components/menu/menu-item-add-button";
import { getMenuItem, menuItems } from "@/data/menu";
import { restaurant } from "@/data/restaurant";
import { formatPKR } from "@/lib/format";
import { Button } from "@/components/ui/button";

type PageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return menuItems.map((item) => ({ id: item.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const item = getMenuItem(id);
  if (!item) return { title: "Menu | Biryani Master" };
  return {
    title: `${item.name} | Biryani Master Johar Town`,
    description: `${item.description} ${formatPKR(item.price)}.`,
  };
}

export default async function MenuItemPage({ params }: PageProps) {
  const { id } = await params;
  const item = getMenuItem(id);
  if (!item) notFound();

  return (
    <article className="bg-[var(--surface)] pb-16 pt-8 sm:pb-20 sm:pt-10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/#menu"
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--muted)] transition-colors hover:text-[var(--spice-brown)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Back to menu
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:items-start">
          <div className="relative aspect-[4/3] overflow-hidden border border-[var(--border)] bg-[var(--cream)] lg:sticky lg:top-28">
            {item.image ? (
              <Image
                src={item.image}
                alt={item.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-[var(--muted)]">
                No image
              </div>
            )}
          </div>

          <header>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--chili)]">
              Biryani & Pulao
            </p>
            <h1 className="mt-2 font-display text-3xl text-[var(--spice-brown)] sm:text-4xl">
              {item.name}
            </h1>
            {item.nameUrdu ? (
              <p className="mt-2 text-lg text-[var(--muted)]" lang="ur" dir="rtl">
                {item.nameUrdu}
              </p>
            ) : null}
            <p className="mt-4 font-display text-2xl text-[var(--chili)]">
              {formatPKR(item.price)}
            </p>
            <p className="mt-6 text-base leading-relaxed text-[var(--muted)]">
              {item.description}
            </p>
            <p className="mt-4 text-sm text-[var(--muted)]">{restaurant.menuNote}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <MenuItemAddButton
                itemId={item.id}
                itemName={item.name}
                variant="detail"
              />
              <Button asChild variant="secondary" size="lg">
                <Link href="/order">Proceed to delivery (COD)</Link>
              </Button>
              <Button asChild variant="ghost">
                <a href={restaurant.phone.tel}>Call {restaurant.phone.display}</a>
              </Button>
            </div>
          </header>
        </div>
      </div>
    </article>
  );
}