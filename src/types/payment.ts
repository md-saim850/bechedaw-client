export type PaymentResultStatus =
  | "pending"
  | "paid"
  | "failed"
  | "refunded"
  | "unpaid";

export interface PaymentStatusResult {
  orderId: string;
  orderNumber: string | null;
  sessionId: string | null;
  status: PaymentResultStatus;
  verified: boolean;
  pendingVerification: boolean;
  transactionId: string | null;
  amount: number | null;
  currency: string;
  orderStatus: string;
  paidAt: string | null;
  createdAt: string | null;
  failureReason: string | null;
}

export interface CheckoutSessionResult {
  url: string;
  orderId: string;
  sessionId: string;
  amount: number;
  currency: string;
  reused: boolean;
}

export type BuyerPaymentStatus =
  | "pending"
  | "paid"
  | "failed"
  | "refunded";

export type BuyerPaymentStatusFilter = "all" | BuyerPaymentStatus;

export type BuyerPaymentSort = "newest" | "oldest";

export interface BuyerPaymentProduct {
  listingId: string | null;
  title: string;
  image: string | null;
  quantity: number;
}

export interface BuyerPaymentItem {
  id: string;
  transactionId: string;
  orderId: string;
  orderNumber: string | null;
  product: BuyerPaymentProduct;
  amount: number;
  currency: string;
  paymentMethod: string;
  status: BuyerPaymentStatus;
  paymentDate: string | null;
  createdAt: string | null;
}

export interface BuyerPaymentDetail extends BuyerPaymentItem {
  updatedAt: string | null;
  paidAt: string | null;
  sessionId: string | null;
  paymentIntentId: string | null;
  refundId: string | null;
  refundAmount: number;
  refundStatus: string | null;
  refundReason: string | null;
  refundedAt: string | null;
  failureReason: string | null;
  orderStatus: string | null;
  orderPaymentStatus: string | null;
  shippingAddress: string | null;
}

export interface BuyerPaymentHistoryMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}
