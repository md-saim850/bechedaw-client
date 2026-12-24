export interface AdminUserAddress {
  division: string;
  district: string;
  area: string;
  fullAddress: string;
}

export interface AdminUser {
  _id: string;
  name: string;
  email: string;
  image: string | null;
  phone: string;
  role: string;
  sellerStatus: string;
  isBanned: boolean;
  emailVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AdminUserDetail extends AdminUser {
  address: AdminUserAddress;
  stats: {
    totalOrders: number;
    totalSpent: number;
  };
}

export interface AdminUserOrder {
  _id: string;
  orderNumber: string | null;
  listingId: string | null;
  productTitle: string;
  productImage: string | null;
  amount: number;
  paymentStatus: string;
  orderStatus: string;
  createdAt: string;
}

export interface AdminUsersMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface AdminUsersQuery {
  q?: string;
  page?: number;
  limit?: number;
}

export interface AdminUserOrdersQuery {
  page?: number;
  limit?: number;
}

export type UserConfirmAction = "ban" | "unban" | "promote";
