export type AdminSellerStatus =
  | "pending"
  | "approved"
  | "rejected"
  | "suspended";

export type AdminSellerStatusFilter = "all" | AdminSellerStatus;

export type AdminSellerAction =
  | "approve"
  | "reject"
  | "suspend"
  | "reinstate"
  | "ban"
  | "unban";

export type SellerApplicationStatus = "pending" | "approved" | "rejected";

export interface AdminSellerApplication {
  _id: string;
  userId: string;
  businessName: string;
  description: string;
  address: string;
  phone: string;
  logo: string | null;
  documentUrl: string;
  status: SellerApplicationStatus;
  rejectionReason: string | null;
  approvedAt: string | null;
  approvedBy: string | null;
  rejectedAt: string | null;
  rejectedBy: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface AdminSeller {
  _id: string;
  name: string;
  email: string;
  image: string | null;
  phone: string;
  role: string;
  sellerStatus: AdminSellerStatus;
  isBanned: boolean;
  emailVerified: boolean;
  businessName: string;
  logo: string | null;
  hasApplication: boolean;
  applicationId: string | null;
  applicationStatus: SellerApplicationStatus | null;
  rejectionReason: string | null;
  hasDocument: boolean;
  appliedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface AdminSellerStats {
  totalListings: number;
  activeListings: number;
  pendingListings: number;
  soldListings: number;
  totalOrders: number;
  totalSales: number;
  totalRevenue: number;
  pendingShipments: number;
}

export interface AdminSellerDetail extends AdminSeller {
  application: AdminSellerApplication | null;
  stats: AdminSellerStats;
}

export interface AdminSellersMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface AdminSellersQuery {
  q?: string;
  status?: AdminSellerStatusFilter;
  page?: number;
  limit?: number;
}

export interface AdminSellerSubQuery {
  page?: number;
  limit?: number;
}
