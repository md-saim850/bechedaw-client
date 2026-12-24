"use client";

import Image from "next/image";
import { Package } from "lucide-react";

import { ListingStatusBadge } from "@/components/dashboard/seller/listings/ListingStatusBadge";
import {
  formatBDT,
  formatCategoryLabel,
  formatConditionLabel,
  formatDashboardDate,
} from "@/components/dashboard/seller/listings/listing-utils";
import { FeaturedBadge } from "./ListingBadges";
import { ListingActions } from "./ListingActions";
import type { AdminListing, AdminListingAction } from "./types";

interface ListingsTableProps {
  listings: AdminListing[];
  disabled?: boolean;
  onView: (listing: AdminListing) => void;
  onAction: (listing: AdminListing, action: AdminListingAction) => void;
}

export function ListingsTable({
  listings,
  disabled = false,
  onView,
  onAction,
}: ListingsTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[1080px] text-left">
        <caption className="sr-only">
          All marketplace listings with image, title, seller, category, price,
          status, performance, creation date and moderation actions
        </caption>
        <thead>
          <tr className="border-b border-gray-100 bg-gray-50 text-xs font-semibold uppercase tracking-wide text-gray-500">
            <th scope="col" className="rounded-l-xl px-4 py-3">
              Listing
            </th>
            <th scope="col" className="px-4 py-3">
              Seller
            </th>
            <th scope="col" className="px-4 py-3">
              Category
            </th>
            <th scope="col" className="px-4 py-3">
              Price
            </th>
            <th scope="col" className="px-4 py-3">
              Status
            </th>
            <th scope="col" className="px-4 py-3">
              Performance
            </th>
            <th scope="col" className="px-4 py-3">
              Created
            </th>
            <th scope="col" className="rounded-r-xl px-4 py-3 text-right">
              Actions
            </th>
          </tr>
        </thead>

        <tbody>
          {listings.map((listing) => {
            const seller = listing.seller;
            const sellerName = seller?.businessName || "Unknown seller";
            const ownerName = seller?.name || "Unknown owner";
            const sellerMeta = [ownerName, seller?.email]
              .filter(Boolean)
              .join(" · ");

            return (
              <tr
                key={listing._id}
                className="border-b border-gray-100 last:border-0 hover:bg-gray-50/70"
              >
                <td className="px-4 py-4">
                  <div className="flex items-center gap-3">
                    <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-mint text-leaf">
                      {listing.image ? (
                        <Image
                          src={listing.image}
                          alt={listing.title}
                          width={48}
                          height={48}
                          sizes="48px"
                          className="h-12 w-12 object-cover"
                        />
                      ) : (
                        <Package size={19} />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="max-w-56 truncate text-sm font-semibold text-gray-900">
                        {listing.title}
                      </p>
                      <p className="mt-0.5 max-w-56 truncate text-xs text-gray-500">
                        {formatConditionLabel(listing.condition)}
                        {listing.location ? ` · ${listing.location}` : ""}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="px-4 py-4">
                  <div className="min-w-0">
                    <p className="max-w-44 truncate text-sm font-medium text-gray-800">
                      {sellerName}
                    </p>
                    <p className="mt-0.5 max-w-52 truncate text-xs text-gray-500">
                      {sellerMeta}
                    </p>
                  </div>
                </td>

                <td className="whitespace-nowrap px-4 py-4 text-xs text-gray-600">
                  {formatCategoryLabel(listing.categoryId)}
                </td>

                <td className="whitespace-nowrap px-4 py-4 text-sm font-semibold text-gray-900">
                  {formatBDT(listing.price)}
                </td>

                <td className="px-4 py-4">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <ListingStatusBadge status={listing.status} />
                    {listing.isFeatured ? <FeaturedBadge /> : null}
                  </div>
                </td>

                <td className="whitespace-nowrap px-4 py-4 text-xs text-gray-600">
                  <p>{listing.views.toLocaleString("en-BD")} views</p>
                  <p className="mt-0.5 text-gray-400">
                    {listing.ordersCount.toLocaleString("en-BD")}{" "}
                    {listing.ordersCount === 1 ? "order" : "orders"}
                  </p>
                </td>

                <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-600">
                  {formatDashboardDate(listing.createdAt)}
                </td>

                <td className="px-4 py-4 text-right">
                  <div className="flex justify-end">
                    <ListingActions
                      listing={listing}
                      disabled={disabled}
                      onView={() => onView(listing)}
                      onAction={(action) => onAction(listing, action)}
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
