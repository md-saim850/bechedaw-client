"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  AlertTriangle,
  CalendarDays,
  CreditCard,
  ImageOff,
  Loader2,
  Mail,
  MapPin,
  Package,
  Phone,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Store,
  Tag,
  Truck,
  UserRound,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { OrderStatusBadge } from "@/components/dashboard/seller/sales/OrderStatusBadge";
import { PaymentStatusBadge } from "@/components/dashboard/seller/sales/PaymentStatusBadge";
import { OrderTimeline } from "@/components/dashboard/seller/sales/OrderTimeline";
import {
  formatCategoryLabel,
  formatConditionLabel,
} from "@/components/dashboard/seller/listings/listing-utils";
import { getAdminOrder } from "@/lib/admin-orders";
import { cn } from "@/lib/utils";
import {
  formatBDT,
  formatOrderDateTime,
  getDisplayOrderId,
} from "./order-utils";
import type { AdminOrderDetail } from "./types";

interface OrderDetailsProps {
  orderId: string | null;
  refreshKey?: number;
  modalOpen?: boolean;
  disabled?: boolean;
  onClose: () => void;
  onRefund: (order: AdminOrderDetail) => void;
}

function DetailRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
      <dt className="text-xs font-semibold uppercase tracking-wide text-gray-500">
        {label}
      </dt>
      <dd className="break-words text-sm font-medium text-gray-800 sm:text-right">
        {children}
      </dd>
    </div>
  );
}

function PersonAvatar({
  name,
  image,
  fallback,
}: {
  name: string;
  image: string | null;
  fallback: string;
}) {
  const [failed, setFailed] = useState(false);

  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");

  if (image && !failed) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={image}
        alt={name}
        className="h-11 w-11 shrink-0 rounded-full object-cover"
        onError={() => setFailed(true)}
      />
    );
  }

  return (
    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-mint text-sm font-bold text-leaf">
      {initials || fallback}
    </span>
  );
}

function PersonContact({
  email,
  phone,
  address,
}: {
  email: string;
  phone: string;
  address: string;
}) {
  return (
    <div className="mt-4 space-y-2.5 text-sm text-gray-600">
      <div className="flex items-start gap-2.5">
        <Mail size={15} className="mt-0.5 shrink-0 text-gray-400" />
        {email ? (
          <a
            href={`mailto:${email}`}
            className="break-all transition hover:text-leaf hover:underline"
          >
            {email}
          </a>
        ) : (
          <span className="text-gray-400">Email not provided</span>
        )}
      </div>
      <div className="flex items-start gap-2.5">
        <Phone size={15} className="mt-0.5 shrink-0 text-gray-400" />
        {phone ? (
          <a
            href={`tel:${phone}`}
            className="transition hover:text-leaf hover:underline"
          >
            {phone}
          </a>
        ) : (
          <span className="text-gray-400">Phone not provided</span>
        )}
      </div>
      {address ? (
        <div className="flex items-start gap-2.5">
          <MapPin size={15} className="mt-0.5 shrink-0 text-gray-400" />
          <span className="break-words">{address}</span>
        </div>
      ) : null}
    </div>
  );
}

