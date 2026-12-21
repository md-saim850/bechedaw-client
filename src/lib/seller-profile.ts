import { api } from "@/lib/api";
import type {
  SellerProfile,
  SellerProfileUpdateInput,
} from "@/components/dashboard/seller/profile/types";

export function getSellerProfile(): Promise<SellerProfile> {
  return api<SellerProfile>("/seller/profile");
}

export function updateSellerProfile(
  input: SellerProfileUpdateInput,
): Promise<SellerProfile> {
  return api<SellerProfile>("/seller/profile", {
    method: "PATCH",
    body: JSON.stringify(input),
  });
}
