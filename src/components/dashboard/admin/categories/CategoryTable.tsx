"use client";

import { useState } from "react";
import {
  ImageOff,
  Loader2,
  Package,
  Pencil,
  Power,
  PowerOff,
  Trash2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { formatDashboardDate } from "@/components/dashboard/seller/dashboard-format";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { AdminCategory } from "./types";

interface CategoryTableProps {
  categories: AdminCategory[];
  disabled?: boolean;
  statusUpdatingId?: string | null;
  onEdit: (category: AdminCategory) => void;
  onToggleStatus: (category: AdminCategory) => void;
  onDelete: (category: AdminCategory) => void;
}

function CategoryThumbnail({ category }: { category: AdminCategory }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-mint text-leaf">
      {category.image && !imageFailed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={category.image}
          alt={category.name}
          className="h-12 w-12 object-cover"
          onError={() => setImageFailed(true)}
        />
      ) : category.image ? (
        <ImageOff size={19} aria-hidden="true" />
      ) : (
        <Package size={19} aria-hidden="true" />
      )}
    </div>
  );
}

export function CategoryTable({
  categories,
  disabled = false,
  statusUpdatingId = null,
  onEdit,
  onToggleStatus,
  onDelete,
}: CategoryTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[860px] text-left">
        <caption className="sr-only">
          Marketplace categories with image, name, description, status, listing
          count, creation date and management actions
        </caption>
        <thead>
          <tr className="border-b border-gray-100 bg-gray-50 text-xs font-semibold uppercase tracking-wide text-gray-500">
            <th scope="col" className="rounded-l-xl px-4 py-3">
              Category
            </th>
            <th scope="col" className="px-4 py-3">
              Status
            </th>
            <th scope="col" className="px-4 py-3">
              Listings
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
          {categories.map((category) => {
            const hasListings = category.listingCount > 0;
            const updatingStatus = statusUpdatingId === category._id;
            const rowDisabled = disabled || statusUpdatingId !== null;

            return (
              <tr
                key={category._id}
                className="border-b border-gray-100 last:border-0 hover:bg-gray-50/70"
              >
                <td className="px-4 py-4">
                  <div className="flex items-center gap-3">
                    <CategoryThumbnail category={category} />
                    <div className="min-w-0">
                      <p className="max-w-64 truncate text-sm font-semibold text-gray-900">
                        {category.name}
                      </p>
                      <p className="mt-0.5 max-w-80 truncate text-xs text-gray-500">
                        {category.description || "No description provided."}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="px-4 py-4">
                  <Badge
                    variant="outline"
                    className={cn(
                      "gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold",
                      category.isActive
                        ? "border-green-200 bg-green-50 text-green-700"
                        : "border-gray-200 bg-gray-50 text-gray-600",
                    )}
                  >
                    <span
                      className={cn(
                        "h-1.5 w-1.5 rounded-full",
                        category.isActive ? "bg-green-500" : "bg-gray-400",
                      )}
                    />
                    {category.isActive ? "Active" : "Inactive"}
                  </Badge>
                </td>

                <td className="whitespace-nowrap px-4 py-4">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-gray-50 px-2.5 py-1 text-xs font-semibold text-gray-700">
                    <Package size={13} className="text-leaf" />
                    {category.listingCount.toLocaleString("en-BD")}{" "}
                    {category.listingCount === 1 ? "listing" : "listings"}
                  </span>
                </td>

                <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-600">
                  {formatDashboardDate(category.createdAt)}
                </td>

                <td className="px-4 py-4 text-right">
                  <div className="flex justify-end gap-1.5">
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={() => onEdit(category)}
                      disabled={rowDisabled}
                      title="Edit category"
                      aria-label={`Edit ${category.name}`}
                      className="h-8 w-8 rounded-lg border-gray-200 text-gray-600 hover:border-leaf hover:text-leaf"
                    >
                      <Pencil size={14} />
                    </Button>

                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={() => onToggleStatus(category)}
                      disabled={rowDisabled}
                      title={
                        category.isActive
                          ? "Deactivate category"
                          : "Activate category"
                      }
                      aria-label={
                        category.isActive
                          ? `Deactivate ${category.name}`
                          : `Activate ${category.name}`
                      }
                      className={cn(
                        "h-8 w-8 rounded-lg",
                        category.isActive
                          ? "border-amber-200 text-amber-700 hover:bg-amber-50 hover:text-amber-800"
                          : "border-green-200 text-green-700 hover:bg-green-50 hover:text-green-800",
                      )}
                    >
                      {updatingStatus ? (
                        <Loader2 size={14} className="animate-spin" />
                      ) : category.isActive ? (
                        <PowerOff size={14} />
                      ) : (
                        <Power size={14} />
                      )}
                    </Button>

                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={() => onDelete(category)}
                      disabled={rowDisabled || hasListings}
                      title={
                        hasListings
                          ? "Remove attached listings before deleting this category"
                          : "Delete category"
                      }
                      aria-label={`Delete ${category.name}`}
                      className="h-8 w-8 rounded-lg border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700"
                    >
                      <Trash2 size={14} />
                    </Button>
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
