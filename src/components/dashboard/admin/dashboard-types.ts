export interface AdminDashboardStats {
  totalUsers: number;
  totalSellers: number;
  totalListings: number;
  totalOrders: number;
  totalRevenue: number;
}

export interface MonthlyListingTrend {
  month: string;
  label: string;
  listings: number;
}

export interface MonthlyOrderTrend {
  month: string;
  label: string;
  orders: number;
  revenue: number;
}

export interface AdminDashboardStatsResponse {
  stats: AdminDashboardStats;
  listingTrends: MonthlyListingTrend[];
  orderTrends: MonthlyOrderTrend[];
}

export interface AdminRecentOrder {
  _id: string;
  orderNumber: string | null;
  listingId: string | null;
  productTitle: string;
  productImage: string | null;
  buyerName: string;
  buyerEmail: string | null;
  amount: number;
  paymentStatus: string;
  orderStatus: string;
  createdAt: string;
}

export interface AdminRecentSellerApplication {
  _id: string;
  userId: string;
  businessName: string;
  applicantName: string;
  applicantEmail: string;
  logo: string | null;
  status: string;
  createdAt: string;
}
