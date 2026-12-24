"use client";

import { useCallback, useEffect, useState } from "react";
import { AlertTriangle, Loader2, Package, RotateCcw } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  featureAdminListing,
  getAdminListings,
  removeAdminListing,
  reviewAdminListing,
} from "@/lib/admin-listings";
import { cn } from "@/lib/utils";
import { EmptyListingsState } from "./EmptyListingsState";
import { ListingConfirmDialog } from "./ListingConfirmDialog";
import { ListingDetails } from "./ListingDetails";
import { ListingsFilters } from "./ListingsFilters";
import { ListingsPagination } from "./ListingsPagination";
import { ListingsSearch } from "./ListingsSearch";
import { ListingsSkeleton } from "./ListingsSkeleton";
import { ListingsTable } from "./ListingsTable";
import type {
  AdminListing,
  AdminListingAction,
  AdminListingFilterValues,
  AdminListingsMeta,
} from "./types";

const PAGE_SIZE = 10;

const DEFAULT_FILTERS: AdminListingFilterValues = {
  status: "all",
  categoryId: "",
  sort: "newest",
};

const EMPTY_META: AdminListingsMeta = {
  page: 1,
  limit: PAGE_SIZE,
  total: 0,
  totalPages: 0,
  hasNextPage: false,
  hasPreviousPage: false,
  categories: [],
};

