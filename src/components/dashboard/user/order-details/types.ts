import type {
  OrderStatus,
  PaymentStatus,
} from "@/components/dashboard/user/orders/types";

export interface OrderDetails {
  _id: string;
  orderNumber: string | null;
  quantity: number;
  totalAmount: number;
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  createdAt: string;
  updatedAt: string;
  shippedAt: string | null;
  deliveredAt: string | null;
  carrier: string | null;
  trackingNumber: string | null;

  listing: {
    _id: string | null;
    title: string;
    image: string | null;
    price: number;
    condition: string;
  };

  seller: {
    name: string;
    email: string;
    phone: string;
    image: string | null;
    location: string;
  };

  shippingAddress: string;

  payment: {
    status: PaymentStatus;
    method: string | null;
    transactionId: string | null;
    amount: number;
    paidAt: string | null;
  };

  timeline: {
    status: string;
    label?: string;
    description: string;
    date: string | null;
    completed: boolean;
  }[];
}
