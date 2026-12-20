export type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

export type PaymentStatus =
  | "pending"
  | "paid"
  | "failed"
  | "refunded";

export interface OrderDetails {
  _id: string;
  orderNumber: string;
  quantity: number;
  totalAmount: number;
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  createdAt: string;

  listing: {
    _id: string;
    title: string;
    image: string;
    price: number;
    condition: string;
  };

  seller: {
    name: string;
    email: string;
    phone: string;
    image: string;
    location: string;
  };

  shippingAddress: {
    name: string;
    phone: string;
    address: string;
    city: string;
  };

  timeline: {
    status: string;
    description: string;
    date: string;
    completed: boolean;
  }[];
}