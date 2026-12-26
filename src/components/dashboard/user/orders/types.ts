export type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

export type PaymentStatus =
  | "unpaid"
  | "pending"
  | "paid"
  | "failed"
  | "refunded";

export interface OrderListingSummary {
  _id: string | null;
  title: string;
  image: string | null;
}

export interface Order {
  _id: string;
  orderNumber: string | null;
  listing: OrderListingSummary;
  quantity: number;
  totalAmount: number;
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  createdAt: string;
}
