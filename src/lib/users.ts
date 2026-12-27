import { api } from "@/lib/api";
import type { BuyerDashboardOverview } from "@/components/dashboard/user/dashboard-types";
import type {
  ProfileUpdateInput,
  UserProfile,
} from "@/components/dashboard/user/profile/types";

export function getMyProfile(): Promise<UserProfile> {
  return api<UserProfile>("/users/me");
}

export function updateMyProfile(
  input: ProfileUpdateInput,
): Promise<UserProfile> {
  return api<UserProfile>("/users/me", {
    method: "PATCH",
    body: JSON.stringify(input),
  });
}

export function getBuyerDashboardOverview(): Promise<BuyerDashboardOverview> {
  return api<BuyerDashboardOverview>("/users/dashboard/overview");
}
