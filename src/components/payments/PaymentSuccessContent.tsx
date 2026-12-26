"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  Clock3,
  Loader2,
  RefreshCw,
  SearchX,
  ShieldCheck,
  XCircle,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  formatPaymentAmount,
  formatPaymentDate,
  getPaymentStatus,
} from "@/lib/payments";
import type { PaymentStatusResult } from "@/types/payment";

import { PaymentDetailRow, PaymentResultCard } from "./PaymentResultCard";
import { PaymentStatusBadge } from "./PaymentStatusBadge";
import { RetryPaymentButton } from "./RetryPaymentButton";

const POLL_INTERVAL_MS = 4_000;
const MAX_POLL_ATTEMPTS = 45;

function isAbortError(error: unknown): boolean {
  return (
    error instanceof Error &&
    (error.name === "AbortError" || error.message === "The operation was aborted.")
  );
}

export function PaymentSuccessContent() {
  const searchParams = useSearchParams();

  const sessionId = (
    searchParams.get("session_id") ??
    searchParams.get("sessionId") ??
    ""
  ).trim();
  const orderIdParam = (
    searchParams.get("order_id") ??
    searchParams.get("orderId") ??
    ""
  ).trim();
  const hasReference = Boolean(sessionId || orderIdParam);

  const [status, setStatus] = useState<PaymentStatusResult | null>(null);
  const [loading, setLoading] = useState(hasReference);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [pollingPaused, setPollingPaused] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    if (!sessionId && !orderIdParam) {
      setLoading(false);
      return;
    }

    let active = true;
    let timer: ReturnType<typeof setTimeout> | null = null;
    let requestController: AbortController | null = null;
    let pollAttempts = 0;

    setLoading(true);
    setError("");
    setPollingPaused(false);

    async function loadStatus(initial: boolean) {
      requestController?.abort();
      requestController = new AbortController();

      if (!initial) setRefreshing(true);

      try {
        const result = await getPaymentStatus({
          orderId: orderIdParam || undefined,
          sessionId: sessionId || undefined,
          signal: requestController.signal,
        });
        if (!active) return;

        setStatus(result);
        setError("");

        const needsPolling =
          result.pendingVerification ||
          result.status === "pending" ||
          result.status === "unpaid";

        if (needsPolling) {
          if (pollAttempts < MAX_POLL_ATTEMPTS) {
            pollAttempts += 1;
            timer = setTimeout(() => {
              void loadStatus(false);
            }, POLL_INTERVAL_MS);
          } else {
            setPollingPaused(true);
          }
        }
      } catch (loadError) {
        if (!active || isAbortError(loadError)) return;
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Unable to verify payment status.",
        );
      } finally {
        if (active) {
          setLoading(false);
          setRefreshing(false);
        }
      }
    }

    void loadStatus(true);

    return () => {
      active = false;
      if (timer) clearTimeout(timer);
      requestController?.abort();
    };
  }, [orderIdParam, sessionId, refreshKey]);

  const checkAgain = () => setRefreshKey((key) => key + 1);

  if (!hasReference) {
    return (
      <PaymentResultCard
        tone="error"
        icon={<SearchX className="h-8 w-8" aria-hidden="true" />}
        title="Payment reference missing"
        description="We could not find a checkout session or order reference to verify. Open your orders to check the latest server-confirmed payment status."
        footer={
          <Button
            asChild
            size="lg"
            className="w-full bg-leaf text-white hover:bg-leaf/90"
          >
            <Link href="/dashboard/user/orders">
              Go to my orders
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        }
      />
    );
  }

  const effectiveOrderId = status?.orderId || orderIdParam;
  const orderLink = effectiveOrderId
    ? `/dashboard/user/orders/${effectiveOrderId}`
    : "/dashboard/user/orders";

  if (loading && !status && !error) {
    return (
      <PaymentResultCard
        tone="pending"
        icon={<Loader2 className="h-8 w-8 animate-spin" aria-hidden="true" />}
        title="Verifying your payment"
        description="Fetching the latest confirmed payment status from Bechedaw's server. Please wait a moment."
      />
    );
  }

  if (!status && error) {
    return (
      <PaymentResultCard
        tone="error"
        icon={<AlertCircle className="h-8 w-8" aria-hidden="true" />}
        title="Unable to verify payment"
        description={error}
        footer={
          <>
            <Button
              type="button"
              variant="outline"
              size="lg"
              className="w-full border-gray-200 bg-white text-gray-700 hover:bg-gray-50 hover:text-gray-900"
              disabled={loading || refreshing}
              onClick={checkAgain}
            >
              {loading || refreshing ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
              )}
              Check status again
            </Button>
            <Button
              asChild
              size="lg"
              className="w-full bg-leaf text-white hover:bg-leaf/90"
            >
              <Link href={orderLink}>
                View order details
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </>
        }
      />
    );
  }

  if (!status) return null;

  const amountLabel = formatPaymentAmount(status.amount, status.currency);
  const paidAtLabel = formatPaymentDate(status.paidAt);
  const createdAtLabel = formatPaymentDate(status.createdAt);
  const isVerified =
    status.verified &&
    (status.status === "paid" || status.status === "refunded");
  const busy = loading || refreshing;

  const refreshNotice = error ? (
    <p
      role="alert"
      className="mb-4 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800"
    >
      Could not refresh the latest status: {error}
    </p>
  ) : null;

  if (isVerified) {
    const isRefunded = status.status === "refunded";

    return (
      <PaymentResultCard
        tone="success"
        icon={
          <ShieldCheck className="h-8 w-8" aria-hidden="true" />
        }
        title={isRefunded ? "Payment refunded" : "Payment verified"}
        badge={
          <PaymentStatusBadge
            status={status.status}
            label={isRefunded ? "Refunded · Verified" : "Paid · Verified"}
          />
        }
        description={
          isRefunded
            ? "This payment was verified by Bechedaw's server and has been marked as refunded."
            : "Your payment has been verified by Bechedaw's server and the confirmed status has been saved to your order."
        }
        footer={
          <>
            <Button
              asChild
              size="lg"
              className="w-full bg-leaf text-white hover:bg-leaf/90"
            >
              <Link href={orderLink}>
                View order details
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button
              type="button"
              variant="outline"
              size="lg"
              className="w-full border-gray-200 bg-white text-gray-700 hover:bg-gray-50 hover:text-gray-900"
              disabled={busy}
              onClick={checkAgain}
            >
              {busy ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
              )}
              Refresh status
            </Button>
          </>
        }
      >
        {refreshNotice}
        <dl className="space-y-2">
          <PaymentDetailRow label="Verification status">
            <PaymentStatusBadge
              status={status.status}
              label={isRefunded ? "Refunded & verified" : "Verified"}
            />
          </PaymentDetailRow>
          <PaymentDetailRow label="Order ID" mono>
            {status.orderId}
          </PaymentDetailRow>
          {status.orderNumber ? (
            <PaymentDetailRow label="Order number">
              {status.orderNumber}
            </PaymentDetailRow>
          ) : null}
          {status.transactionId ? (
            <PaymentDetailRow label="Transaction ID" mono>
              {status.transactionId}
            </PaymentDetailRow>
          ) : null}
          {amountLabel ? (
            <PaymentDetailRow label="Amount">{amountLabel}</PaymentDetailRow>
          ) : null}
          {paidAtLabel ? (
            <PaymentDetailRow label="Paid at">{paidAtLabel}</PaymentDetailRow>
          ) : null}
        </dl>
      </PaymentResultCard>
    );
  }

  if (status.status === "failed") {
    return (
      <PaymentResultCard
        tone="error"
        icon={<XCircle className="h-8 w-8" aria-hidden="true" />}
        title="Payment failed"
        badge={
          <PaymentStatusBadge status="failed" label="Not verified" />
        }
        description={
          status.failureReason ||
          "The payment provider did not complete this payment. You can try again for this order."
        }
        footer={
          <>
            <RetryPaymentButton orderId={effectiveOrderId} />
            <Button
              asChild
              variant="outline"
              size="lg"
              className="w-full border-gray-200 bg-white text-gray-700 hover:bg-gray-50 hover:text-gray-900"
            >
              <Link href={orderLink}>
                View order details
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </>
        }
      >
        {refreshNotice}
        <dl className="space-y-2">
          <PaymentDetailRow label="Verification status">
            <PaymentStatusBadge status="failed" label="Payment failed" />
          </PaymentDetailRow>
          <PaymentDetailRow label="Order ID" mono>
            {status.orderId}
          </PaymentDetailRow>
          {status.orderNumber ? (
            <PaymentDetailRow label="Order number">
              {status.orderNumber}
            </PaymentDetailRow>
          ) : null}
          {status.transactionId ? (
            <PaymentDetailRow label="Transaction ID" mono>
              {status.transactionId}
            </PaymentDetailRow>
          ) : null}
          {amountLabel ? (
            <PaymentDetailRow label="Amount">{amountLabel}</PaymentDetailRow>
          ) : null}
          {status.failureReason ? (
            <PaymentDetailRow label="Failure reason">
              {status.failureReason}
            </PaymentDetailRow>
          ) : null}
        </dl>
      </PaymentResultCard>
    );
  }

  return (
    <PaymentResultCard
      tone="pending"
      icon={<Clock3 className="h-8 w-8" aria-hidden="true" />}
      title="Payment pending verification"
      badge={
        <PaymentStatusBadge
          status={status.status === "unpaid" ? "unpaid" : "pending"}
          label="Pending verification"
        />
      }
      description="Stripe has returned you to Bechedaw, but our server has not received the final verified payment confirmation yet. This page checks automatically and updates only after the backend confirms payment."
      footer={
        <>
          <Button
            type="button"
            variant="outline"
            size="lg"
            className="w-full border-gray-200 bg-white text-gray-700 hover:bg-gray-50 hover:text-gray-900"
            disabled={busy}
            onClick={checkAgain}
          >
            {busy ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
            )}
            Check status again
          </Button>
          <Button
            asChild
            size="lg"
            className="w-full bg-leaf text-white hover:bg-leaf/90"
          >
            <Link href={orderLink}>
              View order details
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </>
      }
    >
      {refreshNotice}
      <dl className="space-y-2">
        <PaymentDetailRow label="Verification status">
          <PaymentStatusBadge status="pending" label="Pending verification" />
        </PaymentDetailRow>
        <PaymentDetailRow label="Order ID" mono>
          {status.orderId}
        </PaymentDetailRow>
        {status.orderNumber ? (
          <PaymentDetailRow label="Order number">
            {status.orderNumber}
          </PaymentDetailRow>
        ) : null}
        {status.transactionId ? (
          <PaymentDetailRow label="Transaction ID" mono>
            {status.transactionId}
          </PaymentDetailRow>
        ) : null}
        {amountLabel ? (
          <PaymentDetailRow label="Amount">{amountLabel}</PaymentDetailRow>
        ) : null}
        {createdAtLabel ? (
          <PaymentDetailRow label="Created at">
            {createdAtLabel}
          </PaymentDetailRow>
        ) : null}
      </dl>

      <div className="mt-4 flex items-center justify-center gap-2 rounded-2xl bg-amber-50/70 px-4 py-3 text-xs font-medium text-amber-800">
        {pollingPaused ? (
          <>
            <AlertCircle className="h-4 w-4" aria-hidden="true" />
            Automatic checks are paused. Select &quot;Check status again&quot;
            to refresh.
          </>
        ) : (
          <>
            <Loader2
              className="h-4 w-4 animate-spin"
              aria-hidden="true"
            />
            Checking automatically for confirmation...
          </>
        )}
      </div>
    </PaymentResultCard>
  );
}
