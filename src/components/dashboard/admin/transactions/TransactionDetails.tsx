"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  AlertTriangle,
  CalendarDays,
  CreditCard,
  Loader2,
  Mail,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Store,
  UserRound,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { OrderStatusBadge } from "@/components/dashboard/seller/sales/OrderStatusBadge";
import { PaymentStatusBadge } from "@/components/dashboard/seller/sales/PaymentStatusBadge";
import { getAdminTransaction } from "@/lib/admin-transactions";
import {
  formatBDT,
  formatPaymentMethod,
  formatTransactionDateTime,
  getDisplayTransactionOrderId,
} from "./transaction-utils";
import type { AdminTransactionDetail } from "./types";

interface TransactionDetailsProps {
  transactionId: string | null;
  onClose: () => void;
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

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

function PartyCard({
  title,
  icon: Icon,
  name,
  subtitle,
  email,
}: {
  title: string;
  icon: LucideIcon;
  name: string;
  subtitle: string;
  email: string;
}) {
  return (
    <section
      aria-label={title}
      className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5"
    >
      <h3 className="flex items-center gap-2 text-sm font-bold text-gray-900">
        <Icon size={16} className="text-leaf" aria-hidden="true" />
        {title}
      </h3>

      <div className="mt-4 flex items-center gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-mint text-sm font-bold text-leaf">
          {getInitials(name) || "?"}
        </span>
        <div className="min-w-0">
          <p className="truncate font-semibold text-gray-900">{name}</p>
          <p className="text-xs text-gray-500">{subtitle}</p>
        </div>
      </div>

      <div className="mt-4 flex items-start gap-2.5 text-sm text-gray-600">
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
    </section>
  );
}

export function TransactionDetails({
  transactionId,
  onClose,
}: TransactionDetailsProps) {
  const [mounted, setMounted] = useState(false);
  const [detail, setDetail] = useState<AdminTransactionDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  const titleId = useId();
  const descriptionId = useId();
  onCloseRef.current = onClose;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!transactionId) {
      setDetail(null);
      setError(null);
      setLoading(false);
      return;
    }

    let active = true;
    setLoading(true);
    setError(null);

