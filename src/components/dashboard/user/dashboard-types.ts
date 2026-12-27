export interface BuyerDashboardRecentOrder {
  _id: string;
  orderNumber: string | null;
  listing: {
    _id: string | null;
    title: string;
    image: string | null;
  };
  amount: number;
  paymentStatus: string;
  orderStatus: string;
  createdAt: string;
}

export interface BuyerDashboardRecentReview {
  _id: string;
  rating: number;
  comment: string;
  createdAt: string;
  listing: {
    _id: string | null;
    title: string;
    image: string | null;
  };
}

export interface BuyerDashboardOverview {
  totalOrders: number;
  totalAmountSpent: number;
  wishlistCount: number;
  totalReviews: number;
  recentOrders: BuyerDashboardRecentOrder[];
  recentReviews: BuyerDashboardRecentReview[];
}
