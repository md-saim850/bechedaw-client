"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  AlertTriangle,
  BadgeCheck,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  Loader2,
  Mail,
  MapPin,
  Package,
  Phone,
  Receipt,
  RotateCcw,
  ShieldCheck,
  Store,
  X,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ListingStatusBadge } from "@/components/dashboard/seller/listings/ListingStatusBadge";
import { OrderStatusBadge } from "@/components/dashboard/seller/sales/OrderStatusBadge";
import { PaymentStatusBadge } from "@/components/dashboard/seller/sales/PaymentStatusBadge";
import {
  formatCategoryLabel,
  formatConditionLabel,
} from "@/components/dashboard/seller/listings/listing-utils";
import {
  formatBDT,
  formatDashboardDate,
} from "@/components/dashboard/seller/dashboard-format";
import type { SellerListing } from "@/components/dashboard/seller/listings/types";
import type { SellerSale } from "@/components/dashboard/seller/sales/types";
import {
  getAdminSeller,
  getAdminSellerDocument,
  getAdminSellerListings,
  getAdminSellerSales,
} from "@/lib/admin-sellers";
import { cn } from "@/lib/utils";
import { SellerActions } from "./SellerActions";
import {
  SellerAccountStatusBadge,
  SellerStatusBadge,
} from "./SellerBadges";
import type {
  AdminSeller,
  AdminSellerAction,
  AdminSellerDetail,
  AdminSellersMeta,
} from "./types";

interface SellerDetailsProps {
  sellerId: string | null;
  refreshKey?: number;
  modalOpen?: boolean;
  disabled?: boolean;
  onClose: () => void;
  onAction: (seller: AdminSeller, action: AdminSellerAction) => void;
}

type DetailTab = "overview" | "listings" | "sales";

const SUB_PAGE_SIZE = 5;

const EMPTY_META: AdminSellersMeta = {
  page: 1,
  limit: SUB_PAGE_SIZE,
  total: 0,
  totalPages: 0,
  hasNextPage: false,
  hasPreviousPage: false,
};

type DocumentState =
  | { status: "idle" }
  | { status: "loading" }
  | {
      status: "ready";
      url: string;
      contentType: string;
      filename: string | null;
    }
  | { status: "error"; message: string };

const TABS: Array<{ value: DetailTab; label: string; icon: typeof Store }> = [
  { value: "overview", label: "Overview", icon: ShieldCheck },
  { value: "listings", label: "Listings", icon: Package },
  { value: "sales", label: "Sales", icon: Receipt },
];

function SubPagination({
  page,
  totalPages,
  loading,
  onPageChange,
}: {
  page: number;
  totalPages: number;
  loading: boolean;
  onPageChange: (page: number) => void;
}) {
  if (totalPages <= 1) return null;
  return (
    <div className="mt-3 flex items-center justify-between gap-2">
      <p className="text-xs text-gray-500">
        Page <span className="font-semibold text-gray-700">{page}</span> of{" "}
        <span className="font-semibold text-gray-700">{totalPages}</span>
      </p>
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, page - 1))}
          disabled={page <= 1 || loading}
          aria-label="Previous page"
          className="inline-flex h-8 items-center gap-1 rounded-lg border border-gray-200 px-2 text-xs font-semibold text-gray-600 transition hover:border-leaf hover:text-leaf disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft size={14} />
          Prev
        </button>
        <button
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, page + 1))}
          disabled={page >= totalPages || loading}
          aria-label="Next page"
          className="inline-flex h-8 items-center gap-1 rounded-lg border border-gray-200 px-2 text-xs font-semibold text-gray-600 transition hover:border-leaf hover:text-leaf disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next
          <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  accent = false,
}: {
  label: string;
  value: string | number;
  accent?: boolean;
}) {
  return (
    <div className="rounded-xl border border-gray-100 bg-white p-3.5 shadow-sm">
      <p className="text-xs font-medium text-gray-500">{label}</p>
      <p
        className={cn(
          "mt-1 text-lg font-bold",
          accent ? "text-leaf" : "text-gray-900",
        )}
      >
        {value}
      </p>
    </div>
  );
}