    getAdminTransaction(transactionId)
      .then((result) => {
        if (!active) return;
        setDetail(result);
      })
      .catch((loadError) => {
        if (!active) return;
        setDetail(null);
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Unable to load transaction details",
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [transactionId, reloadKey]);

  useEffect(() => {
    if (!transactionId) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onCloseRef.current();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [transactionId]);

  if (!mounted || !transactionId) return null;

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
        className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-2xl"
      >
        <div className="flex items-start justify-between gap-3 border-b border-gray-100 px-5 py-4 sm:px-6">
          <div>
            <h2 id={titleId} className="text-lg font-bold text-gray-900">
              Transaction Details
            </h2>
            <p id={descriptionId} className="mt-0.5 text-xs text-gray-500">
              Payment record, linked order, buyer and seller information.
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close transaction details"
            className="rounded-lg p-1.5 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          {loading ? (
            <div
              className="space-y-4"
              aria-busy="true"
              aria-label="Loading transaction details"
            >
              <div className="h-36 w-full animate-pulse rounded-2xl bg-gray-100" />
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="h-36 animate-pulse rounded-2xl bg-gray-100" />
                <div className="h-36 animate-pulse rounded-2xl bg-gray-100" />
              </div>
              <div className="h-40 w-full animate-pulse rounded-2xl bg-gray-100" />
              <div className="h-44 w-full animate-pulse rounded-2xl bg-gray-100" />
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
                Could not load transaction details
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
                aria-label="Transaction summary"
                className="rounded-2xl border border-gray-100 bg-gradient-to-br from-mint/50 via-white to-white p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wide text-leaf">
                      Transaction
                    </p>
                    <p className="mt-1 break-all font-mono text-sm font-bold text-gray-900">
                      {detail.transactionId}
                    </p>
                    <p className="mt-1 max-w-xl truncate text-xs text-gray-500">
                      Order {getDisplayTransactionOrderId(detail)} ·{" "}
                      {detail.productTitle}
                    </p>
                  </div>
                  <PaymentStatusBadge status={detail.paymentStatus} />
                </div>

                <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <p className="text-xs text-gray-500">Transaction amount</p>
                    <p className="text-2xl font-black text-leaf">
                      {formatBDT(detail.amount)}
                    </p>
                  </div>
                  <p className="inline-flex items-center gap-1.5 text-xs text-gray-500">
                    <CalendarDays size={14} aria-hidden="true" />
                    {formatTransactionDateTime(detail.transactionDate)}
                  </p>
                </div>
              </section>

              <div className="grid gap-4 md:grid-cols-2">
                <PartyCard
                  title="Buyer Information"
                  icon={UserRound}
                  name={detail.buyer.name}
                  subtitle="Buyer"
                  email={detail.buyer.email}
                />
                <PartyCard
                  title="Seller Information"
                  icon={Store}
                  name={detail.seller.businessName || detail.seller.name}
                  subtitle="Seller"
                  email={detail.seller.email}
                />
              </div>

              <section
                aria-label="Order information"
                className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5"
              >
                <h3 className="flex items-center gap-2 text-sm font-bold text-gray-900">
                  <ShoppingBag
                    size={16}
                    className="text-leaf"
                    aria-hidden="true"
                  />
                  Order Information
                </h3>

                {detail.orderId ? (
                  <dl className="mt-4 grid gap-x-8 gap-y-3.5 text-sm sm:grid-cols-2">
                    <DetailRow label="Order ID">
                      <span className="break-all font-mono text-xs">
                        {detail.orderId}
                      </span>
                    </DetailRow>
                    <DetailRow label="Order Number">
                      {detail.orderNumber
                        ? getDisplayTransactionOrderId(detail)
                        : "Not assigned"}
                    </DetailRow>
                    <DetailRow label="Product">
                      {detail.productTitle}
                    </DetailRow>
                    <DetailRow label="Order Status">
                      {detail.orderStatus ? (
                        <OrderStatusBadge status={detail.orderStatus} />
                      ) : (
                        "Unavailable"
                      )}
                    </DetailRow>
                    <DetailRow label="Order Payment Status">
                      {detail.orderPaymentStatus ? (
                        <PaymentStatusBadge
                          status={detail.orderPaymentStatus}
                        />
                      ) : (
                        "Unavailable"
                      )}
                    </DetailRow>
                    <DetailRow label="Order Placed">
                      {detail.orderCreatedAt
                        ? formatTransactionDateTime(detail.orderCreatedAt)
                        : "Unavailable"}
                    </DetailRow>
                    <DetailRow label="Order Paid At">
                      {detail.orderPaidAt
                        ? formatTransactionDateTime(detail.orderPaidAt)
                        : "Not paid"}
                    </DetailRow>
                  </dl>
                ) : (
                  <p className="mt-3 text-sm text-gray-500">
                    No order is linked to this payment record.
                  </p>
                )}
              </section>

              <section
                aria-label="Payment information"
                className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5"
              >
                <h3 className="flex items-center gap-2 text-sm font-bold text-gray-900">
                  <CreditCard
                    size={16}
                    className="text-leaf"
                    aria-hidden="true"
                  />
                  Payment Information
                </h3>

                <dl className="mt-4 grid gap-x-8 gap-y-3.5 text-sm sm:grid-cols-2">
                  <DetailRow label="Transaction ID">
                    <span className="break-all font-mono text-xs">
                      {detail.transactionId}
                    </span>
                  </DetailRow>
                  <DetailRow label="Payment Record ID">
                    <span className="break-all font-mono text-xs text-gray-600">
                      {detail._id}
                    </span>
                  </DetailRow>
                  <DetailRow label="Payment Method">
                    {formatPaymentMethod(detail.paymentMethod)}
                  </DetailRow>
                  <DetailRow label="Payment Status">
                    <PaymentStatusBadge status={detail.paymentStatus} />
                  </DetailRow>
                  <DetailRow label="Amount">
                    {formatBDT(detail.amount)}
                  </DetailRow>
                  <DetailRow label="Transaction Date">
                    {formatTransactionDateTime(detail.transactionDate)}
                  </DetailRow>
                  <DetailRow label="Last Updated">
                    {formatTransactionDateTime(detail.updatedAt)}
                  </DetailRow>
                  <DetailRow label="Order ID">
                    {detail.orderId ? (
                      <span className="break-all font-mono text-xs">
                        {detail.orderId}
                      </span>
                    ) : (
                      "Not linked"
                    )}
                  </DetailRow>
                </dl>

                <div className="mt-5 flex items-start gap-2 rounded-xl border border-green-100 bg-green-50/70 p-3 text-xs leading-relaxed text-leaf">
                  <ShieldCheck
                    size={15}
                    className="mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <p>
                    Sensitive payment gateway data, payment intent details and
                    checkout session tokens are not exposed in admin
                    transaction views.
                  </p>
                </div>
              </section>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <Loader2 size={24} className="animate-spin text-leaf" />
              <p className="mt-3 text-sm text-gray-500">
                Preparing transaction details...
              </p>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
