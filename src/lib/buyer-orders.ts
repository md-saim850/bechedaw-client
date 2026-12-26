import { api } from "@/lib/api";
import type { Order } from "@/components/dashboard/user/orders/types";
import type { OrderDetails } from "@/components/dashboard/user/order-details/types";

export function getBuyerOrders(): Promise<Order[]> {
  return api<Order[]>("/orders");
}

export function getBuyerOrder(orderId: string): Promise<OrderDetails> {
  return api<OrderDetails>(`/orders/${encodeURIComponent(orderId)}`);
}

export function confirmBuyerOrderDelivery(
  orderId: string,
): Promise<OrderDetails> {
  return api<OrderDetails>(
    `/orders/${encodeURIComponent(orderId)}/delivered`,
    {
      method: "PATCH",
      body: JSON.stringify({}),
    },
  );
}
