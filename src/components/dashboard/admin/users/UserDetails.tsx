"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  AlertTriangle,
  BadgeCheck,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  UserRound,
  X,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  formatBDT,
  formatDashboardDate,
} from "@/components/dashboard/seller/dashboard-format";
import {
  getAdminUser,
  getAdminUserOrders,
} from "@/lib/admin-users";
import { cn } from "@/lib/utils";
import { UserActions } from "./UserActions";
import {
  AccountStatusBadge,
  SellerStatusBadge,
  UserRoleBadge,
} from "./UserBadges";
import type {
  AdminUser,
  AdminUserDetail,
  AdminUserOrder,
  AdminUsersMeta,
} from "./types";

interface UserDetailsProps {
  userId: string | null;
  currentUserId?: string;
  refreshKey?: number;
  onClose: () => void;
  onToggleBan: (user: AdminUser) => void;
  onPromote: (user: AdminUser) => void;
}

const ORDER_PAGE_SIZE = 5;

const EMPTY_ORDERS_META: AdminUsersMeta = {
  page: 1,
  limit: ORDER_PAGE_SIZE,
  total: 0,
  totalPages: 0,
  hasNextPage: false,
  hasPreviousPage: false,
};

const paymentStatusStyles: Record<string, string> = {
  paid: "bg-green-50 text-green-700 border-green-100",
  unpaid: "bg-amber-50 text-amber-700 border-amber-100",
  pending: "bg-amber-50 text-amber-700 border-amber-100",
  failed: "bg-red-50 text-red-700 border-red-100",
  refunded: "bg-gray-100 text-gray-600 border-gray-200",
};

const orderStatusStyles: Record<string, string> = {
  pending: "bg-amber-50 text-amber-700 border-amber-100",
  confirmed: "bg-blue-50 text-blue-700 border-blue-100",
  processing: "bg-purple-50 text-purple-700 border-purple-100",
  shipped: "bg-indigo-50 text-indigo-700 border-indigo-100",
  delivered: "bg-green-50 text-green-700 border-green-100",
  completed: "bg-green-50 text-green-700 border-green-100",
  cancelled: "bg-red-50 text-red-700 border-red-100",
};

function OrderStatusBadge({
  status,
  styles,
}: {
  status: string;
  styles: Record<string, string>;
}) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize",
        styles[status] ?? "bg-gray-100 text-gray-600 border-gray-200",
      )}
    >
      {status.replace(/_/g, " ")}
    </Badge>
  );
}

