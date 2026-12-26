"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  AlertTriangle,
  ArrowRight,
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
import { formatBDT, getDisplayOrderId } from "./sales-utils";
import type { SellerSale, SellerSaleDetail } from "./types";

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
  const [carrier, setCarrier] = useState("");
  const [trackingNumber, setTrackingNumber] = useState("");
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
    setCarrier("");
    setTrackingNumber("");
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

  const handleConfirm = async () => {
    if (isUpdating) return;

    const trimmedCarrier = carrier.trim();
    const trimmedTrackingNumber = trackingNumber.trim();
    if (trimmedCarrier.length > 80) {
      setError("Carrier must be 80 characters or fewer.");
      return;
    }
    if (trimmedTrackingNumber.length > 120) {
      setError("Tracking number must be 120 characters or fewer.");
      return;
    }

    setIsUpdating(true);
    setError("");

    try {
      const updated = await updateSellerSaleStatus(order._id, {
        status: "shipped",
        carrier: trimmedCarrier || undefined,
        trackingNumber: trimmedTrackingNumber || undefined,
      });
      toast.success("Order marked as shipped.");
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
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
              <Truck size={22} aria-hidden="true" />
            </span>
            <div>
              <h2 id={titleId} className="text-lg font-bold text-gray-900">
                Mark order as shipped?
              </h2>
              <p id={descriptionId} className="mt-0.5 text-xs text-gray-500">
                Add tracking details if available, then confirm shipment.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isUpdating}
            aria-label="Close mark as shipped dialog"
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
            <OrderStatusBadge status="shipped" />
            <span className="ml-auto text-xs text-gray-500">
              Buyer confirms delivery after receiving the order.
            </span>
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div>
            <label
              htmlFor="seller-sale-carrier"
              className="text-xs font-semibold uppercase tracking-wide text-gray-500"
            >
              Carrier (optional)
            </label>
            <input
              id="seller-sale-carrier"
              type="text"
              value={carrier}
              onChange={(event) => setCarrier(event.target.value)}
              maxLength={80}
              disabled={isUpdating}
              placeholder="e.g. Pathao, Sundarban"
              className="mt-1.5 h-11 w-full rounded-xl border border-gray-200 bg-white px-3 text-sm text-gray-800 outline-none transition focus:border-leaf disabled:bg-gray-50 disabled:text-gray-400"
            />
          </div>

          <div>
            <label
              htmlFor="seller-sale-tracking"
              className="text-xs font-semibold uppercase tracking-wide text-gray-500"
            >
              Tracking number (optional)
            </label>
            <input
              id="seller-sale-tracking"
              type="text"
              value={trackingNumber}
              onChange={(event) => setTrackingNumber(event.target.value)}
              maxLength={120}
              disabled={isUpdating}
              placeholder="Enter tracking number"
              className="mt-1.5 h-11 w-full rounded-xl border border-gray-200 bg-white px-3 text-sm text-gray-800 outline-none transition focus:border-leaf disabled:bg-gray-50 disabled:text-gray-400"
            />
          </div>
        </div>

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
            Only the order status and shipment details change here. Payment
            status is managed by Stripe and cannot be modified by sellers.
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
