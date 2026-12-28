export type SellerApplicationStatus = "pending" | "approved" | "rejected";

export interface AdminSellerApplication {
  _id: string;
  userId: string;
  businessName: string;
  businessDescription?: string;
  nidOrDocument?: string;
  description: string;
  address: string;
  phone: string;
  logo: string;
  documentUrl: string;
  status: SellerApplicationStatus;
  rejectionReason: string | null;
  createdAt: string;
  updatedAt: string;
  applicant?: {
    name?: string;
    email?: string;
    phone?: string;
  } | null;
}

export interface SellerApplicationsMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}