export function UserDetails({
  userId,
  currentUserId,
  refreshKey = 0,
  onClose,
  onToggleBan,
  onPromote,
}: UserDetailsProps) {
  const [mounted, setMounted] = useState(false);
  const [detail, setDetail] = useState<AdminUserDetail | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState<string | null>(null);
  const [detailReloadKey, setDetailReloadKey] = useState(0);

  const [orders, setOrders] = useState<AdminUserOrder[]>([]);
  const [ordersMeta, setOrdersMeta] =
    useState<AdminUsersMeta>(EMPTY_ORDERS_META);
  const [ordersPage, setOrdersPage] = useState(1);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [ordersError, setOrdersError] = useState<string | null>(null);
  const [ordersReloadKey, setOrdersReloadKey] = useState(0);

  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setOrdersPage(1);
  }, [userId]);

  useEffect(() => {
    if (!userId) {
      setDetail(null);
      setDetailError(null);
      setOrders([]);
      setOrdersError(null);
      return;
    }

    let active = true;
    setDetailLoading(true);
    setDetailError(null);

    getAdminUser(userId)
      .then((result) => {
        if (active) setDetail(result);
      })
      .catch((loadError) => {
        if (!active) return;
        setDetail(null);
        setDetailError(
          loadError instanceof Error
            ? loadError.message
            : "Unable to load user details",
        );
      })
      .finally(() => {
        if (active) setDetailLoading(false);
      });

    return () => {
      active = false;
    };
  }, [userId, refreshKey, detailReloadKey]);

  useEffect(() => {
    if (!userId) {
      setOrders([]);
      setOrdersMeta(EMPTY_ORDERS_META);
      setOrdersLoading(false);
      setOrdersError(null);
      return;
    }

    let active = true;
    setOrdersLoading(true);
    setOrdersError(null);

    getAdminUserOrders(userId, {
      page: ordersPage,
      limit: ORDER_PAGE_SIZE,
    })
      .then((result) => {
        if (!active) return;
        setOrders(result.items);
        setOrdersMeta(result.meta);
      })
      .catch((loadError) => {
        if (!active) return;
        setOrders([]);
        setOrdersMeta(EMPTY_ORDERS_META);
        setOrdersError(
          loadError instanceof Error
            ? loadError.message
            : "Unable to load user orders",
        );
      })
      .finally(() => {
        if (active) setOrdersLoading(false);
      });

    return () => {
      active = false;
    };
  }, [userId, ordersPage, refreshKey, ordersReloadKey]);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    },
    [onClose],
  );

  useEffect(() => {
    if (!userId) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [userId, handleKeyDown]);

  if (!mounted || !userId) return null;

  const displayName = detail?.name || "Unnamed user";
  const initial = displayName.charAt(0).toUpperCase();
  const address = detail?.address;
  const formattedAddress = address
    ? [
        address.fullAddress,
        address.area,
        address.district,
        address.division,
      ]
        .map((part) => part.trim())
        .filter(Boolean)
        .join(", ")
    : "";

  return createPortal(
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-2xl"
      >
        <div className="flex items-start justify-between gap-3 border-b border-gray-100 px-5 py-4 sm:px-6">
          <div>
            <h2 id={titleId} className="text-lg font-bold text-gray-900">
              User Details
            </h2>
            <p id={descriptionId} className="mt-0.5 text-xs text-gray-500">
              Account information, moderation controls and order history.
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close user details"
            className="rounded-lg p-1.5 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          {detailLoading ? (
            <div
              className="space-y-5"
              aria-busy="true"
              aria-label="Loading user details"
            >
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 animate-pulse rounded-full bg-gray-100" />
                <div className="flex-1 space-y-2">
                  <div className="h-5 w-44 animate-pulse rounded bg-gray-100" />
                  <div className="h-4 w-60 max-w-full animate-pulse rounded bg-gray-100" />
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {[0, 1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className="h-20 animate-pulse rounded-xl bg-gray-100"
                  />
                ))}
              </div>
              <div className="h-40 animate-pulse rounded-2xl bg-gray-100" />
            </div>
          ) : detailError ? (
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
                Could not load user details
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
          ) : detail ? (
            <div className="space-y-6">
              <div className="rounded-2xl border border-gray-100 bg-gray-50/60 p-4 sm:p-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-mint text-xl font-bold text-leaf">
                      {detail.image ? (
                        <Image
                          src={detail.image}
                          alt={displayName}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      ) : (
                        initial || <UserRound size={24} />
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
                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        <UserRoleBadge role={detail.role} />
                        <SellerStatusBadge status={detail.sellerStatus} />
                        <AccountStatusBadge isBanned={detail.isBanned} />
                      </div>
                    </div>
                  </div>

                  <UserActions
                    user={detail}
                    currentUserId={currentUserId}
                    showLabels
                    onToggleBan={() => onToggleBan(detail)}
                    onPromote={() => onPromote(detail)}
                  />
                </div>

                <dl className="mt-5 grid gap-4 border-t border-gray-100 pt-4 text-sm sm:grid-cols-2 lg:grid-cols-3">
                  <div>
                    <dt className="flex items-center gap-1.5 text-xs font-medium text-gray-500">
                      <Phone size={13} />
                      Phone
                    </dt>
                    <dd className="mt-1 font-semibold text-gray-800">
                      {detail.phone || "Not provided"}
                    </dd>
                  </div>

                  <div>
                    <dt className="flex items-center gap-1.5 text-xs font-medium text-gray-500">
                      <BadgeCheck size={13} />
                      Email verified
                    </dt>
                    <dd className="mt-1 font-semibold text-gray-800">
                      {detail.emailVerified ? "Verified" : "Not verified"}
                    </dd>
                  </div>

                  <div>
                    <dt className="flex items-center gap-1.5 text-xs font-medium text-gray-500">
                      <CalendarDays size={13} />
                      Joined
                    </dt>
                    <dd className="mt-1 font-semibold text-gray-800">
                      {formatDashboardDate(detail.createdAt)}
                    </dd>
                  </div>

                  <div>
                    <dt className="flex items-center gap-1.5 text-xs font-medium text-gray-500">
                      <ShieldCheck size={13} />
                      Last updated
                    </dt>
                    <dd className="mt-1 font-semibold text-gray-800">
                      {formatDashboardDate(detail.updatedAt)}
                    </dd>
                  </div>

                  <div className="sm:col-span-2 lg:col-span-2">
                    <dt className="flex items-center gap-1.5 text-xs font-medium text-gray-500">
                      <MapPin size={13} />
                      Address
                    </dt>
                    <dd className="mt-1 break-words font-semibold text-gray-800">
                      {formattedAddress || "Not provided"}
                    </dd>
                  </div>

                  <div className="sm:col-span-2 lg:col-span-3">
                    <dt className="text-xs font-medium text-gray-500">
                      User ID
                    </dt>
                    <dd className="mt-1 break-all font-mono text-xs text-gray-600">
                      {detail._id}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
                  <p className="text-xs font-medium text-gray-500">
                    Total Orders
                  </p>
                  <p className="mt-1 text-2xl font-bold text-gray-900">
                    {detail.stats.totalOrders.toLocaleString("en-BD")}
                  </p>
                </div>
                <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
                  <p className="text-xs font-medium text-gray-500">
                    Total Spent
                  </p>
                  <p className="mt-1 text-2xl font-bold text-leaf">
                    {formatBDT(detail.stats.totalSpent)}
                  </p>
                </div>
              </div>

              <section aria-label="User orders">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="flex items-center gap-2 text-base font-bold text-gray-900">
                      <ShoppingBag size={17} className="text-leaf" />
                      User Orders
                    </h3>
                    <p className="mt-0.5 text-xs text-gray-500">
                      Orders placed by this account.
                    </p>
                  </div>
                  {!ordersLoading && !ordersError ? (
                    <span className="text-xs font-medium text-gray-500">
                      {ordersMeta.total}{" "}
                      {ordersMeta.total === 1 ? "order" : "orders"}
                    </span>
                  ) : null}
                </div>

                <div className="mt-3">
                  {ordersLoading ? (
                    <div
                      className="space-y-3"
                      aria-busy="true"
                      aria-label="Loading user orders"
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
                  ) : ordersError ? (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-100 bg-red-50 p-4 text-center"
                    >
                      <p className="text-sm font-semibold text-red-700">
                        Could not load user orders
                      </p>
                      <p className="mt-1 text-xs text-red-600">{ordersError}</p>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() =>
                          setOrdersReloadKey((value) => value + 1)
                        }
                        className="mt-3 rounded-xl border-red-200 bg-white text-red-700 hover:bg-red-100"
                      >
                        <RotateCcw size={14} />
                        Try again
                      </Button>
                    </div>
                  ) : orders.length === 0 ? (
                    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-gray-50/60 px-4 py-9 text-center">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-mint text-leaf">
                        <ShoppingBag size={20} />
                      </div>
                      <p className="mt-3 font-semibold text-gray-900">
                        No orders yet
                      </p>
                      <p className="mt-1 max-w-sm text-xs text-gray-500">
                        This user has not placed any orders on the marketplace.
                      </p>
                    </div>
                  ) : (
                    <>
                      <div className="overflow-x-auto rounded-xl border border-gray-100">
                        <table className="w-full min-w-[620px] text-left">
                          <thead>
                            <tr className="border-b border-gray-100 bg-gray-50 text-xs font-semibold uppercase tracking-wide text-gray-500">
                              <th className="px-3 py-2.5">Product</th>
                              <th className="px-3 py-2.5">Date</th>
                              <th className="px-3 py-2.5">Amount</th>
                              <th className="px-3 py-2.5">Payment</th>
                              <th className="px-3 py-2.5">Status</th>
                            </tr>
                          </thead>
                          <tbody>
                            {orders.map((order) => (
                              <tr
                                key={order._id}
                                className="border-b border-gray-100 last:border-0 hover:bg-gray-50/70"
                              >
                                <td className="px-3 py-3">
                                  <div className="flex items-center gap-2.5">
                                    {order.productImage ? (
                                      <Image
                                        src={order.productImage}
                                        alt={order.productTitle}
                                        width={40}
                                        height={40}
                                        sizes="40px"
                                        className="h-10 w-10 shrink-0 rounded-lg object-cover"
                                      />
                                    ) : (
                                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-mint text-leaf">
                                        <ShoppingBag size={17} />
                                      </div>
                                    )}
                                    <div className="min-w-0">
                                      <p className="max-w-44 truncate text-sm font-semibold text-gray-900">
                                        {order.productTitle}
                                      </p>
                                      <p className="mt-0.5 text-xs text-gray-400">
                                        {order.orderNumber
                                          ? `#${order.orderNumber}`
                                          : `#${order._id.slice(-6)}`}
                                      </p>
                                    </div>
                                  </div>
                                </td>
                                <td className="whitespace-nowrap px-3 py-3 text-xs text-gray-600">
                                  {formatDashboardDate(order.createdAt)}
                                </td>
                                <td className="whitespace-nowrap px-3 py-3 text-sm font-semibold text-gray-900">
                                  {formatBDT(order.amount)}
                                </td>
                                <td className="px-3 py-3">
                                  <OrderStatusBadge
                                    status={order.paymentStatus}
                                    styles={paymentStatusStyles}
                                  />
                                </td>
                                <td className="px-3 py-3">
                                  <OrderStatusBadge
                                    status={order.orderStatus}
                                    styles={orderStatusStyles}
                                  />
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      {ordersMeta.totalPages > 1 ? (
                        <div className="mt-3 flex items-center justify-between gap-2">
                          <p className="text-xs text-gray-500">
                            Page{" "}
                            <span className="font-semibold text-gray-700">
                              {ordersPage}
                            </span>{" "}
                            of{" "}
                            <span className="font-semibold text-gray-700">
                              {ordersMeta.totalPages}
                            </span>
                          </p>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() =>
                                setOrdersPage((value) => Math.max(1, value - 1))
                              }
                              disabled={ordersPage <= 1}
                              aria-label="Previous orders page"
                              className="inline-flex h-8 items-center gap-1 rounded-lg border border-gray-200 px-2 text-xs font-semibold text-gray-600 transition hover:border-leaf hover:text-leaf disabled:cursor-not-allowed disabled:opacity-40"
                            >
                              <ChevronLeft size={14} />
                              Prev
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setOrdersPage((value) =>
                                  Math.min(ordersMeta.totalPages, value + 1),
                                )
                              }
                              disabled={ordersPage >= ordersMeta.totalPages}
                              aria-label="Next orders page"
                              className="inline-flex h-8 items-center gap-1 rounded-lg border border-gray-200 px-2 text-xs font-semibold text-gray-600 transition hover:border-leaf hover:text-leaf disabled:cursor-not-allowed disabled:opacity-40"
                            >
                              Next
                              <ChevronRight size={14} />
                            </button>
                          </div>
                        </div>
                      ) : null}
                    </>
                  )}
                </div>
              </section>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <Loader2 size={22} className="animate-spin text-leaf" />
              <p className="mt-3 text-sm text-gray-500">
                Loading user details...
              </p>
            </div>
          )}
        </div>

        <div className="flex justify-end border-t border-gray-100 px-5 py-4 sm:px-6">
          <Button
            type="button"
            onClick={onClose}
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
