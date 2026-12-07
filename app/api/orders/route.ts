import { formatPKR } from "@/lib/format";
import type { DeliveryOrderPayload } from "@/lib/order-messages";

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON body." }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const record = body as Record<string, unknown>;
  const customer = record.customer as Record<string, unknown> | undefined;
  const items = record.items;

  if (
    !customer ||
    !isNonEmptyString(customer.fullName) ||
    !isNonEmptyString(customer.phone) ||
    !isNonEmptyString(customer.addressLine) ||
    !isNonEmptyString(customer.area) ||
    !isNonEmptyString(customer.city)
  ) {
    return Response.json(
      { ok: false, error: "Please fill in name, phone, and full delivery address." },
      { status: 400 },
    );
  }

  if (!Array.isArray(items) || items.length === 0) {
    return Response.json(
      { ok: false, error: "Your order list is empty. Add items from the menu first." },
      { status: 400 },
    );
  }

  if (record.paymentMethod !== "cod") {
    return Response.json(
      { ok: false, error: "Only cash on delivery is accepted for online requests." },
      { status: 400 },
    );
  }

  const reference = `BM-${Date.now().toString(36).toUpperCase()}`;

  const subtotal =
    typeof record.subtotal === "number" && Number.isFinite(record.subtotal)
      ? record.subtotal
      : 0;

  const order: DeliveryOrderPayload = {
    reference,
    customer: {
      fullName: customer.fullName.trim(),
      phone: customer.phone.trim(),
      addressLine: customer.addressLine.trim(),
      area: customer.area.trim(),
      city: customer.city.trim(),
      notes: isNonEmptyString(customer.notes) ? customer.notes.trim() : undefined,
    },
    paymentMethod: "cod",
    items: items as DeliveryOrderPayload["items"],
    subtotal,
  };

  console.info(
    `[order] ${reference} — ${order.customer.fullName} (${order.customer.phone}) — ${formatPKR(subtotal)} COD`,
  );

  return Response.json({ ok: true, reference, order });
}