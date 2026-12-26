export type SellerOrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

export type SellerPaymentStatus =
  | "unpaid"
  | "pending"
  | "paid"
  | "failed"
  | "refunded";

export type SellerOrderStatusFilter = "all" | SellerOrderStatus;

export type SellerPaymentStatusFilter = "all" | SellerPaymentStatus;

export type SellerSalesSort = "newest" | "oldest";

export type SellerSaleUpdatableStatus = "shipped";

export interface SellerSale {
  _id: string;
  orderNumber: string | null;
  listingId: string | null;
  productTitle: string;
  productImage: string | null;
  buyerName: string;
  buyerPhone: string;
  amount: number;
  paymentStatus: string;
  orderStatus: string;
  createdAt: string;
  paidAt: string | null;
  allowedNextStatuses: SellerSaleUpdatableStatus[];
}

export interface SellerSaleTimelineItem {
  status: string;
  label: string;
  description: string;
  date: string | null;
  completed: boolean;
}

export interface SellerSaleBuyer {
  id: string;
  name: string;
  email: string;
  phone: string;
  image: string | null;
}

export interface SellerSaleProductSnapshot {
  listingId: string | null;
  title: string;
  image: string | null;
  price: number;
  condition: string;
  categoryId: string;
  location: string;
  quantity: number;
}

export interface SellerSalePaymentInfo {
  status: string;
  method: string | null;
  transactionId: string | null;
  amount: number;
  paidAt: string | null;
}

export interface SellerSaleDetail extends SellerSale {
  updatedAt: string;
  shippedAt: string | null;
  deliveredAt: string | null;
  carrier: string | null;
  trackingNumber: string | null;
  buyer: SellerSaleBuyer;
  product: SellerSaleProductSnapshot;
  shippingAddress: string;
  payment: SellerSalePaymentInfo;
  timeline: SellerSaleTimelineItem[];
}

export interface SellerSalesMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface SellerSalesResponse {
  items: SellerSale[];
  meta: SellerSalesMeta;
}

export interface SellerSalesQuery {
  q?: string;
  paymentStatus?: SellerPaymentStatusFilter;
  orderStatus?: SellerOrderStatusFilter;
  date?: string;
  sort?: SellerSalesSort;
  page?: number;
  limit?: number;
}

export interface SellerSalesFilterValues {
  search: string;
  paymentStatus: SellerPaymentStatusFilter;
  orderStatus: SellerOrderStatusFilter;
  date: string;
  sort: SellerSalesSort;
}
