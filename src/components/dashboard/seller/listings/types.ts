export type SellerListingStatus =
  | "pending"
  | "approved"
  | "rejected"
  | "active"
  | "sold"
  | "reserved";

export type SellerListingStatusFilter = "all" | SellerListingStatus;

export type SellerListingsSort =
  | "newest"
  | "oldest"
  | "price-asc"
  | "price-desc";

export interface SellerListing {
  _id: string;
  title: string;
  image: string | null;
  images: string[];
  price: number;
  categoryId: string;
  condition: string;
  location: string;
  status: SellerListingStatus;
  views: number;
  createdAt: string;
  updatedAt: string;
  ordersCount: number;
  hasOrders: boolean;
  isActive: boolean;
}

export interface SellerListingDetail extends SellerListing {
  description: string;
  rejectionReason: string | null;
  isEditLocked: boolean;
}

export interface SellerListingsMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  categories: string[];
}

export interface SellerListingsResponse {
  items: SellerListing[];
  meta: SellerListingsMeta;
}

export interface SellerListingsQuery {
  q?: string;
  status?: SellerListingStatusFilter;
  categoryId?: string;
  sort?: SellerListingsSort;
  page?: number;
  limit?: number;
}

export interface DeleteSellerListingResult {
  _id: string;
  deleted: true;
  softDeleted: true;
  hasOrders: boolean;
  ordersPreserved: number;
}

export interface SellerListingsFilterValues {
  search: string;
  status: SellerListingStatusFilter;
  categoryId: string;
  sort: SellerListingsSort;
}

export interface ListingCategoryOption {
  value: string;
  label: string;
  slug?: string;
}

export interface CreateSellerListingPayload {
  title: string;
  description: string;
  categoryId: string;
  condition: "new" | "like-new" | "used" | "refurbished";
  price: number;
  location: string;
  images: string[];
}

export type UpdateSellerListingPayload = Partial<CreateSellerListingPayload>;
