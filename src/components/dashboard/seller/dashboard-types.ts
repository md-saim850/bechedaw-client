export interface SellerDashboardStats {
  totalListings: number;
  activeListings: number;
  pendingListings: number;
  soldListings: number;
  totalOrdersReceived: number;
  totalSalesRevenue: number;
  pendingShipments: number;
}

export interface SellerRecentOrder {
  _id: string;
  orderNumber: string | null;
  listingId: string | null;
  productTitle: string;
  productImage: string | null;
  buyerName: string;
  amount: number;
  paymentStatus: string;
  orderStatus: string;
  createdAt: string;
}

export interface SellerRecentListing {
  _id: string;
  title: string;
  image: string | null;
  price: number;
  status: string;
  views: number;
  createdAt: string;
}

export interface SellerRecentSaleActivity {
  _id: string;
  productTitle: string;
  buyerName: string;
  amount: number;
  orderStatus: string;
  createdAt: string;
}

export interface SellerSalesSummary {
  totalRevenue: number;
  completedSales: number;
  pendingPayments: number;
  pendingPaymentsAmount: number;
  recentActivity: SellerRecentSaleActivity[];
}

export interface SellerDashboardStatsResponse {
  stats: SellerDashboardStats;
  salesSummary: SellerSalesSummary;
  recentListings: SellerRecentListing[];
}
