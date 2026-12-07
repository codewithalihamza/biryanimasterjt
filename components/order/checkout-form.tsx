"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { restaurant } from "@/data/restaurant";
import { formatPKR } from "@/lib/format";
import {
  buildDeliveryWhatsAppMessage,
  type DeliveryOrderPayload,
} from "@/lib/order-messages";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/button";
import { useOrder } from "./order-provider";

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; reference: string; order: DeliveryOrderPayload }
  | { status: "error"; message: string };

export function CheckoutForm() {
  const router = useRouter();
  const { resolvedLines, total, clear } = useOrder();
  const [submitState, setSubmitState] = useState<SubmitState>({ status: "idle" });

  const hasPricedGap = resolvedLines.some((line) => line.lineTotal === null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (resolvedLines.length === 0) {
      setSubmitState({
        status: "error",
        message: "Add at least one item from the menu before placing a delivery order.",
      });
      return;
    }

    const form = event.currentTarget;
    const data = new FormData(form);

    const payload = {
      paymentMethod: "cod" as const,
      subtotal: total,
      customer: {
        fullName: String(data.get("fullName") ?? ""),
        phone: String(data.get("phone") ?? ""),
        addressLine: String(data.get("addressLine") ?? ""),
        area: String(data.get("area") ?? ""),
        city: String(data.get("city") ?? "Lahore"),
        notes: String(data.get("notes") ?? ""),
      },
      items: resolvedLines.map((line) => ({
        name: line.item.name,
        quantity: line.quantity,
        unitPrice: line.lineTotal !== null ? line.lineTotal / line.quantity : null,
        lineTotal: line.lineTotal,
      })),
    };

    setSubmitState({ status: "submitting" });

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as {
        ok?: boolean;
        reference?: string;
        order?: DeliveryOrderPayload;
        error?: string;
      };

      if (!response.ok || !result.ok || !result.reference || !result.order) {
        setSubmitState({
          status: "error",
          message: result.error ?? "Could not place your order. Please call the branch.",
        });
        return;
      }

      clear();
      setSubmitState({
        status: "success",
        reference: result.reference,
        order: result.order,
      });
      form.reset();
    } catch {
      setSubmitState({
        status: "error",
        message: "Network error. Please try again or call Biryani Master.",
      });
    }
  }

  if (submitState.status === "success") {
    const whatsappUrl = buildWhatsAppUrl(
      restaurant.phone.whatsappDigits,
      buildDeliveryWhatsAppMessage(submitState.order),
    );

    return (
      <div className="border border-[var(--border)] bg-[var(--cream)] p-8 sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--chili)]">
          Order received
        </p>
        <h1 className="mt-2 font-display text-3xl text-[var(--spice-brown)]">
          Cash on delivery request placed
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
          Your reference is{" "}
          <span className="font-semibold text-[var(--spice-brown)]">
            {submitState.reference}
          </span>
          . Biryani Master will call you to confirm items, delivery area, and
          timing. Payment is collected in cash when your order arrives.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              Send order on WhatsApp
            </a>
          </Button>
          <Button asChild variant="secondary" size="lg">
            <a href={restaurant.phone.tel}>Call {restaurant.phone.display}</a>
          </Button>
          <Button
            type="button"
            variant="ghost"
            onClick={() => router.push("/#menu")}
          >
            Order more dishes
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_22rem] lg:items-start">
      <form
        onSubmit={handleSubmit}
        className="border border-[var(--border)] bg-[var(--cream)] p-6 sm:p-8"
      >
        <h2 className="font-display text-2xl text-[var(--spice-brown)]">
          Delivery details
        </h2>
        <p className="mt-2 text-sm text-[var(--muted)]">
          Johar Town and nearby areas. We will confirm delivery availability
          when we call you back.
        </p>

        <div className="mt-8 space-y-5">
          <div>
            <label htmlFor="fullName" className="block text-sm font-medium text-[var(--spice-brown)]">
              Full name
            </label>
            <input
              id="fullName"
              name="fullName"
              required
              autoComplete="name"
              className="mt-1.5 w-full border border-[var(--border-strong)] bg-white px-3 py-2.5 text-sm text-[var(--spice-brown)] outline-none ring-[var(--accent)] focus:ring-2"
            />
          </div>
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-[var(--spice-brown)]">
              Mobile number
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              placeholder="03XX XXXXXXX"
              className="mt-1.5 w-full border border-[var(--border-strong)] bg-white px-3 py-2.5 text-sm text-[var(--spice-brown)] outline-none ring-[var(--accent)] focus:ring-2"
            />
          </div>
          <div>
            <label htmlFor="addressLine" className="block text-sm font-medium text-[var(--spice-brown)]">
              House / street / landmark
            </label>
            <input
              id="addressLine"
              name="addressLine"
              required
              autoComplete="street-address"
              className="mt-1.5 w-full border border-[var(--border-strong)] bg-white px-3 py-2.5 text-sm text-[var(--spice-brown)] outline-none ring-[var(--accent)] focus:ring-2"
            />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="area" className="block text-sm font-medium text-[var(--spice-brown)]">
                Area / block
              </label>
              <input
                id="area"
                name="area"
                required
                placeholder="e.g. Block L, Johar Town"
                className="mt-1.5 w-full border border-[var(--border-strong)] bg-white px-3 py-2.5 text-sm text-[var(--spice-brown)] outline-none ring-[var(--accent)] focus:ring-2"
              />
            </div>
            <div>
              <label htmlFor="city" className="block text-sm font-medium text-[var(--spice-brown)]">
                City
              </label>
              <input
                id="city"
                name="city"
                required
                defaultValue="Lahore"
                className="mt-1.5 w-full border border-[var(--border-strong)] bg-white px-3 py-2.5 text-sm text-[var(--spice-brown)] outline-none ring-[var(--accent)] focus:ring-2"
              />
            </div>
          </div>
          <div>
            <label htmlFor="notes" className="block text-sm font-medium text-[var(--spice-brown)]">
              Order notes (optional)
            </label>
            <textarea
              id="notes"
              name="notes"
              rows={3}
              placeholder="Spice level, gate instructions, etc."
              className="mt-1.5 w-full resize-y border border-[var(--border-strong)] bg-white px-3 py-2.5 text-sm text-[var(--spice-brown)] outline-none ring-[var(--accent)] focus:ring-2"
            />
          </div>
        </div>

        <div className="mt-8 border border-[var(--border)] bg-[var(--surface)] p-4">
          <p className="text-sm font-semibold text-[var(--spice-brown)]">
            Payment method
          </p>
          <label className="mt-3 flex cursor-default items-center gap-3 text-sm text-[var(--muted)]">
            <input
              type="radio"
              name="paymentMethod"
              value="cod"
              defaultChecked
              readOnly
              className="accent-[var(--chili)]"
            />
            Cash on delivery only — pay when your order arrives
          </label>
        </div>

        {submitState.status === "error" ? (
          <p className="mt-4 text-sm text-[var(--chili)]" role="alert">
            {submitState.message}
          </p>
        ) : null}

        <Button
          type="submit"
          size="lg"
          className="mt-6 w-full"
          disabled={submitState.status === "submitting" || resolvedLines.length === 0}
        >
          {submitState.status === "submitting"
            ? "Placing order…"
            : "Place COD delivery order"}
        </Button>
      </form>

      <aside className="border border-[var(--border)] bg-[var(--surface)] p-6">
        <h2 className="font-display text-xl text-[var(--spice-brown)]">
          Your order
        </h2>
        {resolvedLines.length === 0 ? (
          <p className="mt-4 text-sm text-[var(--muted)]">
            No items yet.{" "}
            <Link href="/#menu" className="font-medium underline underline-offset-2">
              Browse the menu
            </Link>{" "}
            and use Add on each dish.
          </p>
        ) : (
          <ul className="mt-4 space-y-3 text-sm">
            {resolvedLines.map((line) => (
              <li key={line.item.id} className="flex justify-between gap-3">
                <span className="text-[var(--spice-brown)]">
                  {line.quantity}× {line.item.name}
                </span>
                <span className="shrink-0 font-medium text-[var(--chili)]">
                  {line.lineTotal !== null ? formatPKR(line.lineTotal) : "—"}
                </span>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-6 flex items-center justify-between border-t border-[var(--border)] pt-4">
          <span className="text-sm text-[var(--muted)]">Subtotal</span>
          <span className="font-display text-lg text-[var(--spice-brown)]">
            {resolvedLines.length > 0 ? formatPKR(total) : "—"}
          </span>
        </div>
        {hasPricedGap ? (
          <p className="mt-3 text-xs text-[var(--muted)]">
            Some items need price confirmation by phone. Biryani & Pulao totals
            above use verified branch prices.
          </p>
        ) : null}
        <p className="mt-4 text-xs leading-relaxed text-[var(--muted)]">
          Questions? Call{" "}
          {restaurant.phones.map((p, i) => (
            <span key={p.tel}>
              <a href={p.tel} className="underline underline-offset-2">
                {p.display}
              </a>
              {i < restaurant.phones.length - 1 ? " or " : ""}
            </span>
          ))}
          .
        </p>
      </aside>
    </div>
  );
}