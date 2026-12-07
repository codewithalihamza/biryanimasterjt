import { formatPKR } from "@/lib/format";

export type DeliveryOrderPayload = {
  reference: string;
  customer: {
    fullName: string;
    phone: string;
    addressLine: string;
    area: string;
    city: string;
    notes?: string;
  };
  paymentMethod: "cod";
  items: Array<{
    name: string;
    quantity: number;
    unitPrice: number | null;
    lineTotal: number | null;
  }>;
  subtotal: number;
};

export function buildDeliveryWhatsAppMessage(order: DeliveryOrderPayload): string {
  const lines = order.items.map((line) => {
    const price =
      line.lineTotal !== null
        ? ` — ${formatPKR(line.lineTotal)}`
        : " — confirm price";
    return `• ${line.quantity}× ${line.name}${price}`;
  });

  return [
    `New COD delivery order — Biryani Master Johar Town`,
    `Reference: ${order.reference}`,
    "",
    "Customer details:",
    `Name: ${order.customer.fullName}`,
    `Phone: ${order.customer.phone}`,
    `Address: ${order.customer.addressLine}, ${order.customer.area}, ${order.customer.city}`,
    order.customer.notes ? `Notes: ${order.customer.notes}` : "",
    "",
    "Order:",
    ...lines,
    "",
    `Estimated subtotal: ${formatPKR(order.subtotal)}`,
    "Payment: Cash on delivery only",
    "",
    "Please confirm availability and delivery time. Thank you.",
  ]
    .filter(Boolean)
    .join("\n");
}