export function AdminListingsPage() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [filters, setFilters] =
    useState<AdminListingFilterValues>(DEFAULT_FILTERS);
  const [page, setPage] = useState(1);

  const [listings, setListings] = useState<AdminListing[]>([]);
  const [meta, setMeta] = useState<AdminListingsMeta>(EMPTY_META);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const [detailsId, setDetailsId] = useState<string | null>(null);
  const [detailRefreshKey, setDetailRefreshKey] = useState(0);

  const [confirmTarget, setConfirmTarget] = useState<AdminListing | null>(
    null,
  );
  const [confirmAction, setConfirmAction] =
    useState<AdminListingAction | null>(null);
  const [actionSubmitting, setActionSubmitting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, 350);

    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    getAdminListings({
      q: debouncedSearch,
      status: filters.status,
      categoryId: filters.categoryId || undefined,
      sort: filters.sort,
      page,
      limit: PAGE_SIZE,
    })
      .then((result) => {
        if (!active) return;
        setListings(result.items);
        setMeta(result.meta);
      })
      .catch((loadError) => {
        if (!active) return;
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Unable to load listings",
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

  const retry = useCallback(() => {
    setReloadKey((key) => key + 1);
  }, []);

  const handleFilterChange = useCallback(
    (patch: Partial<AdminListingFilterValues>) => {
      setFilters((current) => ({ ...current, ...patch }));
      setPage(1);
    },
    [],
  );

  const clearFilters = useCallback(() => {
    setSearch("");
    setDebouncedSearch("");
    setFilters(DEFAULT_FILTERS);
    setPage(1);
  }, []);

  const openDetails = useCallback((listing: AdminListing) => {
    setDetailsId(listing._id);
  }, []);

  const closeDetails = useCallback(() => {
    setDetailsId(null);
  }, []);

  const requestAction = useCallback(
    (listing: AdminListing, action: AdminListingAction) => {
      setConfirmTarget(listing);
      setConfirmAction(action);
    },
    [],
  );

  const closeConfirm = useCallback(() => {
    if (actionSubmitting) return;
    setConfirmTarget(null);
    setConfirmAction(null);
  }, [actionSubmitting]);

  const handleConfirmAction = useCallback(
    async (payload?: { rejectionReason?: string }) => {
      if (!confirmTarget || !confirmAction || actionSubmitting) return;

      const target = confirmTarget;
      const action = confirmAction;
      setActionSubmitting(true);

      try {
        let removed = false;

        switch (action) {
          case "approve":
            await reviewAdminListing(target._id, { status: "approved" });
            toast.success(`“${target.title}” approved`);
            break;
          case "reject": {
            const rejectionReason = payload?.rejectionReason?.trim() ?? "";
            if (!rejectionReason) {
              toast.error("Rejection reason is required");
              return;
            }
            await reviewAdminListing(target._id, {
              status: "rejected",
              rejectionReason,
            });
            toast.success(`“${target.title}” rejected`);
            break;
          }
          case "feature":
            await featureAdminListing(target._id, true);
            toast.success(`“${target.title}” is now featured`);
            break;
          case "unfeature":
            await featureAdminListing(target._id, false);
            toast.success(`“${target.title}” removed from featured`);
            break;
          case "remove":
            await removeAdminListing(target._id);
            toast.success(`“${target.title}” removed`);
            removed = true;
            break;
        }

        setConfirmTarget(null);
        setConfirmAction(null);
        setReloadKey((key) => key + 1);

        if (removed) {
          setDetailsId((current) => (current === target._id ? null : current));
        } else {
          setDetailRefreshKey((key) => key + 1);
        }
      } catch (actionError) {
        toast.error(
          actionError instanceof Error
            ? actionError.message
            : "Unable to update listing",
        );
      } finally {
        setActionSubmitting(false);
      }
    },
    [confirmTarget, confirmAction, actionSubmitting],
  );

  const hasFilters = Boolean(
    debouncedSearch ||
      search.trim() ||
      filters.status !== "all" ||
      filters.categoryId ||
      filters.sort !== "newest",
  );
  const isInitialLoading = loading && listings.length === 0 && !error;
  const showListSection =
    !error && (meta.total > 0 || listings.length > 0 || hasFilters);

  return (
    <div className="space-y-6 sm:space-y-7">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-leaf">
            Admin Dashboard
          </p>
          <h1 className="mt-1 text-2xl font-black text-ink sm:text-3xl">
            Listing Management
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-gray-500">
            Review all marketplace listings, approve or reject pending
            submissions, feature standout items, and remove inappropriate
            listings.
          </p>
        </div>

        <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-gray-100 bg-white px-3.5 py-2.5 text-sm font-semibold text-gray-700 shadow-sm">
          <Package size={17} className="text-leaf" />
          {meta.total.toLocaleString("en-BD")}{" "}
          {meta.total === 1 ? "listing" : "listings"}
        </div>
      </header>

      <section className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <ListingsSearch
            value={search}
            onChange={setSearch}
            className="w-full lg:max-w-md"
          />

          <div className="flex items-center gap-2 text-xs text-gray-500">
            {loading && !isInitialLoading ? (
              <span className="inline-flex items-center gap-1.5 font-medium text-leaf">
                <Loader2 size={14} className="animate-spin" />
                Updating...
              </span>
            ) : (
              <span>Search by listing title, seller, email or phone.</span>
            )}
          </div>
        </div>
      </section>

      <ListingsFilters
        filters={filters}
        categories={meta.categories}
        hasActiveFilters={hasFilters}
        disabled={loading && isInitialLoading}
        onChange={handleFilterChange}
        onClear={clearFilters}
      />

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
            Couldn&apos;t load listings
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
          variant={hasFilters ? "no-results" : "empty"}
          onClearFilters={hasFilters ? clearFilters : undefined}
        />
      ) : showListSection ? (
        <section
          className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"
          aria-label="Platform listings"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 px-5 py-4">
            <div>
              <h2 className="font-bold text-gray-900">All Listings</h2>
              <p className="mt-1 text-xs text-gray-500">
                {meta.total.toLocaleString("en-BD")}{" "}
                {meta.total === 1 ? "listing" : "listings"} found
                {debouncedSearch ? ` for “${debouncedSearch}”` : ""}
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
              listings={listings}
              disabled={actionSubmitting}
              onView={openDetails}
              onAction={requestAction}
            />
          </div>

          <ListingsPagination
            page={page}
            totalPages={meta.totalPages}
            total={meta.total}
            limit={meta.limit}
            disabled={loading}
            onPageChange={setPage}
          />
        </section>
      ) : null}

      <ListingDetails
        listingId={detailsId}
        refreshKey={detailRefreshKey}
        modalOpen={Boolean(confirmTarget)}
        disabled={actionSubmitting}
        onClose={closeDetails}
        onAction={requestAction}
      />

      <ListingConfirmDialog
        listing={confirmTarget}
        action={confirmAction}
        isSubmitting={actionSubmitting}
        onClose={closeConfirm}
        onConfirm={handleConfirmAction}
      />
    </div>
  );
}
