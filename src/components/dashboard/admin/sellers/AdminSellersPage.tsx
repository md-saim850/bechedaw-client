"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AlertTriangle, Loader2, RotateCcw, Store } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  approveAdminSeller,
  getAdminSellers,
  reviewAdminSellerApplication,
  updateAdminSellerBanStatus,
  updateAdminSellerSuspension,
} from "@/lib/admin-sellers";
import { cn } from "@/lib/utils";
import { EmptySellersState } from "./EmptySellersState";
import { SellerConfirmDialog } from "./SellerConfirmDialog";
import { SellerDetails } from "./SellerDetails";
import { SellersPagination } from "./SellersPagination";
import { SellersSearch } from "./SellersSearch";
import { SellersSkeleton } from "./SellersSkeleton";
import { SellerStatusFilter } from "./SellerStatusFilter";
import { SellersTable } from "./SellersTable";
import type {
  AdminSeller,
  AdminSellerAction,
  AdminSellersMeta,
  AdminSellerStatusFilter,
} from "./types";

const PAGE_SIZE = 10;

const EMPTY_META: AdminSellersMeta = {
  page: 1,
  limit: PAGE_SIZE,
  total: 0,
  totalPages: 0,
  hasNextPage: false,
  hasPreviousPage: false,
};

export function AdminSellersPage() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [statusFilter, setStatusFilter] =
    useState<AdminSellerStatusFilter>("all");
  const [page, setPage] = useState(1);

  const [sellers, setSellers] = useState<AdminSeller[]>([]);
  const [meta, setMeta] = useState<AdminSellersMeta>(EMPTY_META);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const [detailsId, setDetailsId] = useState<string | null>(null);
  const [detailRefreshKey, setDetailRefreshKey] = useState(0);

  const [confirmTarget, setConfirmTarget] = useState<AdminSeller | null>(null);
  const [confirmAction, setConfirmAction] =
    useState<AdminSellerAction | null>(null);
  const [actionSubmitting, setActionSubmitting] = useState(false);
  const submittingRef = useRef(false);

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

    getAdminSellers({
      q: debouncedSearch,
      status: statusFilter,
      page,
      limit: PAGE_SIZE,
    })
      .then((result) => {
        if (!active) return;
        setSellers(result.items);
        setMeta(result.meta);
      })
      .catch((loadError) => {
        if (!active) return;
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Unable to load sellers",
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [debouncedSearch, statusFilter, page, reloadKey]);

  useEffect(() => {
    if (loading) return;
    const maxPage = Math.max(1, meta.totalPages);
    if (page > maxPage) setPage(maxPage);
  }, [loading, meta.totalPages, page]);

  const retry = useCallback(() => {
    setReloadKey((key) => key + 1);
  }, []);

  const clearFilters = useCallback(() => {
    setSearch("");
    setDebouncedSearch("");
    setStatusFilter("all");
    setPage(1);
  }, []);

  const handleStatusChange = useCallback(
    (value: AdminSellerStatusFilter) => {
      setStatusFilter(value);
      setPage(1);
    },
    [],
  );

  const openDetails = useCallback((seller: AdminSeller) => {
    setDetailsId(seller._id);
  }, []);

  const closeDetails = useCallback(() => {
    setDetailsId(null);
  }, []);

  const requestAction = useCallback(
    (seller: AdminSeller, action: AdminSellerAction) => {
      setConfirmTarget(seller);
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
      if (
        !confirmTarget ||
        !confirmAction ||
        actionSubmitting ||
        submittingRef.current
      ) {
        return;
      }

      const target = confirmTarget;
      const action = confirmAction;
      const label =
        target.businessName || target.name || target.email || "Seller";
      const rejectionReason = payload?.rejectionReason?.trim() ?? "";

      if (action === "reject" && !rejectionReason) {
        toast.error("Rejection reason is required");
        return;
      }

      submittingRef.current = true;
      setActionSubmitting(true);

      try {
        let updated: AdminSeller | null = null;

        switch (action) {
          case "approve":
            updated = await approveAdminSeller(target._id);
            toast.success(`${label} approved as a seller`);
            break;
          case "reject":
            updated = await reviewAdminSellerApplication(target._id, {
              status: "rejected",
              rejectionReason,
            });
            toast.success(`${label}'s application was rejected`);
            break;
          case "suspend":
            updated = await updateAdminSellerSuspension(target._id, true);
            toast.success(`${label} has been suspended`);
            break;
          case "reinstate":
            updated = await updateAdminSellerSuspension(target._id, false);
            toast.success(`${label} has been reinstated`);
            break;
          case "ban":
            updated = await updateAdminSellerBanStatus(target._id, true);
            toast.success(`${label} has been banned`);
            break;
          case "unban":
            updated = await updateAdminSellerBanStatus(target._id, false);
            toast.success(`${label} has been unbanned`);
            break;
        }

        if (updated) {
          setSellers((current) =>
            current.map((seller) =>
              seller._id === target._id ? updated! : seller,
            ),
          );
        }

        setConfirmTarget(null);
        setConfirmAction(null);
        setReloadKey((key) => key + 1);
        setDetailRefreshKey((key) => key + 1);
      } catch (actionError) {
        toast.error(
          actionError instanceof Error
            ? actionError.message
            : "Unable to update seller",
        );
      } finally {
        submittingRef.current = false;
        setActionSubmitting(false);
      }
    },
    [confirmTarget, confirmAction, actionSubmitting],
  );

  const hasFilters = Boolean(
    debouncedSearch || search.trim() || statusFilter !== "all",
  );
  const isInitialLoading = loading && sellers.length === 0 && !error;
  const showListSection =
    !error && (meta.total > 0 || sellers.length > 0 || hasFilters);

  return (
    <div className="space-y-6 sm:space-y-7">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-leaf">
            Admin Dashboard
          </p>
          <h1 className="mt-1 text-2xl font-black text-ink sm:text-3xl">
            Seller Management
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-gray-500">
            Review pending sellers, approve or reject seller accounts, inspect
            verification details, and manage approved sellers, suspensions and
            bans.
          </p>
        </div>

        <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-gray-100 bg-white px-3.5 py-2.5 text-sm font-semibold text-gray-700 shadow-sm">
          <Store size={17} className="text-leaf" />
          {meta.total.toLocaleString("en-BD")}{" "}
          {meta.total === 1 ? "seller" : "sellers"}
        </div>
      </header>

      <section className="flex flex-col gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
          <SellersSearch
            value={search}
            onChange={setSearch}
            className="w-full sm:max-w-md"
          />
          <SellerStatusFilter
            value={statusFilter}
            onChange={handleStatusChange}
            disabled={loading && isInitialLoading}
          />
        </div>

        <div className="flex items-center gap-2 text-xs text-gray-500">
          {loading && !isInitialLoading ? (
            <span className="inline-flex items-center gap-1.5 font-medium text-leaf">
              <Loader2 size={14} className="animate-spin" />
              Updating...
            </span>
          ) : (
            <span>Search by business, owner, email or phone.</span>
          )}
        </div>
      </section>

      {isInitialLoading ? (
        <SellersSkeleton />
      ) : error ? (
        <div
          role="alert"
          className="rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm sm:p-12"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500">
            <AlertTriangle size={30} />
          </div>

          <h2 className="mt-4 text-lg font-bold text-gray-900">
            Couldn&apos;t load sellers
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">{error}</p>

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
        <EmptySellersState
          variant={hasFilters ? "no-results" : "empty"}
          onClearFilters={hasFilters ? clearFilters : undefined}
        />
      ) : showListSection ? (
        <section
          className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"
          aria-label="Seller accounts"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 px-5 py-4">
            <div>
              <h2 className="font-bold text-gray-900">Sellers &amp; Applicants</h2>
              <p className="mt-1 text-xs text-gray-500">
                {meta.total} {meta.total === 1 ? "seller" : "sellers"} found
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
            <SellersTable
              sellers={sellers}
              disabled={actionSubmitting}
              onView={openDetails}
              onAction={requestAction}
            />
          </div>

          <SellersPagination
            page={page}
            totalPages={meta.totalPages}
            total={meta.total}
            limit={meta.limit}
            disabled={loading}
            onPageChange={setPage}
          />
        </section>
      ) : null}

      <SellerDetails
        sellerId={detailsId}
        refreshKey={detailRefreshKey}
        modalOpen={Boolean(confirmTarget)}
        disabled={actionSubmitting}
        onClose={closeDetails}
        onAction={requestAction}
      />

      <SellerConfirmDialog
        seller={confirmTarget}
        action={confirmAction}
        isSubmitting={actionSubmitting}
        onClose={closeConfirm}
        onConfirm={handleConfirmAction}
      />
    </div>
  );
}
