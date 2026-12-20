export interface ProfileAddress {
  division: string;
  district: string;
  area: string;
  fullAddress: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  image: string;
  phone: string;
  address: ProfileAddress;
  role: string;
  sellerStatus: string;
  emailVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ProfileUpdateInput {
  name: string;
  image: string;
  phone: string;
  address: ProfileAddress;
}
