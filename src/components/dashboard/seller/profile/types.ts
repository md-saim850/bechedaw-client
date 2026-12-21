import type { UserProfile } from "@/components/dashboard/user/profile/types";

export interface SellerBusinessProfile {
  businessName: string;
  description: string;
  phone: string;
  address: string;
  logo: string;
  status: string;
  updatedAt: string;
}

export interface SellerProfile extends UserProfile {
  business: SellerBusinessProfile;
}

export interface SellerProfileUpdateInput {
  name?: string;
  image?: string;
  phone?: string;
  address?: {
    division: string;
    district: string;
    area: string;
    fullAddress: string;
  };
  business?: {
    businessName: string;
    description: string;
    phone: string;
    address: string;
  };
}
