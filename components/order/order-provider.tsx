"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getCartUnitPrice, getMenuItem, type MenuItem } from "@/data/menu";

export type CartLine = {
  itemId: string;
  quantity: number;
};

type OrderContextValue = {
  lines: CartLine[];
  addItem: (itemId: string) => void;
  removeItem: (itemId: string) => void;
  setQuantity: (itemId: string, quantity: number) => void;
  clear: () => void;
  total: number;
  itemCount: number;
  resolvedLines: Array<{
    item: MenuItem;
    quantity: number;
    lineTotal: number | null;
    priceNote?: string;
  }>;
  orderSummaryText: string;
};

const OrderContext = createContext<OrderContextValue | null>(null);

export function OrderProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);

  const addItem = useCallback((itemId: string) => {
    setLines((prev) => {
      const existing = prev.find((l) => l.itemId === itemId);
      if (existing) {
        return prev.map((l) =>
          l.itemId === itemId ? { ...l, quantity: l.quantity + 1 } : l,
        );
      }
      return [...prev, { itemId, quantity: 1 }];
    });
  }, []);

  const removeItem = useCallback((itemId: string) => {
    setLines((prev) => prev.filter((l) => l.itemId !== itemId));
  }, []);

  const setQuantity = useCallback((itemId: string, quantity: number) => {
    if (quantity <= 0) {
      setLines((prev) => prev.filter((l) => l.itemId !== itemId));
      return;
    }
    setLines((prev) =>
      prev.map((l) => (l.itemId === itemId ? { ...l, quantity } : l)),
    );
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const resolvedLines = useMemo(() => {
    return lines
      .map((line) => {
        const item = getMenuItem(line.itemId);
        if (!item) return null;
        const unit = getCartUnitPrice(item);
        return {
          item,
          quantity: line.quantity,
          lineTotal: unit !== null ? unit * line.quantity : null,
          priceNote:
            item.hasVariants && item.priceMin !== undefined
              ? "Price may vary by portion — confirm on call"
              : undefined,
        };
      })
      .filter(Boolean) as OrderContextValue["resolvedLines"];
  }, [lines]);

  const total = useMemo(
    () =>
      resolvedLines.reduce((sum, line) => sum + (line.lineTotal ?? 0), 0),
    [resolvedLines],
  );

  const itemCount = useMemo(
    () => lines.reduce((sum, l) => sum + l.quantity, 0),
    [lines],
  );

  const orderSummaryText = useMemo(() => {
    if (resolvedLines.length === 0) return "";
    const items = resolvedLines
      .map((line) => {
        const price =
          line.lineTotal !== null
            ? ` (est. Rs. ${line.lineTotal.toLocaleString("en-PK")})`
            : "";
        return `${line.quantity}× ${line.item.name}${price}`;
      })
      .join("\n");
    return `Assalam o Alaikum, I would like to place an order from Biryani Master Johar Town:\n\n${items}\n\nPlease confirm availability and final total. Thank you.`;
  }, [resolvedLines]);

  const value = useMemo(
    () => ({
      lines,
      addItem,
      removeItem,
      setQuantity,
      clear,
      total,
      itemCount,
      resolvedLines,
      orderSummaryText,
    }),
    [
      lines,
      addItem,
      removeItem,
      setQuantity,
      clear,
      total,
      itemCount,
      resolvedLines,
      orderSummaryText,
    ],
  );

  return (
    <OrderContext.Provider value={value}>{children}</OrderContext.Provider>
  );
}

export function useOrder() {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error("useOrder must be used within OrderProvider");
  return ctx;
}