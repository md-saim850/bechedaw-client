import { api } from "@/lib/api";
import type { SellerApplication } from "@/components/dashboard/user/become-seller/types";

export function getMySellerApplication(): Promise<SellerApplication | null> {
  return api<SellerApplication | null>("/seller-applications/me");
}

export function submitSellerApplication(
  formData: FormData,
): Promise<SellerApplication> {
  return api<SellerApplication>("/seller-applications", {
    method: "POST",
    body: formData,
  });
}

export function resubmitSellerApplication(
  applicationId: string,
  formData: FormData,
): Promise<SellerApplication> {
  return api<SellerApplication>(
    `/seller-applications/${applicationId}`,
    {
      method: "PATCH",
      body: formData,
    },
  );
}
