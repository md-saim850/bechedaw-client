
export type ListingCondition =
  | "new"
  | "like-new"
  | "used"
  | "refurbished";

export type ListingStatus =
  | "pending"
  | "approved"
  | "rejected"
  | "sold"
  | "active";

export interface Seller {
  _id: string;
  name: string;
  email?: string;
  phone?: string;
  image?: string;
  createdAt: string;
  isVerified?: boolean;
  rating?: number;
  reviewCount?: number;
  location?: string;
}

export interface ListingCategory {
  _id: string;
  name: string;
  slug?: string;
}

export type ListingSpecificationValue =
  | string
  | number
  | boolean
  | null
  | undefined
  | Array<string | number>;

export type ListingSpecifications =
  | Record<string, ListingSpecificationValue>
  | Array<{
      label?: string;
      name?: string;
      value?: ListingSpecificationValue;
    }>;

export interface Listing {
  _id: string;
  title: string;
  description: string;
  images: string[];
  price: number;
  originalPrice?: number;
  categoryId: string;
  category?: ListingCategory | string | null;
  condition: ListingCondition;
  location: string;
  sellerId: string | Seller;
  status: ListingStatus;
  isFeatured: boolean;
  views: number;
  isDeleted?: boolean;
  specifications?: ListingSpecifications | null;
  attributes?: ListingSpecifications | null;
  createdAt: string;
  updatedAt: string;
}
