export type AdminCategoryStatusFilter = "all" | "active" | "inactive";

export interface AdminCategory {
  _id: string;
  name: string;
  description: string;
  image: string | null;
  isActive: boolean;
  listingCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface AdminCategoriesMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface AdminCategoriesQuery {
  q?: string;
  status?: AdminCategoryStatusFilter;
  page?: number;
  limit?: number;
}

export interface CategoryPayload {
  name: string;
  description: string;
  image: string | null;
  isActive: boolean;
}

export interface DeleteAdminCategoryResult {
  _id: string;
  deleted: true;
}
