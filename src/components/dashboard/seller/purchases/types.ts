export type PurchaseOrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

export type PurchasePaymentStatus =
  | "unpaid"
  | "pending"
  | "paid"
  | "failed"
  | "refunded";

export type PurchaseOrderStatusFilter = "all" | PurchaseOrderStatus;

export type PurchasePaymentStatusFilter = "all" | PurchasePaymentStatus;

export type PurchasesSort = "newest" | "oldest";

export interface SellerPurchase {
  _id: string;
  orderNumber: string | null;
  listingId: string | null;
  productTitle: string;
  productImage: string | null;
  sellerId: string | null;
  sellerName: string;
  amount: number;
  paymentStatus: string;
  orderStatus: string;
  createdAt: string;
  paidAt: string | null;
}

export interface PurchaseTimelineItem {
  status: string;
  label: string;
  description: string;
  date: string | null;
  completed: boolean;
}

export interface PurchaseSeller {
  id: string;
  name: string;
  email: string;
  phone: string;
  image: string | null;
  location: string;
}

export interface PurchaseBuyer {
  id: string;
  name: string;
  email: string;
  phone: string;
  image: string | null;
}

export interface PurchaseProduct {
  listingId: string | null;
  title: string;
  image: string | null;
  price: number;
  condition: string;
  categoryId: string;
  location: string;
  quantity: number;
}

export interface PurchasePaymentInfo {
  status: string;
  method: string | null;
  transactionId: string | null;
  amount: number;
  paidAt: string | null;
}

export interface SellerPurchaseDetail extends SellerPurchase {
  updatedAt: string;
  seller: PurchaseSeller;
  buyer: PurchaseBuyer;
  product: PurchaseProduct;
  shippingAddress: string;
  payment: PurchasePaymentInfo;
  timeline: PurchaseTimelineItem[];
}

export interface SellerPurchasesMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface SellerPurchasesQuery {
  q?: string;
  paymentStatus?: PurchasePaymentStatusFilter;
  orderStatus?: PurchaseOrderStatusFilter;
  date?: string;
  sort?: PurchasesSort;
  page?: number;
  limit?: number;
}

export interface SellerPurchasesFilterValues {
  search: string;
  paymentStatus: PurchasePaymentStatusFilter;
  orderStatus: PurchaseOrderStatusFilter;
  date: string;
  sort: PurchasesSort;
}
