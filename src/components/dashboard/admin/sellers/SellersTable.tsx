import Image from "next/image";
import { Store } from "lucide-react";

import { formatDashboardDate } from "@/components/dashboard/seller/dashboard-format";
import { SellerActions } from "./SellerActions";
import {
  SellerAccountStatusBadge,
  SellerStatusBadge,
} from "./SellerBadges";
import type { AdminSeller, AdminSellerAction } from "./types";

interface SellersTableProps {
  sellers: AdminSeller[];
  disabled?: boolean;
  onView: (seller: AdminSeller) => void;
  onAction: (seller: AdminSeller, action: AdminSellerAction) => void;
}

export function SellersTable({
  sellers,
  disabled = false,
  onView,
  onAction,
}: SellersTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[880px] text-left">
        <thead>
          <tr className="border-b border-gray-100 bg-gray-50 text-xs font-semibold uppercase tracking-wide text-gray-500">
            <th className="rounded-l-xl px-4 py-3">Seller</th>
            <th className="px-4 py-3">Seller Status</th>
            <th className="px-4 py-3">Application</th>
            <th className="px-4 py-3">Account</th>
            <th className="px-4 py-3">Applied</th>
            <th className="rounded-r-xl px-4 py-3 text-right">Actions</th>
          </tr>
        </thead>

        <tbody>
          {sellers.map((seller) => {
            const displayName = seller.businessName || seller.name || "Unnamed seller";
            const ownerName = seller.name || "Unnamed owner";
            const dateValue = seller.appliedAt || seller.createdAt;

            return (
              <tr
                key={seller._id}
                className="border-b border-gray-100 last:border-0 hover:bg-gray-50/70"
              >
                <td className="px-4 py-4">
                  <div className="flex items-center gap-3">
                    <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-mint text-leaf">
                      {seller.logo ? (
                        <Image
                          src={seller.logo}
                          alt={displayName}
                          fill
                          sizes="40px"
                          className="object-cover"
                        />
                      ) : (
                        <Store size={18} />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="max-w-56 truncate text-sm font-semibold text-gray-900">
                        {displayName}
                      </p>
                      <p className="mt-0.5 max-w-64 truncate text-xs text-gray-500">
                        {ownerName}
                        {seller.email ? ` · ${seller.email}` : ""}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="px-4 py-4">
                  <SellerStatusBadge status={seller.sellerStatus} />
                </td>

                <td className="px-4 py-4">
                  {seller.hasApplication ? (
                    <span className="inline-flex items-center rounded-full border border-gray-200 bg-gray-50 px-2.5 py-0.5 text-xs font-medium capitalize text-gray-600">
                      {seller.applicationStatus ?? "pending"}
                    </span>
                  ) : (
                    <span className="text-xs text-gray-400">
                      No application
                    </span>
                  )}
                </td>

                <td className="px-4 py-4">
                  <SellerAccountStatusBadge isBanned={seller.isBanned} />
                </td>

                <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-600">
                  {formatDashboardDate(dateValue)}
                </td>

                <td className="px-4 py-4 text-right">
                  <div className="flex justify-end">
                    <SellerActions
                      seller={seller}
                      disabled={disabled}
                      onView={() => onView(seller)}
                      onAction={(action) => onAction(seller, action)}
                    />
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
