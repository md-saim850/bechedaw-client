export type AdminTransactionStatus =
  | "unpaid"
  | "pending"
  | "paid"
  | "failed"
  | "refunded";

export type AdminTransactionStatusFilter = "all" | AdminTransactionStatus;

export type AdminTransactionsSort = "newest" | "oldest";

export interface AdminTransactionStats {
  totalTransactions: number;
  paidTransactions: number;
  pendingTransactions: number;
  refundedTransactions: number;
  failedTransactions: number;
  collectedRevenue: number;
}

export interface AdminTransactionsMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  stats: AdminTransactionStats;
}

export interface AdminTransactionParty {
  id: string;
  name: string;
  email: string;
}

export interface AdminTransactionSeller extends AdminTransactionParty {
  businessName: string;
}

export interface AdminTransaction {
  _id: string;
  transactionId: string;
  orderId: string | null;
  orderNumber: string | null;
  productTitle: string;
  buyer: AdminTransactionParty;
  seller: AdminTransactionSeller;
  amount: number;
  paymentMethod: string;
  paymentStatus: string;
  transactionDate: string;
}

export interface AdminTransactionDetail extends AdminTransaction {
  updatedAt: string;
  orderStatus: string | null;
  orderPaymentStatus: string | null;
  orderCreatedAt: string | null;
  orderPaidAt: string | null;
}

export interface AdminTransactionsQuery {
  q?: string;
  paymentStatus?: AdminTransactionStatusFilter;
  dateFrom?: string;
  dateTo?: string;
  sort?: AdminTransactionsSort;
  page?: number;
  limit?: number;
}

export interface AdminTransactionsFilterValues {
  paymentStatus: AdminTransactionStatusFilter;
  dateFrom: string;
  dateTo: string;
  sort: AdminTransactionsSort;
}
