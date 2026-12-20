export type SellerApplicationStatus = "pending" | "approved" | "rejected";

export interface SellerApplication {
  _id: string;
  userId: string;
  businessName: string;
  description: string;
  address: string;
  phone: string;
  logo: string;
  documentUrl: string;
  status: SellerApplicationStatus;
  rejectionReason: string | null;
  createdAt: string;
  updatedAt: string;
}
