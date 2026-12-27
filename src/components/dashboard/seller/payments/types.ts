export type SellerPaymentStatus =
  | "unpaid"
  | "pending"
  | "paid"
  | "failed"
  | "refunded";

export type SellerPaymentStatusFilter = "all" | SellerPaymentStatus;

export type SellerPaymentsSort = "newest" | "oldest";

export interface SellerPaymentBuyer {
  id: string;
  name: string;
  email: string;
}

export interface SellerPayment {
  id: string;
  transactionId: string;
  orderId: string | null;
  orderNumber: string | null;
  productTitle: string;
  productImage: string | null;
  buyer: SellerPaymentBuyer;
  amount: number;
  currency: string;
  paymentMethod: string;
  paymentStatus: string;
  paymentDate: string | null;
  createdAt: string | null;
}

export interface SellerPaymentsMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface SellerPaymentsFilterValues {
  paymentStatus: SellerPaymentStatusFilter;
  dateFrom: string;
  dateTo: string;
  sort: SellerPaymentsSort;
}

export interface SellerPaymentsQuery {
  q?: string;
  paymentStatus?: SellerPaymentStatusFilter;
  dateFrom?: string;
  dateTo?: string;
  sort?: SellerPaymentsSort;
  page?: number;
  limit?: number;
  signal?: AbortSignal;
}