export function SellerDetails({
  sellerId,
  refreshKey = 0,
  modalOpen = false,
  disabled = false,
  onClose,
  onAction,
}: SellerDetailsProps) {
  const [mounted, setMounted] = useState(false);
  const [detail, setDetail] = useState<AdminSellerDetail | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState<string | null>(null);
  const [detailReloadKey, setDetailReloadKey] = useState(0);
  const [tab, setTab] = useState<DetailTab>("overview");

  const [sellerDocument, setSellerDocument] = useState<DocumentState>({
    status: "idle",
  });

  const [listings, setListings] = useState<SellerListing[]>([]);
  const [listingsMeta, setListingsMeta] =
    useState<AdminSellersMeta>(EMPTY_META);
  const [listingsPage, setListingsPage] = useState(1);
  const [listingsLoading, setListingsLoading] = useState(false);
  const [listingsError, setListingsError] = useState<string | null>(null);
  const [listingsReloadKey, setListingsReloadKey] = useState(0);

  const [sales, setSales] = useState<SellerSale[]>([]);
  const [salesMeta, setSalesMeta] = useState<AdminSellersMeta>(EMPTY_META);
  const [salesPage, setSalesPage] = useState(1);
  const [salesLoading, setSalesLoading] = useState(false);
  const [salesError, setSalesError] = useState<string | null>(null);
  const [salesReloadKey, setSalesReloadKey] = useState(0);

  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setTab("overview");
    setListingsPage(1);
    setSalesPage(1);
    setListings([]);
    setListingsError(null);
    setSales([]);
    setSalesError(null);
    setListingsMeta(EMPTY_META);
    setSalesMeta(EMPTY_META);
  }, [sellerId]);

  useEffect(() => {
    if (!sellerId) {
      setDetail(null);
      setDetailError(null);
      return;
    }

    let active = true;
    setDetailLoading(true);
    setDetailError(null);

    getAdminSeller(sellerId)
      .then((result) => {
        if (active) setDetail(result);
      })
      .catch((loadError) => {
        if (!active) return;
        setDetail(null);
        setDetailError(
          loadError instanceof Error
            ? loadError.message
            : "Unable to load seller details",
        );
      })
      .finally(() => {
        if (active) setDetailLoading(false);
      });

    return () => {
      active = false;
    };
  }, [sellerId, refreshKey, detailReloadKey]);

  useEffect(() => {
    if (detailLoading || !sellerId || !detail?.hasDocument) {
      setSellerDocument({ status: "idle" });
      return;
    }

    let active = true;
    let objectUrl: string | null = null;
    setSellerDocument({ status: "loading" });

    getAdminSellerDocument(sellerId)
      .then((doc) => {
        if (!active) return;
        objectUrl = URL.createObjectURL(doc.blob);
        setSellerDocument({
          status: "ready",
          url: objectUrl,
          contentType: doc.contentType,
          filename: doc.filename,
        });
      })
      .catch((loadError) => {
        if (!active) return;
        setSellerDocument({
          status: "error",
          message:
            loadError instanceof Error
              ? loadError.message
              : "Unable to load verification document",
        });
      });

    return () => {
      active = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [
    sellerId,
    detailLoading,
    detail?.hasDocument,
    refreshKey,
    detailReloadKey,
  ]);

  useEffect(() => {
    if (!sellerId || tab !== "listings") return;

    let active = true;
    setListingsLoading(true);
    setListingsError(null);

    getAdminSellerListings(sellerId, {
      page: listingsPage,
      limit: SUB_PAGE_SIZE,
    })
      .then((result) => {
        if (!active) return;
        setListings(result.items);
        setListingsMeta(result.meta);
      })
      .catch((loadError) => {
        if (!active) return;
        setListings([]);
        setListingsMeta(EMPTY_META);
        setListingsError(
          loadError instanceof Error
            ? loadError.message
            : "Unable to load seller listings",
        );
      })
      .finally(() => {
        if (active) setListingsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [
    sellerId,
    tab,
    listingsPage,
    refreshKey,
    listingsReloadKey,
  ]);

  useEffect(() => {
    if (!sellerId || tab !== "sales") return;

    let active = true;
    setSalesLoading(true);
    setSalesError(null);

    getAdminSellerSales(sellerId, {
      page: salesPage,
      limit: SUB_PAGE_SIZE,
    })
      .then((result) => {
        if (!active) return;
        setSales(result.items);
        setSalesMeta(result.meta);
      })
      .catch((loadError) => {
        if (!active) return;
        setSales([]);
        setSalesMeta(EMPTY_META);
        setSalesError(
          loadError instanceof Error
            ? loadError.message
            : "Unable to load seller sales",
        );
      })
      .finally(() => {
        if (active) setSalesLoading(false);
      });

    return () => {
      active = false;
    };
  }, [sellerId, tab, salesPage, refreshKey, salesReloadKey]);

  const modalOpenRef = useRef(modalOpen);
  const onCloseRef = useRef(onClose);
  modalOpenRef.current = modalOpen;
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!sellerId) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !modalOpenRef.current) {
        onCloseRef.current();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [sellerId]);

  if (!mounted || !sellerId) return null;

  const displayName =
    detail?.businessName || detail?.name || "Unnamed seller";
  const application = detail?.application ?? null;
  const isImageDocument =
    sellerDocument.status === "ready" &&
    sellerDocument.contentType.startsWith("image/");
  const isPdfDocument =
    sellerDocument.status === "ready" &&
    sellerDocument.contentType === "application/pdf";

  return createPortal(
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !disabled) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-2xl"
      >
        <div className="flex items-start justify-between gap-3 border-b border-gray-100 px-5 py-4 sm:px-6">
          <div>
            <h2 id={titleId} className="text-lg font-bold text-gray-900">
              Seller Details
            </h2>
            <p id={descriptionId} className="mt-0.5 text-xs text-gray-500">
              Application review, verification documents, listings and sales.
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            disabled={disabled}
            aria-label="Close seller details"
            className="rounded-lg p-1.5 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600 disabled:opacity-50"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          {detailLoading ? (
            <div
              className="space-y-5 px-5 py-5 sm:px-6"
              aria-busy="true"
              aria-label="Loading seller details"
            >
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 animate-pulse rounded-2xl bg-gray-100" />
                <div className="flex-1 space-y-2">
                  <div className="h-5 w-48 animate-pulse rounded bg-gray-100" />
                  <div className="h-4 w-64 max-w-full animate-pulse rounded bg-gray-100" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                {[0, 1, 2, 3, 4, 5, 6, 7].map((item) => (
                  <div
                    key={item}
                    className="h-20 animate-pulse rounded-xl bg-gray-100"
                  />
                ))}
              </div>
              <div className="h-48 animate-pulse rounded-2xl bg-gray-100" />
            </div>
          ) : detailError ? (
            <div className="px-5 py-6 sm:px-6">
              <div
                role="alert"
                className="rounded-2xl border border-red-100 bg-red-50 p-5 text-center"
              >
                <AlertTriangle
                  size={26}
                  className="mx-auto text-red-500"
                  aria-hidden="true"
                />
                <p className="mt-3 font-semibold text-red-700">
                  Could not load seller details
                </p>
                <p className="mt-1 text-sm text-red-600">{detailError}</p>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setDetailReloadKey((value) => value + 1)}
                  className="mt-4 rounded-xl border-red-200 bg-white text-red-700 hover:bg-red-100"
                >
                  <RotateCcw size={15} />
                  Try again
                </Button>
              </div>
            </div>
          ) : detail ? (
            <div className="space-y-5 px-5 py-5 sm:px-6">
              <div className="rounded-2xl border border-gray-100 bg-gray-50/60 p-4 sm:p-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-mint text-leaf">
                      {detail.logo ? (
                        <Image
                          src={detail.logo}
                          alt={displayName}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      ) : (
                        <Store size={26} />
                      )}
                    </div>

                    <div className="min-w-0">
                      <h3 className="truncate text-lg font-bold text-gray-900">
                        {displayName}
                      </h3>
                      <p className="mt-0.5 flex items-center gap-1.5 truncate text-sm text-gray-500">
                        <Mail size={14} className="shrink-0" />
                        {detail.email || "No email"}
                      </p>
                      <p className="mt-0.5 flex items-center gap-1.5 truncate text-xs text-gray-500">
                        <Store size={13} className="shrink-0" />
                        {detail.name || "Unnamed owner"}
                        {detail.phone ? ` · ${detail.phone}` : ""}
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        <SellerStatusBadge status={detail.sellerStatus} />
                        <SellerAccountStatusBadge isBanned={detail.isBanned} />
                        {application ? (
                          <Badge
                            variant="outline"
                            className="rounded-full border-gray-200 bg-white px-2.5 py-0.5 text-xs font-semibold capitalize text-gray-600"
                          >
                            Application: {application.status}
                          </Badge>
                        ) : (
                          <Badge
                            variant="outline"
                            className="rounded-full border-gray-200 bg-white px-2.5 py-0.5 text-xs font-semibold text-gray-500"
                          >
                            No application
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>

                  <SellerActions
                    seller={detail}
                    showLabels
                    disabled={disabled}
                    onAction={(action) => onAction(detail, action)}
                  />
                </div>
              </div>

              <div
                role="tablist"
                aria-label="Seller detail sections"
                className="flex flex-wrap gap-1.5 border-b border-gray-100 pb-2"
              >
                {TABS.map(({ value, label, icon: Icon }) => {
                  const active = tab === value;
                  return (
                    <button
                      key={value}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setTab(value)}
                      className={cn(
                        "inline-flex h-9 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold transition",
                        active
                          ? "bg-mint text-leaf"
                          : "text-gray-500 hover:bg-gray-50 hover:text-gray-800",
                      )}
                    >
                      <Icon size={15} />
                      {label}
                    </button>
                  );
                })}
              </div>

              {tab === "overview" ? (
                <div className="space-y-5">
                  <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                    <StatCard
                      label="Total Listings"
                      value={detail.stats.totalListings.toLocaleString("en-BD")}
                    />
                    <StatCard
                      label="Active Listings"
                      value={detail.stats.activeListings.toLocaleString(
                        "en-BD",
                      )}
                    />
                    <StatCard
                      label="Pending Listings"
                      value={detail.stats.pendingListings.toLocaleString(
                        "en-BD",
                      )}
                    />
                    <StatCard
                      label="Sold Listings"
                      value={detail.stats.soldListings.toLocaleString("en-BD")}
                    />
                    <StatCard
                      label="Orders"
                      value={detail.stats.totalOrders.toLocaleString("en-BD")}
                    />
                    <StatCard
                      label="Completed Sales"
                      value={detail.stats.totalSales.toLocaleString("en-BD")}
                    />
                    <StatCard
                      label="Total Revenue"
                      value={formatBDT(detail.stats.totalRevenue)}
                      accent
                    />
                    <StatCard
                      label="Pending Shipments"
                      value={detail.stats.pendingShipments.toLocaleString(
                        "en-BD",
                      )}
                    />
                  </div>

                  <section
                    aria-label="Seller application details"
                    className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="flex items-center gap-2 text-base font-bold text-gray-900">
                          <FileText size={17} className="text-leaf" />
                          Seller Application
                        </h3>
                        <p className="mt-0.5 text-xs text-gray-500">
                          Business information and uploaded verification
                          document.
                        </p>
                      </div>
                      {application ? (
                        <Badge
                          variant="outline"
                          className="rounded-full border-gray-200 bg-gray-50 px-2.5 py-0.5 text-xs font-semibold capitalize text-gray-600"
                        >
                          {application.status}
                        </Badge>
                      ) : null}
                    </div>

                    {application ? (
                      <div className="mt-4 space-y-4">
                        <dl className="grid gap-4 text-sm sm:grid-cols-2 lg:grid-cols-3">
                          <div>
                            <dt className="text-xs font-medium text-gray-500">
                              Business name
                            </dt>
                            <dd className="mt-1 break-words font-semibold text-gray-800">
                              {application.businessName || "Not provided"}
                            </dd>
                          </div>
                          <div>
                            <dt className="flex items-center gap-1.5 text-xs font-medium text-gray-500">
                              <Phone size={13} />
                              Business phone
                            </dt>
                            <dd className="mt-1 font-semibold text-gray-800">
                              {application.phone || "Not provided"}
                            </dd>
                          </div>
                          <div>
                            <dt className="flex items-center gap-1.5 text-xs font-medium text-gray-500">
                              <CalendarDays size={13} />
                              Applied
                            </dt>
                            <dd className="mt-1 font-semibold text-gray-800">
                              {formatDashboardDate(application.createdAt)}
                            </dd>
                          </div>
                          <div className="sm:col-span-2 lg:col-span-2">
                            <dt className="flex items-center gap-1.5 text-xs font-medium text-gray-500">
                              <MapPin size={13} />
                              Business address
                            </dt>
                            <dd className="mt-1 break-words font-semibold text-gray-800">
                              {application.address || "Not provided"}
                            </dd>
                          </div>
                          <div>
                            <dt className="flex items-center gap-1.5 text-xs font-medium text-gray-500">
                              <BadgeCheck size={13} />
                              Last updated
                            </dt>
                            <dd className="mt-1 font-semibold text-gray-800">
                              {formatDashboardDate(application.updatedAt)}
                            </dd>
                          </div>
                          <div className="sm:col-span-2 lg:col-span-3">
                            <dt className="text-xs font-medium text-gray-500">
                              Business description
                            </dt>
                            <dd className="mt-1 whitespace-pre-line break-words text-sm leading-relaxed text-gray-700">
                              {application.description || "No description"}
                            </dd>
                          </div>
                          {application.rejectionReason ? (
                            <div className="sm:col-span-2 lg:col-span-3">
                              <dt className="text-xs font-medium text-red-600">
                                Rejection reason
                              </dt>
                              <dd className="mt-1 whitespace-pre-line break-words rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-700">
                                {application.rejectionReason}
                              </dd>
                            </div>
                          ) : null}
                          {application.approvedAt ? (
                            <>
                              <div>
                                <dt className="text-xs font-medium text-gray-500">
                                  Approved at
                                </dt>
                                <dd className="mt-1 font-semibold text-gray-800">
                                  {formatDashboardDate(application.approvedAt)}
                                </dd>
                              </div>
                              <div className="sm:col-span-2">
                                <dt className="text-xs font-medium text-gray-500">
                                  Approved by
                                </dt>
                                <dd className="mt-1 break-all font-mono text-xs text-gray-600">
                                  {application.approvedBy || "Not recorded"}
                                </dd>
                              </div>
                            </>
                          ) : null}
                          {application.rejectedAt ? (
                            <>
                              <div>
                                <dt className="text-xs font-medium text-gray-500">
                                  Rejected at
                                </dt>
                                <dd className="mt-1 font-semibold text-gray-800">
                                  {formatDashboardDate(application.rejectedAt)}
                                </dd>
                              </div>
                              <div className="sm:col-span-2">
                                <dt className="text-xs font-medium text-gray-500">
                                  Rejected by
                                </dt>
                                <dd className="mt-1 break-all font-mono text-xs text-gray-600">
                                  {application.rejectedBy || "Not recorded"}
                                </dd>
                              </div>
                            </>
                          ) : null}
                          <div className="sm:col-span-2 lg:col-span-3">
                            <dt className="text-xs font-medium text-gray-500">
                              Application ID
                            </dt>
                            <dd className="mt-1 break-all font-mono text-xs text-gray-600">
                              {application._id}
                            </dd>
                          </div>
                        </dl>

                        <div>
                          <h4 className="text-sm font-bold text-gray-900">
                            Verification Document
                          </h4>
                          <div className="mt-2">
                            {!detail.hasDocument ? (
                              <div className="rounded-xl border border-dashed border-gray-200 bg-gray-50/60 p-5 text-center text-sm text-gray-500">
                                No verification document was uploaded for this
                                application.
                              </div>
                            ) : sellerDocument.status === "loading" ||
                              sellerDocument.status === "idle" ? (
                              <div
                                className="flex h-36 items-center justify-center rounded-xl border border-gray-100 bg-gray-50"
                                aria-busy="true"
                              >
                                <span className="inline-flex items-center gap-2 text-sm text-gray-500">
                                  <Loader2
                                    size={16}
                                    className="animate-spin text-leaf"
                                  />
                                  Loading verification document...
                                </span>
                              </div>
                            ) : sellerDocument.status === "error" ? (
                              <div
                                role="alert"
                                className="rounded-xl border border-red-100 bg-red-50 p-4 text-center"
                              >
                                <p className="text-sm font-semibold text-red-700">
                                  Could not load verification document
                                </p>
                                <p className="mt-1 text-xs text-red-600">
                                  {sellerDocument.message}
                                </p>
                              </div>
                            ) : (
                              <div className="space-y-3">
                                <div className="overflow-hidden rounded-xl border border-gray-100 bg-gray-50">
                                  {isImageDocument ? (
                                    <div className="relative flex min-h-48 max-h-[420px] items-center justify-center bg-white">
                                      {/* Blob URL preview cannot be optimized by next/image. */}
                                      <img
                                        src={sellerDocument.url}
                                        alt={`Verification document for ${displayName}`}
                                        className="max-h-[420px] w-auto max-w-full object-contain"
                                      />
                                    </div>
                                  ) : isPdfDocument ? (
                                    <iframe
                                      src={sellerDocument.url}
                                      title={`Verification document for ${displayName}`}
                                      className="h-[420px] w-full bg-white"
                                    />
                                  ) : (
                                    <div className="flex h-36 flex-col items-center justify-center gap-2 p-5 text-center">
                                      <FileText
                                        size={28}
                                        className="text-leaf"
                                      />
                                      <p className="text-sm font-medium text-gray-600">
                                        Preview is not available for this file
                                        type.
                                      </p>
                                    </div>
                                  )}
                                </div>

                                <div className="flex flex-wrap items-center gap-2">
                                  <a
                                    href={sellerDocument.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 text-xs font-semibold text-gray-600 transition hover:border-leaf hover:text-leaf"
                                  >
                                    <ExternalLink size={14} />
                                    Open in new tab
                                  </a>
                                  <a
                                    href={sellerDocument.url}
                                    download={
                                      sellerDocument.filename ||
                                      `seller-document-${detail._id}`
                                    }
                                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 text-xs font-semibold text-gray-600 transition hover:border-leaf hover:text-leaf"
                                  >
                                    <Download size={14} />
                                    Download
                                  </a>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="mt-4 flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-gray-50/60 px-4 py-9 text-center">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-mint text-leaf">
                          <FileText size={20} />
                        </div>
                        <p className="mt-3 font-semibold text-gray-900">
                          No application on record
                        </p>
                        <p className="mt-1 max-w-sm text-xs text-gray-500">
                          This seller account has no submitted application
                          details.
                        </p>
                      </div>
                    )}
                  </section>
                </div>
              ) : null}

              {tab === "listings" ? (
                <section aria-label="Seller listings">
                  {listingsLoading && listings.length === 0 ? (
                    <div
                      className="space-y-3"
                      aria-busy="true"
                      aria-label="Loading seller listings"
                    >
                      {[0, 1, 2].map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-3 rounded-xl border border-gray-100 p-3"
                        >
                          <div className="h-11 w-11 animate-pulse rounded-xl bg-gray-100" />
                          <div className="flex-1 space-y-2">
                            <div className="h-4 w-1/2 animate-pulse rounded bg-gray-100" />
                            <div className="h-3 w-1/3 animate-pulse rounded bg-gray-100" />
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : listingsError ? (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-100 bg-red-50 p-4 text-center"
                    >
                      <p className="text-sm font-semibold text-red-700">
                        Could not load seller listings
                      </p>
                      <p className="mt-1 text-xs text-red-600">
                        {listingsError}
                      </p>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() =>
                          setListingsReloadKey((value) => value + 1)
                        }
                        className="mt-3 rounded-xl border-red-200 bg-white text-red-700 hover:bg-red-100"
                      >
                        <RotateCcw size={14} />
                        Try again
                      </Button>
                    </div>
                  ) : listings.length === 0 ? (
                    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-gray-50/60 px-4 py-9 text-center">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-mint text-leaf">
                        <Package size={20} />
                      </div>
                      <p className="mt-3 font-semibold text-gray-900">
                        No listings yet
                      </p>
                      <p className="mt-1 max-w-sm text-xs text-gray-500">
                        This seller has not created any listings on the
                        marketplace.
                      </p>
                    </div>
                  ) : (
                    <>
                      <div className="overflow-x-auto rounded-xl border border-gray-100">
                        <table className="w-full min-w-[640px] text-left">
                          <thead>
                            <tr className="border-b border-gray-100 bg-gray-50 text-xs font-semibold uppercase tracking-wide text-gray-500">
                              <th className="px-3 py-2.5">Product</th>
                              <th className="px-3 py-2.5">Price</th>
                              <th className="px-3 py-2.5">Category</th>
                              <th className="px-3 py-2.5">Status</th>
                              <th className="px-3 py-2.5">Views</th>
                              <th className="px-3 py-2.5">Created</th>
                            </tr>
                          </thead>
                          <tbody>
                            {listings.map((listing) => (
                              <tr
                                key={listing._id}
                                className="border-b border-gray-100 last:border-0 hover:bg-gray-50/70"
                              >
                                <td className="px-3 py-3">
                                  <div className="flex items-center gap-2.5">
                                    {listing.image ? (
                                      <Image
                                        src={listing.image}
                                        alt={listing.title}
                                        width={40}
                                        height={40}
                                        sizes="40px"
                                        className="h-10 w-10 shrink-0 rounded-lg object-cover"
                                      />
                                    ) : (
                                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-mint text-leaf">
                                        <Package size={17} />
                                      </div>
                                    )}
                                    <div className="min-w-0">
                                      <p className="max-w-48 truncate text-sm font-semibold text-gray-900">
                                        {listing.title}
                                      </p>
                                      <p className="mt-0.5 text-xs text-gray-400">
                                        {formatConditionLabel(
                                          listing.condition,
                                        )}
                                      </p>
                                    </div>
                                  </div>
                                </td>
                                <td className="whitespace-nowrap px-3 py-3 text-sm font-semibold text-gray-900">
                                  {formatBDT(listing.price)}
                                </td>
                                <td className="whitespace-nowrap px-3 py-3 text-xs text-gray-600">
                                  {formatCategoryLabel(listing.categoryId)}
                                </td>
                                <td className="px-3 py-3">
                                  <ListingStatusBadge status={listing.status} />
                                </td>
                                <td className="px-3 py-3 text-xs text-gray-600">
                                  {listing.views.toLocaleString("en-BD")}
                                </td>
                                <td className="whitespace-nowrap px-3 py-3 text-xs text-gray-600">
                                  {formatDashboardDate(listing.createdAt)}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      <SubPagination
                        page={listingsPage}
                        totalPages={listingsMeta.totalPages}
                        loading={listingsLoading}
                        onPageChange={setListingsPage}
                      />
                    </>
                  )}
                </section>
              ) : null}

              {tab === "sales" ? (
                <section aria-label="Seller sales">
                  {salesLoading && sales.length === 0 ? (
                    <div
                      className="space-y-3"
                      aria-busy="true"
                      aria-label="Loading seller sales"
                    >
                      {[0, 1, 2].map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-3 rounded-xl border border-gray-100 p-3"
                        >
                          <div className="h-11 w-11 animate-pulse rounded-xl bg-gray-100" />
                          <div className="flex-1 space-y-2">
                            <div className="h-4 w-1/2 animate-pulse rounded bg-gray-100" />
                            <div className="h-3 w-1/3 animate-pulse rounded bg-gray-100" />
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : salesError ? (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-100 bg-red-50 p-4 text-center"
                    >
                      <p className="text-sm font-semibold text-red-700">
                        Could not load seller sales
                      </p>
                      <p className="mt-1 text-xs text-red-600">{salesError}</p>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setSalesReloadKey((value) => value + 1)}
                        className="mt-3 rounded-xl border-red-200 bg-white text-red-700 hover:bg-red-100"
                      >
                        <RotateCcw size={14} />
                        Try again
                      </Button>
                    </div>
                  ) : sales.length === 0 ? (
                    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-gray-50/60 px-4 py-9 text-center">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-mint text-leaf">
                        <Receipt size={20} />
                      </div>
                      <p className="mt-3 font-semibold text-gray-900">
                        No sales yet
                      </p>
                      <p className="mt-1 max-w-sm text-xs text-gray-500">
                        Orders for this seller&apos;s listings will appear
                        here.
                      </p>
                    </div>
                  ) : (
                    <>
                      <div className="overflow-x-auto rounded-xl border border-gray-100">
                        <table className="w-full min-w-[760px] text-left">
                          <thead>
                            <tr className="border-b border-gray-100 bg-gray-50 text-xs font-semibold uppercase tracking-wide text-gray-500">
                              <th className="px-3 py-2.5">Product</th>
                              <th className="px-3 py-2.5">Buyer</th>
                              <th className="px-3 py-2.5">Amount</th>
                              <th className="px-3 py-2.5">Payment</th>
                              <th className="px-3 py-2.5">Order</th>
                              <th className="px-3 py-2.5">Date</th>
                            </tr>
                          </thead>
                          <tbody>
                            {sales.map((sale) => (
                              <tr
                                key={sale._id}
                                className="border-b border-gray-100 last:border-0 hover:bg-gray-50/70"
                              >
                                <td className="px-3 py-3">
                                  <div className="flex items-center gap-2.5">
                                    {sale.productImage ? (
                                      <Image
                                        src={sale.productImage}
                                        alt={sale.productTitle}
                                        width={40}
                                        height={40}
                                        sizes="40px"
                                        className="h-10 w-10 shrink-0 rounded-lg object-cover"
                                      />
                                    ) : (
                                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-mint text-leaf">
                                        <Package size={17} />
                                      </div>
                                    )}
                                    <div className="min-w-0">
                                      <p className="max-w-48 truncate text-sm font-semibold text-gray-900">
                                        {sale.productTitle}
                                      </p>
                                      <p className="mt-0.5 text-xs text-gray-400">
                                        {sale.orderNumber
                                          ? `#${sale.orderNumber}`
                                          : `#${sale._id.slice(-6)}`}
                                      </p>
                                    </div>
                                  </div>
                                </td>
                                <td className="px-3 py-3">
                                  <p className="max-w-36 truncate text-sm font-medium text-gray-800">
                                    {sale.buyerName}
                                  </p>
                                  {sale.buyerPhone ? (
                                    <p className="mt-0.5 text-xs text-gray-400">
                                      {sale.buyerPhone}
                                    </p>
                                  ) : null}
                                </td>
                                <td className="whitespace-nowrap px-3 py-3 text-sm font-semibold text-gray-900">
                                  {formatBDT(sale.amount)}
                                </td>
                                <td className="px-3 py-3">
                                  <PaymentStatusBadge
                                    status={sale.paymentStatus}
                                  />
                                </td>
                                <td className="px-3 py-3">
                                  <OrderStatusBadge status={sale.orderStatus} />
                                </td>
                                <td className="whitespace-nowrap px-3 py-3 text-xs text-gray-600">
                                  {formatDashboardDate(sale.createdAt)}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      <SubPagination
                        page={salesPage}
                        totalPages={salesMeta.totalPages}
                        loading={salesLoading}
                        onPageChange={setSalesPage}
                      />
                    </>
                  )}
                </section>
              ) : null}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <Loader2 size={22} className="animate-spin text-leaf" />
              <p className="mt-3 text-sm text-gray-500">
                Loading seller details...
              </p>
            </div>
          )}
        </div>

        <div className="flex justify-end border-t border-gray-100 px-5 py-4 sm:px-6">
          <Button
            type="button"
            onClick={onClose}
            disabled={disabled}
            className="rounded-xl bg-leaf text-white hover:bg-leaf/90"
          >
            Close
          </Button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
