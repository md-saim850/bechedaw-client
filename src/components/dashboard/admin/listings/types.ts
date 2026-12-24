import type {
  SellerListingStatus,
  SellerListingsSort,
} from "@/components/dashboard/seller/listings/types";

export type AdminListingStatus = SellerListingStatus;

export type AdminListingStatusFilter = "all" | AdminListingStatus;

export type AdminListingSort = SellerListingsSort;

export type AdminListingAction =
  | "approve"
  | "reject"
  | "feature"
  | "unfeature"
  | "remove";

export interface AdminListingSeller {
  _id: string;
  name: string;
  email: string;
  phone: string;
  image: string | null;
  businessName: string;
}

export interface AdminListing {
  _id: string;
  title: string;
  image: string | null;
  images: string[];
  price: number;
  categoryId: string;
  condition: string;
  location: string;
  status: AdminListingStatus;
  views: number;
  isFeatured: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  ordersCount: number;
  hasOrders: boolean;
  sellerId: string;
  seller: AdminListingSeller;
}

export interface AdminListingDetail extends AdminListing {
  description: string;
  rejectionReason: string | null;
}

export interface AdminListingsMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  categories: string[];
}

export interface AdminListingsQuery {
  q?: string;
  status?: AdminListingStatusFilter;
  categoryId?: string;
  sort?: AdminListingSort;
  page?: number;
  limit?: number;
}

export interface AdminListingFilterValues {
  status: AdminListingStatusFilter;
  categoryId: string;
  sort: AdminListingSort;
}

export interface RemoveAdminListingResult {
  _id: string;
  deleted: true;
  softDeleted: true;
  hasOrders: boolean;
  ordersPreserved: number;
}