export function OrderDetails({
  orderId,
  refreshKey = 0,
  modalOpen = false,
  disabled = false,
  onClose,
  onRefund,
}: OrderDetailsProps) {
  const [mounted, setMounted] = useState(false);
  const [detail, setDetail] = useState<AdminOrderDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [imageFailed, setImageFailed] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setImageFailed(false);
    if (!orderId) {
      setDetail(null);
      setError(null);
      setLoading(false);
    }
  }, [orderId]);

  useEffect(() => {
    if (!orderId) {
      setDetail(null);
      setError(null);
      return;
    }

    let active = true;
    setLoading(true);
    setError(null);

    getAdminOrder(orderId)
      .then((result) => {
        if (!active) return;
        setDetail(result);
        setImageFailed(false);
      })
      .catch((loadError) => {
        if (!active) return;
        setDetail(null);
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Unable to load order details",
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [orderId, refreshKey, reloadKey]);

  const modalOpenRef = useRef(modalOpen);
  const onCloseRef = useRef(onClose);
  modalOpenRef.current = modalOpen;
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!orderId) return;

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
  }, [orderId]);

  if (!mounted || !orderId) return null;

  const showImage = Boolean(detail?.product.image) && !imageFailed;
  const refund = detail?.refund ?? null;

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
              Order Details
            </h2>
            <p id={descriptionId} className="mt-0.5 text-xs text-gray-500">
              Complete order, buyer, seller, shipping, payment and refund
              information.
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            disabled={disabled}
            aria-label="Close order details"
            className="rounded-lg p-1.5 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600 disabled:opacity-50"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          {loading ? (
            <div
              className="space-y-4"
              aria-busy="true"
              aria-label="Loading order details"
            >
              <div className="h-36 w-full animate-pulse rounded-2xl bg-gray-100" />
              <div className="h-24 w-full animate-pulse rounded-2xl bg-gray-100" />
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="h-40 animate-pulse rounded-2xl bg-gray-100" />
                <div className="h-40 animate-pulse rounded-2xl bg-gray-100" />
              </div>
              <div className="h-36 w-full animate-pulse rounded-2xl bg-gray-100" />
            </div>
          ) : error ? (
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
                Could not load order details
              </p>
              <p className="mt-1 text-sm text-red-600">{error}</p>
              <Button
                type="button"
                variant="outline"
                onClick={() => setReloadKey((value) => value + 1)}
                className="mt-4 rounded-xl border-red-200 bg-white text-red-700 hover:bg-red-100"
              >
                <RotateCcw size={15} />
                Try again
              </Button>
            </div>
          ) : detail ? (
            <div className="space-y-5">
              <section
                aria-label="Order summary"
                className="rounded-2xl border border-gray-100 bg-gradient-to-br from-mint/50 via-white to-white p-4 sm:p-5"
              >
                <div className="flex flex-col gap-4 sm:flex-row">
                  <div className="flex h-40 w-full shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-mint text-leaf sm:h-28 sm:w-32">
                    {showImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={detail.product.image as string}
                        alt={detail.product.title}
                        className="h-full w-full object-cover"
                        onError={() => setImageFailed(true)}
                      />
                    ) : detail.product.image ? (
                      <ImageOff size={30} aria-hidden="true" />
                    ) : (
                      <Package size={32} aria-hidden="true" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="break-words text-lg font-bold text-gray-900">
                          {detail.product.title}
                        </h3>
                        <p className="mt-1 font-mono text-xs font-semibold text-gray-500">
                          {getDisplayOrderId(detail)}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <PaymentStatusBadge status={detail.paymentStatus} />
                        <OrderStatusBadge status={detail.orderStatus} />
                      </div>
                    </div>

                    <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
                      <div>
                        <p className="text-xs text-gray-500">Order total</p>
                        <p className="text-2xl font-black text-leaf">
                          {formatBDT(detail.amount)}
                        </p>
                      </div>
                      <p className="inline-flex items-center gap-1.5 text-xs text-gray-500">
                        <CalendarDays size={14} aria-hidden="true" />
                        Placed {formatOrderDateTime(detail.createdAt)}
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {refund ? (
                <section
                  aria-label="Refund management"
                  className={cn(
                    "rounded-2xl border p-4 sm:p-5",
                    refund.status === "processed" ||
                    refund.status === "partial"
                      ? "border-green-100 bg-green-50/60"
                      : refund.status === "failed" ||
                          refund.status === "rejected"
                        ? "border-red-100 bg-red-50/50"
                        : refund.status === "processing" ||
                            refund.status === "requested"
                          ? "border-amber-100 bg-amber-50/70"
                          : refund.eligible
                            ? "border-gray-100 bg-white shadow-sm"
                            : "border-gray-100 bg-gray-50/70",
                  )}
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-3">
                      <span
                        className={cn(
                          "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
                          refund.status === "processed" ||
                          refund.status === "partial"
                            ? "bg-green-100 text-leaf"
                            : refund.status === "failed" ||
                                refund.status === "rejected"
                              ? "bg-red-100 text-red-600"
                              : refund.status === "processing" ||
                                  refund.status === "requested"
                                ? "bg-amber-100 text-amber-700"
                                : refund.eligible
                                  ? "bg-amber-50 text-amber-700"
                                  : "bg-gray-100 text-gray-500",
                        )}
                      >
                        {refund.status === "processed" ||
                        refund.status === "partial" ? (
                          <ShieldCheck size={19} />
                        ) : refund.status === "failed" ||
                          refund.status === "rejected" ? (
                          <AlertTriangle size={19} />
                        ) : (
                          <RotateCcw size={19} />
                        )}
                      </span>
                      <div>
                        <h3 className="text-sm font-bold text-gray-900">
                          {refund.status === "processed"
                            ? "Refund Processed"
                            : refund.status === "partial"
                              ? "Partial Refund Processed"
                              : refund.status === "processing"
                              ? "Refund Processing"
                              : refund.status === "requested"
                                ? "Refund Requested"
                                : refund.status === "failed"
                                  ? "Refund Failed"
                                  : refund.status === "rejected"
                                    ? "Refund Rejected"
                                    : "Refund Management"}
                        </h3>
                        <p className="mt-0.5 max-w-xl text-xs leading-relaxed text-gray-500">
                          {refund.status === "processed"
                            ? "This order has been refunded in Stripe and its payment status is marked refunded."
                            : refund.status === "partial"
                              ? `${formatBDT(refund.amount ?? 0)} of ${formatBDT(detail.amount)} has been refunded in Stripe. ${formatBDT(refund.remainingAmount ?? 0)} remains refundable.`
                              : refund.status === "processing"
                              ? "Stripe is processing this refund. The order will be marked refunded once Stripe confirms the refund succeeded."
                              : refund.status === "requested"
                                ? "A refund request is attached to this order. Review eligibility before processing it through Stripe."
                                : refund.status === "failed" ||
                                    refund.status === "rejected"
                                  ? (refund.failureReason ||
                                    "The previous refund attempt did not complete. You can review the order and retry the Stripe refund.")
                                  : refund.eligible
                                    ? `This paid order is eligible for a Stripe refund of up to ${formatBDT(refund.remainingAmount ?? refund.amount ?? detail.amount)}. Fulfillment status will not be changed.`
                                    : (refund.ineligibleReason ??
                                      "This order is not eligible for a refund.")}
                        </p>
                      </div>
                    </div>

                    {refund.eligible ? (
                      <Button
                        type="button"
                        onClick={() => onRefund(detail)}
                        disabled={disabled}
                        className="w-fit shrink-0 rounded-xl bg-amber-600 text-white hover:bg-amber-700"
                      >
                        <RotateCcw size={15} />
                        {refund.status === "failed" ||
                        refund.status === "rejected"
                          ? "Retry Refund"
                          : refund.status === "partial"
                            ? "Refund Remaining"
                            : "Process Refund"}
                      </Button>
                    ) : null}
                  </div>

                  {refund.status !== "none" ? (
                    <dl className="mt-4 grid gap-3 border-t border-black/5 pt-4 text-sm sm:grid-cols-2">
                      <DetailRow label="Refund Status">
                        <span className="capitalize">{refund.status}</span>
                      </DetailRow>
                      <DetailRow label="Refund Amount">
                        {refund.amount !== null
                          ? formatBDT(refund.amount)
                          : "Not applicable"}
                      </DetailRow>
                      {refund.remainingAmount !== undefined &&
                      refund.remainingAmount !== null ? (
                        <DetailRow label="Remaining Refundable">
                          {formatBDT(refund.remainingAmount)}
                        </DetailRow>
                      ) : null}
                      {refund.requestedAt ? (
                        <DetailRow label="Requested At">
                          {formatOrderDateTime(refund.requestedAt)}
                        </DetailRow>
                      ) : null}
                      {refund.refundedAt ? (
                        <DetailRow label="Refunded At">
                          {formatOrderDateTime(refund.refundedAt)}
                        </DetailRow>
                      ) : null}
                      {refund.stripeRefundId ? (
                        <DetailRow label="Stripe Refund ID">
                          <span className="break-all font-mono text-xs">
                            {refund.stripeRefundId}
                          </span>
                        </DetailRow>
                      ) : null}
                      {refund.failureReason ? (
                        <div className="sm:col-span-2">
                          <dt className="text-xs font-semibold uppercase tracking-wide text-red-600">
                            Failure Reason
                          </dt>
                          <dd className="mt-1 whitespace-pre-line break-words text-sm text-red-700">
                            {refund.failureReason}
                          </dd>
                        </div>
                      ) : null}
                      {refund.reason ? (
                        <div className="sm:col-span-2">
                          <dt className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                            Reason
                          </dt>
                          <dd className="mt-1 whitespace-pre-line break-words text-sm text-gray-700">
                            {refund.reason}
                          </dd>
                        </div>
                      ) : null}
                    </dl>
                  ) : null}

                  {detail.refundHistory && detail.refundHistory.length > 0 ? (
                    <div className="mt-4 border-t border-black/5 pt-4">
                      <h4 className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                        Refund History
                      </h4>
                      <div className="mt-2 space-y-2">
                        {detail.refundHistory.map((entry) => (
                          <div
                            key={entry.id}
                            className="rounded-xl border border-black/5 bg-white/80 p-3 text-xs"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="font-semibold capitalize text-gray-800">
                                {entry.status}
                              </span>
                              <span className="font-semibold text-gray-900">
                                {formatBDT(entry.amount)}
                              </span>
                            </div>
                            <p className="mt-1 text-gray-500">
                              Attempt #{entry.attempt} ·{" "}
                              {formatOrderDateTime(entry.createdAt)}
                            </p>
                            {entry.stripeRefundId ? (
                              <p className="mt-1 break-all font-mono text-[11px] text-gray-500">
                                {entry.stripeRefundId}
                              </p>
                            ) : null}
                            <p className="mt-1 break-words text-gray-600">
                              Reason: {entry.reason}
                            </p>
                            {entry.failureReason ? (
                              <p className="mt-1 break-words text-red-600">
                                Failure: {entry.failureReason}
                              </p>
                            ) : null}
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </section>
              ) : null}

              <div className="grid gap-4 md:grid-cols-2">
                <section
                  aria-label="Buyer information"
                  className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5"
                >
                  <h3 className="flex items-center gap-2 text-sm font-bold text-gray-900">
                    <UserRound size={16} className="text-leaf" />
                    Buyer Information
                  </h3>
                  <div className="mt-4 flex items-center gap-3">
                    <PersonAvatar
                      name={detail.buyer.name}
                      image={detail.buyer.image}
                      fallback="B"
                    />
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-gray-900">
                        {detail.buyer.name}
                      </p>
                      <p className="text-xs text-gray-500">Buyer</p>
                    </div>
                  </div>
                  <PersonContact
                    email={detail.buyer.email}
                    phone={detail.buyer.phone}
                    address={detail.buyer.address}
                  />
                </section>

                <section
                  aria-label="Seller information"
                  className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5"
                >
                  <h3 className="flex items-center gap-2 text-sm font-bold text-gray-900">
                    <Store size={16} className="text-leaf" />
                    Seller Information
                  </h3>
                  <div className="mt-4 flex items-center gap-3">
                    <PersonAvatar
                      name={detail.seller.businessName || detail.seller.name}
                      image={detail.seller.image}
                      fallback="S"
                    />
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-gray-900">
                        {detail.seller.businessName || detail.seller.name}
                      </p>
                      <p className="text-xs text-gray-500">Seller</p>
                    </div>
                  </div>
                  <PersonContact
                    email={detail.seller.email}
                    phone={detail.seller.phone}
                    address={detail.seller.address}
                  />
                </section>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <section
                  aria-label="Product information"
                  className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5"
                >
                  <h3 className="flex items-center gap-2 text-sm font-bold text-gray-900">
                    <ShoppingBag size={16} className="text-leaf" />
                    Product Information
                  </h3>
                  <dl className="mt-4 space-y-3.5 text-sm">
                    <DetailRow label="Product">
                      {detail.product.title}
                    </DetailRow>
                    <DetailRow label="Unit Price">
                      {formatBDT(detail.product.price)}
                    </DetailRow>
                    <DetailRow label="Quantity">
                      {detail.product.quantity}
                    </DetailRow>
                    <DetailRow label="Category">
                      <span className="inline-flex items-center gap-1.5">
                        <Tag size={13} className="text-gray-400" />
                        {formatCategoryLabel(detail.product.categoryId)}
                      </span>
                    </DetailRow>
                    <DetailRow label="Condition">
                      {formatConditionLabel(detail.product.condition)}
                    </DetailRow>
                    <DetailRow label="Location">
                      {detail.product.location || "Not specified"}
                    </DetailRow>
                    <DetailRow label="Listing ID">
                      <span className="break-all font-mono text-xs text-gray-600">
                        {detail.product.listingId ?? "Unavailable"}
                      </span>
                    </DetailRow>
                  </dl>
                </section>

                <section
                  aria-label="Shipping information"
                  className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5"
                >
                  <h3 className="flex items-center gap-2 text-sm font-bold text-gray-900">
                    <Truck size={16} className="text-leaf" />
                    Shipping Information
                  </h3>

                  <div className="mt-4 rounded-xl border border-gray-100 bg-gray-50/70 p-3.5">
                    <p className="flex items-start gap-2 text-sm leading-relaxed text-gray-700">
                      <MapPin
                        size={15}
                        className="mt-0.5 shrink-0 text-leaf"
                        aria-hidden="true"
                      />
                      <span className="whitespace-pre-line break-words">
                        {detail.shippingAddress}
                      </span>
                    </p>
                  </div>

                  <dl className="mt-4 space-y-3.5 text-sm">
                    <DetailRow label="Order Status">
                      <OrderStatusBadge status={detail.orderStatus} />
                    </DetailRow>
                    <DetailRow label="Shipped At">
                      {detail.shippedAt
                        ? formatOrderDateTime(detail.shippedAt)
                        : "Not shipped yet"}
                    </DetailRow>
                    <DetailRow label="Delivered At">
                      {detail.deliveredAt
                        ? formatOrderDateTime(detail.deliveredAt)
                        : "Not delivered yet"}
                    </DetailRow>
                    {detail.cancelledAt ? (
                      <DetailRow label="Cancelled At">
                        {formatOrderDateTime(detail.cancelledAt)}
                      </DetailRow>
                    ) : null}
                  </dl>
                </section>
              </div>

              <section
                aria-label="Payment information"
                className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5"
              >
                <h3 className="flex items-center gap-2 text-sm font-bold text-gray-900">
                  <CreditCard size={16} className="text-leaf" />
                  Payment Information
                </h3>

                <dl className="mt-4 grid gap-x-8 gap-y-3.5 text-sm sm:grid-cols-2">
                  <DetailRow label="Payment Status">
                    <PaymentStatusBadge status={detail.payment.status} />
                  </DetailRow>
                  <DetailRow label="Amount Paid">
                    {formatBDT(detail.payment.amount)}
                  </DetailRow>
                  <DetailRow label="Payment Method">
                    {detail.payment.method ? (
                      <span className="capitalize">{detail.payment.method}</span>
                    ) : (
                      <span className="text-gray-400">Not recorded</span>
                    )}
                  </DetailRow>
                  <DetailRow label="Paid At">
                    {detail.payment.paidAt
                      ? formatOrderDateTime(detail.payment.paidAt)
                      : "Not paid yet"}
                  </DetailRow>
                  <DetailRow label="Transaction ID">
                    {detail.payment.transactionId ? (
                      <span className="break-all font-mono text-xs">
                        {detail.payment.transactionId}
                      </span>
                    ) : (
                      <span className="text-gray-400">Not available</span>
                    )}
                  </DetailRow>
                  <DetailRow label="Stripe Session ID">
                    {detail.payment.stripeSessionId ? (
                      <span className="break-all font-mono text-xs">
                        {detail.payment.stripeSessionId}
                      </span>
                    ) : (
                      <span className="text-gray-400">Not available</span>
                    )}
                  </DetailRow>
                  <DetailRow label="Last Updated">
                    {formatOrderDateTime(detail.updatedAt)}
                  </DetailRow>
                  <DetailRow label="Order Record ID">
                    <span className="break-all font-mono text-xs text-gray-600">
                      {detail._id}
                    </span>
                  </DetailRow>
                </dl>
              </section>

              <OrderTimeline timeline={detail.timeline} />
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <Loader2 size={24} className="animate-spin text-leaf" />
              <p className="mt-3 text-sm text-gray-500">
                Preparing order details...
              </p>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
