"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Eye, Loader2, Package, Pencil, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ListingStatusBadge } from "./ListingStatusBadge";
import {
  formatBDT,
  formatCategoryLabel,
  formatDashboardDate,
} from "./listing-utils";
import type { SellerListing } from "./types";

interface ListingTableRowProps {
  listing: SellerListing;
  isDeleting?: boolean;
  onView: (listing: SellerListing) => void;
  onDelete: (listing: SellerListing) => void;
}

export function ListingTableRow({
  listing,
  isDeleting = false,
  onView,
  onDelete,
}: ListingTableRowProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = Boolean(listing.image) && !imageFailed;

  return (
    <tr
      className={
        isDeleting
          ? "border-b border-gray-100 bg-gray-50/60 opacity-60 last:border-0"
          : "border-b border-gray-100 transition hover:bg-green-50/30 last:border-0"
      }
      aria-busy={isDeleting}
    >
      <td className="px-5 py-4">
        <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl bg-mint text-leaf">
          {showImage ? (
            <Image
              src={listing.image as string}
              alt={listing.title}
              width={48}
              height={48}
              sizes="48px"
              className="h-12 w-12 object-cover"
              onError={() => setImageFailed(true)}
            />
          ) : (
            <Package size={20} aria-hidden="true" />
          )}
        </div>
      </td>

      <td className="px-5 py-4">
        <div className="min-w-[180px] max-w-[260px]">
          <p className="truncate text-sm font-semibold text-gray-900">
            {listing.title}
          </p>
          <p className="mt-1 truncate text-xs text-gray-500">
            {listing.location || "Location not specified"}
            {listing.condition
              ? ` · ${listing.condition.replace(/-/g, " ")}`
              : ""}
          </p>
        </div>
      </td>

      <td className="px-5 py-4 text-sm text-gray-600">
        {formatCategoryLabel(listing.categoryId)}
      </td>

      <td className="whitespace-nowrap px-5 py-4 text-sm font-bold text-leaf">
        {formatBDT(listing.price)}
      </td>

      <td className="px-5 py-4">
        <div className="flex flex-col items-start gap-1">
          <ListingStatusBadge status={listing.status} />
          {listing.hasOrders ? (
            <span className="text-[11px] text-gray-400">
              {listing.ordersCount}{" "}
              {listing.ordersCount === 1 ? "order" : "orders"}
            </span>
          ) : null}
        </div>
      </td>

      <td className="px-5 py-4">
        <span className="inline-flex items-center gap-1.5 text-sm text-gray-600">
          <Eye size={14} aria-hidden="true" className="text-gray-400" />
          {listing.views.toLocaleString("en-BD")}
        </span>
      </td>

      <td className="whitespace-nowrap px-5 py-4 text-sm text-gray-600">
        {formatDashboardDate(listing.createdAt)}
      </td>

      <td className="px-5 py-4">
        <div className="flex items-center gap-1.5">
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => onView(listing)}
            title="View Details"
            aria-label={`View details for ${listing.title}`}
            className="h-8 w-8 rounded-lg border-gray-200 text-gray-600 hover:border-leaf hover:bg-green-50 hover:text-leaf"
          >
            <Eye size={15} />
          </Button>

          <Button
            asChild
            variant="outline"
            size="icon"
            title="Edit Listing"
            aria-label={`Edit ${listing.title}`}
            className="h-8 w-8 rounded-lg border-gray-200 text-gray-600 hover:border-leaf hover:bg-green-50 hover:text-leaf"
          >
            <Link href={`/dashboard/seller/listings/${listing._id}/edit`}>
              <Pencil size={15} />
            </Link>
          </Button>

          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => onDelete(listing)}
            disabled={isDeleting}
            title="Delete Listing"
            aria-label={`Delete ${listing.title}`}
            className="h-8 w-8 rounded-lg border-gray-200 text-gray-600 hover:border-red-200 hover:bg-red-50 hover:text-red-600"
          >
            {isDeleting ? (
              <Loader2 size={15} className="animate-spin" />
            ) : (
              <Trash2 size={15} />
            )}
          </Button>
        </div>
      </td>
    </tr>
  );
}
