"use client";

import { useEffect, useState } from "react";
import {
  AlertTriangle,
  Clock3,
  Loader2,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PaymentStatusBadge } from "@/components/dashboard/seller/sales/PaymentStatusBadge";
import {
  formatBDT,
  formatOrderDateTime,
  getDisplayOrderId,
} from "./order-utils";
import type {
  AdminOrder,
  AdminOrderDetail,
  AdminOrderRefundInput,
} from "./types";

interface RefundDialogProps {
  order: AdminOrder | AdminOrderDetail | null;
  isSubmitting: boolean;
  error?: string | null;
  onClose: () => void;
  onConfirm: (input: AdminOrderRefundInput) => void | Promise<void>;
}

export function RefundDialog({
  order,
  isSubmitting,
  error = null,
  onClose,
  onConfirm,
}: RefundDialogProps) {
  const [reason, setReason] = useState("");
  const [amount, setAmount] = useState("");

  const maxRefundAmount = order
    ? (order.refund.remainingAmount ??
      Math.max(
        0,
        Math.round(
          (order.amount - (order.refund.amount ?? 0)) * 100,
        ) / 100,
      ))
    : 0;

  useEffect(() => {
    setReason("");
    setAmount(
      maxRefundAmount > 0
        ? String(Math.round(maxRefundAmount * 100) / 100)
        : "",
    );
    // Reset the form whenever a different order is opened.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [order?._id]);

  const trimmedReason = reason.trim();
  const parsedAmount = Number(amount);
  const amountValid =
    amount.trim() !== "" &&
    Number.isFinite(parsedAmount) &&
    parsedAmount > 0 &&
    parsedAmount <= maxRefundAmount + 0.000001 &&
    Math.abs(parsedAmount * 100 - Math.round(parsedAmount * 100)) < 0.000001;
  const refundEligible = Boolean(order?.refund.eligible);
  const canConfirm =
    Boolean(order) &&
    refundEligible &&
    trimmedReason.length >= 3 &&
    amountValid &&
    !isSubmitting;

  const handleConfirm = () => {
    if (!order || !canConfirm) return;
    const input: AdminOrderRefundInput = { reason: trimmedReason };
    // Let the server derive the full remaining amount; only send an explicit
    // amount when the admin requested a partial refund.
    if (Math.abs(parsedAmount - maxRefundAmount) >= 0.005) {
      input.amount = Math.round(parsedAmount * 100) / 100;
    }
    void onConfirm(input);
  };

  return (
    <Dialog
      open={Boolean(order)}
      onOpenChange={(open) => {
        if (!open && !isSubmitting) onClose();
      }}
    >
      <DialogContent
        className="max-h-[92vh] max-w-lg overflow-y-auto"
        onEscapeKeyDown={(event) => {
          if (isSubmitting) event.preventDefault();
        }}
        onPointerDownOutside={(event) => {
          if (isSubmitting) event.preventDefault();
        }}
      >
        {order ? (
          <>
            <DialogHeader>
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                  <RotateCcw size={21} />
                </span>
                <div>
                  <DialogTitle>Refund via Stripe</DialogTitle>
                  <DialogDescription className="mt-1">
                    Review eligibility and send a full or partial refund to
                    Stripe for the original payment.
                  </DialogDescription>
                </div>
              </div>
            </DialogHeader>

            <div className="rounded-xl border border-gray-100 bg-gray-50/70 p-3.5">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-gray-900">
                    {order.productTitle}
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-gray-500">
                    {getDisplayOrderId(order)}
                  </p>
                </div>
                <PaymentStatusBadge status={order.paymentStatus} />
              </div>

              <dl className="mt-3 grid grid-cols-2 gap-3 text-xs">
                <div>
                  <dt className="text-gray-500">Buyer</dt>
                  <dd className="mt-0.5 truncate font-semibold text-gray-800">
                    {order.buyer.name}
                  </dd>
                </div>
                <div>
                  <dt className="text-gray-500">Remaining Refundable</dt>
                  <dd className="mt-0.5 font-semibold text-gray-900">
                    {formatBDT(maxRefundAmount)}
                  </dd>
                </div>
              </dl>
            </div>

            {order.refund.status === "requested" ? (
              <div className="flex items-start gap-2 rounded-xl border border-amber-100 bg-amber-50 p-3 text-sm text-amber-800">
                <Clock3 size={16} className="mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold">Refund request pending</p>
                  <p className="mt-0.5 text-xs leading-relaxed">
                    {order.refund.reason
                      ? `Requested reason: ${order.refund.reason}`
                      : "A refund was requested for this order."}
                    {order.refund.requestedAt
                      ? ` · ${formatOrderDateTime(order.refund.requestedAt)}`
                      : ""}
                  </p>
                </div>
              </div>
            ) : null}

            {order.refund.status === "processed" ? (
              <div className="flex items-start gap-2 rounded-xl border border-green-100 bg-green-50 p-3 text-sm text-leaf">
                <ShieldCheck size={16} className="mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold">Already refunded</p>
                  <p className="mt-0.5 text-xs leading-relaxed">
                    This order was refunded
                    {order.refund.refundedAt
                      ? ` on ${formatOrderDateTime(order.refund.refundedAt)}`
                      : ""}
                    .
                  </p>
                  {order.refund.stripeRefundId ? (
                    <p className="mt-1 break-all font-mono text-[11px] text-leaf/80">
                      {order.refund.stripeRefundId}
                    </p>
                  ) : null}
                </div>
              </div>
            ) : order.refund.status === "partial" ? (
              <div className="flex items-start gap-2 rounded-xl border border-green-100 bg-green-50 p-3 text-sm text-leaf">
                <ShieldCheck size={16} className="mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold">Partially refunded</p>
                  <p className="mt-0.5 text-xs leading-relaxed">
                    {formatBDT(order.refund.amount ?? 0)} of{" "}
                    {formatBDT(order.amount)} has been refunded
                    {order.refund.refundedAt
                      ? ` as of ${formatOrderDateTime(order.refund.refundedAt)}`
                      : ""}
                    .{" "}
                    {formatBDT(maxRefundAmount)} remains refundable.
                  </p>
                </div>
              </div>
            ) : order.refund.status === "processing" ? (
              <div className="flex items-start gap-2 rounded-xl border border-amber-100 bg-amber-50 p-3 text-sm text-amber-800">
                <Clock3 size={16} className="mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold">Refund processing</p>
                  <p className="mt-0.5 text-xs leading-relaxed">
                    Stripe is processing this refund. The order will be marked
                    refunded after Stripe confirms the refund succeeded.
                  </p>
                  {order.refund.stripeRefundId ? (
                    <p className="mt-1 break-all font-mono text-[11px]">
                      {order.refund.stripeRefundId}
                    </p>
                  ) : null}
                </div>
              </div>
            ) : order.refund.status === "failed" ||
              order.refund.status === "rejected" ? (
              <div className="flex items-start gap-2 rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-700">
                <AlertTriangle size={16} className="mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold">
                    {order.refund.status === "failed"
                      ? "Previous refund failed"
                      : "Refund rejected"}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed">
                    {order.refund.failureReason ||
                      "The previous refund attempt did not complete."}
                    {refundEligible
                      ? " You can retry the Stripe refund below."
                      : ""}
                  </p>
                </div>
              </div>
            ) : !refundEligible ? (
              <div className="flex items-start gap-2 rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-700">
                <AlertTriangle size={16} className="mt-0.5 shrink-0" />
                <p className="leading-relaxed">
                  {order.refund.ineligibleReason ??
                    "This order is not eligible for a refund."}
                </p>
              </div>
            ) : (
              <div className="flex items-start gap-2 rounded-xl border border-green-100 bg-green-50 p-3 text-sm text-leaf">
                <ShieldCheck size={16} className="mt-0.5 shrink-0" />
                <p className="leading-relaxed">
                  This paid order is eligible for a Stripe refund of up to{" "}
                  <span className="font-semibold">
                    {formatBDT(maxRefundAmount)}
                  </span>
                  . Refund status will be confirmed by Stripe and its webhook.
                  Order fulfillment status will not be changed.
                </p>
              </div>
            )}

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <Label
                  htmlFor="admin-order-refund-amount"
                  className="text-sm font-semibold text-gray-800"
                >
                  Refund amount
                </Label>
                <span className="text-[11px] text-gray-400">
                  Max {formatBDT(maxRefundAmount)}
                </span>
              </div>
              <Input
                id="admin-order-refund-amount"
                type="number"
                inputMode="decimal"
                min="0.01"
                max={maxRefundAmount}
                step="0.01"
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
                disabled={isSubmitting || !refundEligible}
                aria-invalid={!amountValid && amount.trim() !== ""}
                className="rounded-xl border-gray-200 text-sm focus-visible:ring-leaf"
              />
              <p className="text-xs text-gray-500">
                Defaults to the full remaining balance. Enter a smaller amount
                for a partial refund. The server validates the final amount
                against the original payment and Stripe before refunding.
              </p>
              {!amountValid && amount.trim() !== "" ? (
                <p className="text-xs font-medium text-red-600">
                  Enter an amount between 0.01 and{" "}
                  {formatBDT(maxRefundAmount)} with at most two decimals.
                </p>
              ) : null}
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <Label
                  htmlFor="admin-order-refund-reason"
                  className="text-sm font-semibold text-gray-800"
                >
                  Refund reason <span className="text-red-500">*</span>
                </Label>
                <span className="text-[11px] text-gray-400">
                  {reason.length}/500
                </span>
              </div>
              <Textarea
                id="admin-order-refund-reason"
                value={reason}
                onChange={(event) => setReason(event.target.value)}
                maxLength={500}
                rows={4}
                disabled={isSubmitting || !refundEligible}
                placeholder="Explain why this refund is being processed..."
                aria-required="true"
                className="resize-none rounded-xl border-gray-200 text-sm focus-visible:ring-leaf"
              />
              <p className="text-xs text-gray-500">
                Minimum 3 characters. The reason is stored with the order,
                payment record, and Stripe refund metadata.
              </p>
            </div>

            {error ? (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-700"
              >
                <AlertTriangle size={16} className="mt-0.5 shrink-0" />
                <span>{error}</span>
              </div>
            ) : null}

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                disabled={isSubmitting}
                className="rounded-xl border-gray-200 text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </Button>
              <Button
                type="button"
                onClick={handleConfirm}
                disabled={!canConfirm}
                className="rounded-xl bg-amber-600 text-white hover:bg-amber-700"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Refunding via Stripe...
                  </>
                ) : (
                  <>
                    <RotateCcw size={16} />
                    {order?.refund.status === "failed" ||
                    order?.refund.status === "rejected"
                      ? "Retry Refund"
                      : amountValid &&
                          Math.abs(parsedAmount - maxRefundAmount) >= 0.005
                        ? "Process Partial Refund"
                        : "Process Refund"}
                  </>
                )}
              </Button>
            </DialogFooter>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
