import type { Metadata } from "next";
import { CheckoutForm } from "@/components/order/checkout-form";
import { restaurant } from "@/data/restaurant";

export const metadata: Metadata = {
  title: "Delivery Order | Biryani Master Johar Town",
  description:
    "Place a cash-on-delivery order for Biryani Master Johar Town. Add dishes from the menu, enter your delivery details, and pay when your order arrives.",
};

export default function OrderPage() {
  return (
    <section className="bg-[var(--surface)] py-14 sm:py-18 lg:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--chili)]">
          Cash on delivery
        </p>
        <h1 className="mt-2 font-display text-3xl text-[var(--spice-brown)] sm:text-4xl">
          Delivery order
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
          Add biryani and other dishes from{" "}
          <a href="/#menu" className="font-medium underline underline-offset-2">
            our menu
          </a>
          , then enter your address below. Online payment is not available —
          you pay in cash when the order is delivered. {restaurant.cateringNote}
        </p>
        <div className="mt-10">
          <CheckoutForm />
        </div>
      </div>
    </section>
  );
}