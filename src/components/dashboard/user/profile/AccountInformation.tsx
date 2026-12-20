import {
  BadgeCheck,
  CalendarDays,
  Mail,
  ShieldCheck,
  Store,
  UserRound,
} from "lucide-react";

import { cn } from "@/lib/utils";
import type { UserProfile } from "./types";

interface AccountInformationProps {
  profile: UserProfile;
}

const ROLE_LABELS: Record<string, string> = {
  user: "Buyer",
  seller: "Seller",
  admin: "Administrator",
};

const SELLER_STATUS_LABELS: Record<string, string> = {
  none: "Not a seller yet",
  pending: "Application pending",
  approved: "Approved seller",
  rejected: "Application rejected",
};

const SELLER_STATUS_STYLES: Record<string, string> = {
  none: "bg-gray-100 text-gray-600",
  pending: "bg-amber-50 text-amber-700",
  approved: "bg-green-50 text-leaf",
  rejected: "bg-red-50 text-red-600",
};

function formatMemberSince(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("en-BD", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function AccountInformation({ profile }: AccountInformationProps) {
  const roleLabel = ROLE_LABELS[profile.role] ?? profile.role;
  const sellerStatusLabel =
    SELLER_STATUS_LABELS[profile.sellerStatus] ?? profile.sellerStatus;
  const sellerStatusStyle =
    SELLER_STATUS_STYLES[profile.sellerStatus] ?? "bg-gray-100 text-gray-600";

  return (
    <section
      aria-labelledby="account-information-heading"
      className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6 xl:sticky xl:top-24"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mint text-leaf">
          <ShieldCheck size={20} />
        </div>
        <div>
          <h2
            id="account-information-heading"
            className="text-lg font-bold text-gray-900"
          >
            Account Information
          </h2>
          <p className="mt-0.5 text-xs text-gray-500">
            Read-only details about your account.
          </p>
        </div>
      </div>

      <div className="mt-5 space-y-4">
        <div className="rounded-xl border border-gray-100 bg-gray-50/60 p-3.5">
          <div className="flex items-center gap-2 text-xs font-medium text-gray-400">
            <Mail size={14} />
            Email Address
          </div>
          <p className="mt-1.5 break-all text-sm font-semibold text-gray-800">
            {profile.email || "—"}
          </p>
          <span
            className={cn(
              "mt-2 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
              profile.emailVerified
                ? "bg-green-50 text-leaf"
                : "bg-amber-50 text-amber-700",
            )}
          >
            <BadgeCheck size={12} />
            {profile.emailVerified ? "Verified" : "Not verified"}
          </span>
        </div>

        <div className="rounded-xl border border-gray-100 p-3.5">
          <div className="flex items-center gap-2 text-xs font-medium text-gray-400">
            <UserRound size={14} />
            Account Role
          </div>
          <p className="mt-1.5 text-sm font-semibold text-gray-800">
            {roleLabel}
          </p>
        </div>

        <div className="rounded-xl border border-gray-100 p-3.5">
          <div className="flex items-center gap-2 text-xs font-medium text-gray-400">
            <Store size={14} />
            Seller Status
          </div>
          <span
            className={cn(
              "mt-1.5 inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold",
              sellerStatusStyle,
            )}
          >
            {sellerStatusLabel}
          </span>
        </div>

        <div className="rounded-xl border border-gray-100 p-3.5">
          <div className="flex items-center gap-2 text-xs font-medium text-gray-400">
            <CalendarDays size={14} />
            Member Since
          </div>
          <p className="mt-1.5 text-sm font-semibold text-gray-800">
            {formatMemberSince(profile.createdAt)}
          </p>
        </div>
      </div>
    </section>
  );
}
