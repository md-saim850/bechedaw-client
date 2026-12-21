"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { AlertTriangle, Loader2, Plus, RotateCcw } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { deleteSellerListing, getSellerListings } from "@/lib/seller-listings";
import { DeleteListingDialog } from "./DeleteListingDialog";
import { EmptyListingsState } from "./EmptyListingsState";
import { ListingDetailsDialog } from "./ListingDetailsDialog";
import { ListingFilters } from "./ListingFilters";
import { ListingsPagination } from "./ListingsPagination";
import { ListingsSkeleton } from "./ListingsSkeleton";
import { ListingsTable } from "./ListingsTable";
import { hasActiveListingFilters } from "./listing-utils";
import type {
  SellerListing,
  SellerListingsFilterValues,
  SellerListingsMeta,
} from "./types";

const PAGE_SIZE = 10;

const DEFAULT_FILTERS: SellerListingsFilterValues = {
  search: "",
  status: "all",
  categoryId: "",
  sort: "newest",
};

const EMPTY_META: SellerListingsMeta = {
  page: 1,
  limit: PAGE_SIZE,
  total: 0,
  totalPages: 0,
  hasNextPage: false,
  hasPreviousPage: false,
  categories: [],
};

export function SellerListingsPage() {
  const [filters, setFilters] = useState<SellerListingsFilterValues>({
    ...DEFAULT_FILTERS,
  });
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [page, setPage] = useState(1);

  const [items, setItems] = useState<SellerListing[]>([]);
  const [meta, setMeta] = useState<SellerListingsMeta>(EMPTY_META);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const [deleteTarget, setDeleteTarget] = useState<SellerListing | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [detailsId, setDetailsId] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(filters.search.trim());
      setPage(1);
    }, 350);

    return () => clearTimeout(timer);
  }, [filters.search]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    getSellerListings({
      q: debouncedSearch,
      status: filters.status,
      categoryId: filters.categoryId || undefined,
      sort: filters.sort,
      page,
      limit: PAGE_SIZE,
    })
      .then((result) => {
        if (!active) return;
        setItems(result.items);
        setMeta(result.meta);
      })
      .catch((loadError) => {
        if (!active) return;
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Unable to load your listings",
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [
    debouncedSearch,
    filters.status,
    filters.categoryId,
    filters.sort,
    page,
    reloadKey,
  ]);

  useEffect(() => {
    if (loading) return;
    const maxPage = Math.max(1, meta.totalPages);
    if (page > maxPage) setPage(maxPage);
  }, [loading, meta.totalPages, page]);

  const handleFiltersChange = useCallback(
    (patch: Partial<SellerListingsFilterValues>) => {
      setFilters((previous) => ({ ...previous, ...patch }));
      if (
        patch.status !== undefined ||
        patch.categoryId !== undefined ||
        patch.sort !== undefined
      ) {
        setPage(1);
      }
    },
    [],
  );

  const clearFilters = useCallback(() => {
    setFilters({ ...DEFAULT_FILTERS });
    setDebouncedSearch("");
    setPage(1);
  }, []);

  const handlePageChange = useCallback((nextPage: number) => {
    setPage(nextPage);
  }, []);

  const retry = useCallback(() => {
    setReloadKey((key) => key + 1);
  }, []);

  const openDeleteDialog = useCallback((listing: SellerListing) => {
    setDeleteTarget(listing);
  }, []);

  const closeDeleteDialog = useCallback(() => {
    setDeleteTarget(null);
  }, []);

  const openDetailsDialog = useCallback((listing: SellerListing) => {
    setDetailsId(listing._id);
  }, []);

  const closeDetailsDialog = useCallback(() => {
    setDetailsId(null);
  }, []);

  const handleConfirmDelete = useCallback(async () => {
    if (!deleteTarget || isDeleting) return;

    const target = deleteTarget;
    setIsDeleting(true);

    try {
      const result = await deleteSellerListing(target._id);

      toast.success(
        result.hasOrders
          ? `Listing deleted. ${result.ordersPreserved} ${
              result.ordersPreserved === 1 ? "order record was" : "order records were"
            } preserved.`
          : "Listing deleted successfully",
      );

      setDeleteTarget(null);

      if (items.length === 1 && page > 1) {
        setPage((current) => Math.max(1, current - 1));
      } else {
        setReloadKey((key) => key + 1);
      }
    } catch (deleteError) {
      toast.error(
        deleteError instanceof Error
          ? deleteError.message
          : "Unable to delete listing",
      );
    } finally {
      setIsDeleting(false);
    }
  }, [deleteTarget, isDeleting, items.length, page]);

  const hasActiveFilters = hasActiveListingFilters(filters);
  const showFilters =
    !error && (meta.total > 0 || items.length > 0 || hasActiveFilters);
  const isInitialLoading = loading && items.length === 0;

  return (
    <div className="space-y-6 sm:space-y-7">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-leaf">
            Seller Dashboard
          </p>
          <h1 className="mt-1 text-2xl font-black text-ink sm:text-3xl">
            My Listings
          </h1>
          <p className="mt-1.5 max-w-xl text-sm text-gray-500">
            Manage your listings, review their status and remove items you no
            longer want to sell.
          </p>
        </div>

        <Link
          href="/dashboard/seller/listings/create"
          className="inline-flex w-fit items-center justify-center gap-2 rounded-xl bg-leaf px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-leaf/90"
        >
          <Plus size={16} />
          Create Listing
        </Link>
      </header>

      {showFilters ? (
        <ListingFilters
          filters={filters}
          categories={meta.categories}
          hasActiveFilters={hasActiveFilters}
          onChange={handleFiltersChange}
          onClear={clearFilters}
        />
      ) : null}

      {isInitialLoading ? (
        <ListingsSkeleton />
      ) : error ? (
        <div
          role="alert"
          className="rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm sm:p-12"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500">
            <AlertTriangle size={30} />
          </div>

          <h2 className="mt-4 text-lg font-bold text-gray-900">
            Couldn&apos;t load your listings
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">
            {error}
          </p>

          <Button
            type="button"
            onClick={retry}
            className="mt-5 rounded-xl bg-leaf text-white hover:bg-leaf/90"
          >
            <RotateCcw />
            Try again
          </Button>
        </div>
      ) : meta.total === 0 ? (
        <EmptyListingsState
          variant={hasActiveFilters ? "no-results" : "empty"}
          onClearFilters={clearFilters}
        />
      ) : (
        <section
          className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"
          aria-label="Your listings"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 px-5 py-4">
            <div>
              <h2 className="font-bold text-gray-900">All Listings</h2>
              <p className="mt-1 text-xs text-gray-500">
                {meta.total} {meta.total === 1 ? "listing" : "listings"} found
              </p>
            </div>

            {loading ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-leaf">
                <Loader2 size={14} className="animate-spin" />
                Updating...
              </span>
            ) : null}
          </div>

          <div
            className={cn(
              "transition-opacity",
              loading && "pointer-events-none opacity-60",
            )}
          >
            <ListingsTable
              listings={items}
              deletingId={isDeleting ? deleteTarget?._id ?? null : null}
              onView={openDetailsDialog}
              onDelete={openDeleteDialog}
            />
          </div>

          <ListingsPagination
            page={page}
            totalPages={meta.totalPages}
            total={meta.total}
            limit={meta.limit}
            disabled={loading}
            onPageChange={handlePageChange}
          />
        </section>
      )}

      <DeleteListingDialog
        listing={deleteTarget}
        isDeleting={isDeleting}
        onClose={closeDeleteDialog}
        onConfirm={handleConfirmDelete}
      />

      <ListingDetailsDialog
        listingId={detailsId}
        onClose={closeDetailsDialog}
      />
    </div>
  );
}
