import type {
  SellerOrderStatus,
  SellerOrderStatusFilter,
  SellerPaymentStatus,
  SellerPaymentStatusFilter,
  SellerSalesMeta,
  SellerSalesSort,
} from "@/components/dashboard/seller/sales/types";

export type AdminOrderStatus = SellerOrderStatus;
export type AdminPaymentStatus = SellerPaymentStatus;
export type AdminOrderStatusFilter = SellerOrderStatusFilter;
export type AdminPaymentStatusFilter = SellerPaymentStatusFilter;
export type AdminOrdersSort = SellerSalesSort;
export type AdminOrdersMeta = SellerSalesMeta;
export type AdminRefundStatus =
  | "none"
  | "requested"
  | "processing"
  | "partial"
  | "processed"
  | "failed"
  | "rejected";

export interface AdminOrderUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  image: string | null;
  address: string;
}

export interface AdminOrderSeller extends AdminOrderUser {
  businessName: string;
}

export interface AdminOrderRefundInfo {
  status: AdminRefundStatus;
  requested: boolean;
  requestedAt: string | null;
  reason: string | null;
  amount: number | null;
  remainingAmount?: number | null;
  refundedAt: string | null;
  refundedBy: string | null;
  stripeRefundId?: string | null;
  failureReason?: string | null;
  eligible: boolean;
  ineligibleReason: string | null;
}

export interface AdminOrderRefundHistoryItem {
  id: string;
  orderId: string;
  paymentId: string | null;
  paymentIntentId: string;
  transactionId: string | null;
  stripeRefundId: string | null;
  amount: number;
  amountCents: number;
  currency: string;
  status: "pending" | "succeeded" | "failed" | "canceled";
  stripeStatus: string | null;
  reason: string;
  initiatedBy: string;
  attempt: number;
  failureReason: string | null;
  createdAt: string;
  updatedAt: string;
  processedAt: string | null;
}

export interface AdminOrder {
  _id: string;
  orderNumber: string | null;
  listingId: string | null;
  productTitle: string;
  productImage: string | null;
  buyerId: string;
  sellerId: string;
  buyer: AdminOrderUser;
  seller: AdminOrderSeller;
  amount: number;
  quantity: number;
  paymentStatus: string;
  orderStatus: string;
  createdAt: string;
  paidAt: string | null;
  refund: AdminOrderRefundInfo;
}

export interface AdminOrderProduct {
  listingId: string | null;
  title: string;
  image: string | null;
  price: number;
  condition: string;
  categoryId: string;
  location: string;
  quantity: number;
}

export interface AdminOrderPaymentInfo {
  status: string;
  method: string | null;
  transactionId: string | null;
  amount: number;
  paidAt: string | null;
  stripeSessionId: string | null;
}

export interface AdminOrderTimelineItem {
  status: string;
  label: string;
  description: string;
  date: string | null;
  completed: boolean;
}

export interface AdminOrderDetail extends AdminOrder {
  updatedAt: string;
  shippedAt: string | null;
  deliveredAt: string | null;
  cancelledAt: string | null;
  product: AdminOrderProduct;
  shippingAddress: string;
  payment: AdminOrderPaymentInfo;
  timeline: AdminOrderTimelineItem[];
  refundHistory?: AdminOrderRefundHistoryItem[];
}

export interface AdminOrdersQuery {
  q?: string;
  orderStatus?: AdminOrderStatusFilter;
  paymentStatus?: AdminPaymentStatusFilter;
  dateFrom?: string;
  dateTo?: string;
  sort?: AdminOrdersSort;
  page?: number;
  limit?: number;
}

export interface AdminOrdersFilterValues {
  orderStatus: AdminOrderStatusFilter;
  paymentStatus: AdminPaymentStatusFilter;
  dateFrom: string;
  dateTo: string;
  sort: AdminOrdersSort;
}

export interface AdminOrderRefundInput {
  reason: string;
  /** Optional partial refund amount. Always re-validated server-side. */
  amount?: number;
}
