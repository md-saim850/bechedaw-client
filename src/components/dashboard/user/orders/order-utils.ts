import type { Order } from "./types";

export function getBuyerOrderNumber(
  order: Pick<Order, "_id" | "orderNumber">,
): string {
  if (order.orderNumber?.trim()) {
    const value = order.orderNumber.trim();
    return value.startsWith("#") ? value : `#${value}`;
  }
  return `#${order._id.slice(-8).toUpperCase()}`;
}

export function formatBuyerOrderAmount(value: number): string {
  const amount = Number.isFinite(value) ? value : 0;
  return `৳${amount.toLocaleString("en-BD")}`;
}
