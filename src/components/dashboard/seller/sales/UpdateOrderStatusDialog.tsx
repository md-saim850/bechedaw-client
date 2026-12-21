"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Package,
  ShieldCheck,
  Truck,
  X,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { updateSellerSaleStatus } from "@/lib/seller-sales";
import { OrderStatusBadge } from "./OrderStatusBadge";
import { PaymentStatusBadge } from "./PaymentStatusBadge";
import {
  formatBDT,
  formatSaleStatusLabel,
  getDisplayOrderId,
} from "./sales-utils";
import type {
  SellerSale,
  SellerSaleDetail,
  SellerSaleUpdatableStatus,
} from "./types";

interface UpdateOrderStatusDialogProps {
  order: SellerSale | SellerSaleDetail | null;
  onClose: () => void;
  onUpdated: (order: SellerSaleDetail) => void;
}

export function UpdateOrderStatusDialog({
  order,
  onClose,
  onUpdated,
}: UpdateOrderStatusDialogProps) {
  const [mounted, setMounted] = useState(false);
  const [selectedStatus, setSelectedStatus] =
    useState<SellerSaleUpdatableStatus | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);
  const [error, setError] = useState("");
  const [imageFailed, setImageFailed] = useState(false);
  const cancelButtonRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!order) return;
    setSelectedStatus(order.allowedNextStatuses[0] ?? null);
    setError("");
    setImageFailed(false);
  }, [order]);

  useEffect(() => {
    if (!order) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    cancelButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [order]);

  useEffect(() => {
    if (!order) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isUpdating) onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [order, isUpdating, onClose]);

  if (!mounted || !order || order.allowedNextStatuses.length === 0) {
    return null;
  }

  const availableStatuses = order.allowedNextStatuses;
  const targetStatus =
    selectedStatus && availableStatuses.includes(selectedStatus)
      ? selectedStatus
      : availableStatuses[0];
  const isDelivery = targetStatus === "delivered";

  const handleConfirm = async () => {
    if (!targetStatus || isUpdating) return;

    setIsUpdating(true);
    setError("");

    try {
      const updated = await updateSellerSaleStatus(
        order._id,
        targetStatus,
      );
      toast.success(
        targetStatus === "shipped"
          ? "Order marked as shipped."
          : "Order marked as delivered.",
      );
      onUpdated(updated);
    } catch (updateError) {
      const message =
        updateError instanceof Error
          ? updateError.message
          : "Unable to update order status.";
      setError(message);
      toast.error(message);
    } finally {
      setIsUpdating(false);
    }
  };

  const showImage = Boolean(order.productImage) && !imageFailed;

  return createPortal(
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isUpdating) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-gray-100 bg-white p-5 shadow-2xl sm:p-6"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span
              className={cn(
                "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl",
                isDelivery
                  ? "bg-green-50 text-green-700"
                  : "bg-indigo-50 text-indigo-700",
              )}
            >
              {isDelivery ? (
                <CheckCircle2 size={22} aria-hidden="true" />
              ) : (
                <Truck size={22} aria-hidden="true" />
              )}
            </span>
            <div>
              <h2 id={titleId} className="text-lg font-bold text-gray-900">
                {isDelivery ? "Mark order as delivered?" : "Mark order as shipped?"}
              </h2>
              <p id={descriptionId} className="mt-0.5 text-xs text-gray-500">
                Confirm the next fulfillment step for this order.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isUpdating}
            aria-label="Close update order status dialog"
            className="rounded-lg p-1.5 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600 disabled:opacity-50"
          >
            <X size={18} />
          </button>
        </div>

        <div className="mt-5 flex items-center gap-3 rounded-xl border border-gray-100 bg-gray-50/70 p-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-mint text-leaf">
            {showImage ? (
              <Image
                src={order.productImage as string}
                alt={order.productTitle}
                width={48}
                height={48}
                sizes="48px"
                className="h-12 w-12 object-cover"
                onError={() => setImageFailed(true)}
              />
            ) : (
              <Package size={20} aria-hidden="true" />
            )}
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-gray-900">
              {order.productTitle}
            </p>
            <p className="mt-0.5 text-xs text-gray-500">
              {getDisplayOrderId(order)} · {order.buyerName}
            </p>
            <p className="mt-1 text-xs font-bold text-leaf">
              {formatBDT(order.amount)}
            </p>
          </div>

          <div className="flex shrink-0 flex-col items-end gap-1.5">
            <OrderStatusBadge status={order.orderStatus} />
            <PaymentStatusBadge status={order.paymentStatus} />
          </div>
        </div>

        <div className="mt-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
            Status Change
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-2 rounded-xl border border-gray-100 p-3">
            <OrderStatusBadge status={order.orderStatus} />
            <ArrowRight size={15} className="text-gray-400" aria-hidden="true" />
            <OrderStatusBadge status={targetStatus} />
            <span className="ml-auto text-xs text-gray-500">
              {formatSaleStatusLabel(order.orderStatus)} →{" "}
              {formatSaleStatusLabel(targetStatus)}
            </span>
          </div>
        </div>

        {availableStatuses.length > 1 ? (
          <div className="mt-4 space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
              Choose New Status
            </p>
            {availableStatuses.map((status) => (
              <label
                key={status}
                className={cn(
                  "flex cursor-pointer items-center gap-3 rounded-xl border p-3 text-sm font-semibold transition",
                  targetStatus === status
                    ? "border-leaf bg-green-50/60 text-leaf"
                    : "border-gray-200 text-gray-600 hover:border-leaf/50",
                )}
              >
                <input
                  type="radio"
                  name="seller-sale-next-status"
                  value={status}
                  checked={targetStatus === status}
                  onChange={() => setSelectedStatus(status)}
                  disabled={isUpdating}
                  className="h-4 w-4 accent-[#2f7d4f]"
                />
                Mark as {formatSaleStatusLabel(status)}
              </label>
            ))}
          </div>
        ) : (
          <p className="mt-4 rounded-xl border border-gray-100 bg-gray-50/70 p-3 text-xs leading-relaxed text-gray-600">
            {isDelivery
              ? "This order has already been marked as shipped. Marking it as delivered completes the order."
              : "This order is paid and ready for fulfillment. Marking it as shipped moves it to the next step in delivery."}
          </p>
        )}

        {error ? (
          <div
            role="alert"
            className="mt-4 flex items-start gap-2 rounded-xl border border-red-100 bg-red-50 p-3 text-xs text-red-700"
          >
            <AlertTriangle
              size={15}
              className="mt-0.5 shrink-0"
              aria-hidden="true"
            />
            <p className="leading-relaxed">{error}</p>
          </div>
        ) : null}

        <div className="mt-4 flex items-start gap-2 rounded-xl bg-green-50/70 p-3 text-xs text-leaf">
          <ShieldCheck
            size={16}
            className="mt-0.5 shrink-0"
            aria-hidden="true"
          />
          <p className="leading-relaxed">
            Only the order status changes here. Payment status and payment
            records are managed by Stripe and cannot be modified by sellers.
          </p>
        </div>

        <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button
            ref={cancelButtonRef}
            type="button"
            variant="outline"
            onClick={onClose}
            disabled={isUpdating}
            className="rounded-xl border-gray-200 text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </Button>

          <Button
            type="button"
            onClick={() => void handleConfirm()}
            disabled={isUpdating}
            className="rounded-xl bg-leaf text-white hover:bg-leaf/90"
          >
            {isUpdating ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Updating...
              </>
            ) : isDelivery ? (
              <>
                <CheckCircle2 size={16} />
                Mark as Delivered
              </>
            ) : (
              <>
                <Truck size={16} />
                Mark as Shipped
              </>
            )}
          </Button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
