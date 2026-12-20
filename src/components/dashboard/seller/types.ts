import type { LucideIcon } from "lucide-react";

export interface SellerDashboardUser {
  id: string;
  name: string;
  email: string;
  image: string | null;
  role: string;
  sellerStatus: string;
  businessName: string;
}

export interface SellerNavItemConfig {
  title: string;
  href: string;
  icon: LucideIcon;
}

export type SellerApplicationStatus = "pending" | "rejected";
