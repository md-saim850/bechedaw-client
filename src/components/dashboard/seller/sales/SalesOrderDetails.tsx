"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  CreditCard,
  Mail,
  MapPin,
  Package,
  Phone,
  PlusCircle,
  ShieldCheck,
  ShoppingBag,
  Tag,
  Truck,
  User,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  formatCategoryLabel,
  formatConditionLabel,
} from "../listings/listing-utils";
import { OrderStatusBadge } from "./OrderStatusBadge";
import { OrderTimeline } from "./OrderTimeline";
import { PaymentStatusBadge } from "./PaymentStatusBadge";
import {
  formatBDT,
  formatSaleDateTime,
  getAllowedNextStatuses,
  getDisplayOrderId,
  getStatusActionLabel,
} from "./sales-utils";
import type { SellerSaleDetail } from "./types";

interface SalesOrderDetailsProps {
  order: SellerSaleDetail;
  onUpdateStatus: (order: SellerSaleDetail) => void;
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
      <dd className="text-sm font-medium text-gray-800 sm:text-right">
        {children}
      </dd>
    </div>
  );
}

function getNoActionMessage(order: SellerSaleDetail): string {
  const status = order.orderStatus.trim().toLowerCase();
  const paymentStatus = order.paymentStatus.trim().toLowerCase();

  if (status === "cancelled") {
    return "This order was cancelled and can no longer be updated.";
  }
  if (status === "delivered") {
    return "This order has been delivered. No further order status updates are available.";
  }
  if (status === "shipped") {
    return "This order has been marked as shipped. The buyer will confirm delivery once they receive the order.";
  }
  if (paymentStatus !== "paid") {
    return "This order is awaiting payment confirmation. Only paid orders can be marked as shipped.";
  }
  return "No order status updates are available for this order right now.";
}

export function SalesOrderDetails({
  order,
  onUpdateStatus,
}: SalesOrderDetailsProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const nextStatuses = getAllowedNextStatuses(order);
  const nextStatus = nextStatuses[0] ?? null;
  const showImage = Boolean(order.product.image) && !imageFailed;
  const buyerInitials = order.buyer.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("") || "B";

  return (
    <div className="space-y-6 sm:space-y-7">
      <div className="space-y-4">
        <Link
          href="/dashboard/seller/sales"
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-leaf"
        >
          <ArrowLeft size={17} aria-hidden="true" />
          Back to My Sales
        </Link>

        <header className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-widest text-leaf">
              Seller Dashboard
            </p>
            <h1 className="mt-1 text-2xl font-black text-ink sm:text-3xl">
              Order Details
            </h1>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span className="font-mono text-sm font-semibold text-gray-700">
                {getDisplayOrderId(order)}
              </span>
              <span className="text-gray-300" aria-hidden="true">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-gray-500">
                <CalendarDays size={14} aria-hidden="true" />
                Placed {formatSaleDateTime(order.createdAt)}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <PaymentStatusBadge status={order.paymentStatus} />
            <OrderStatusBadge status={order.orderStatus} />

            {nextStatus ? (
              <Button
                type="button"
                onClick={() => onUpdateStatus(order)}
                className="rounded-xl bg-leaf text-white hover:bg-leaf/90"
              >
                <Truck size={16} aria-hidden="true" />
                {getStatusActionLabel(nextStatus)}
              </Button>
            ) : null}
          </div>
        </header>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
        <div className="space-y-6">
          <section
            aria-label="Order information"
            className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6"
          >
            <div className="mb-5 flex items-center gap-2">
              <ShoppingBag size={19} className="text-leaf" aria-hidden="true" />
              <h2 className="font-bold text-gray-900">Order Information</h2>
            </div>

            <dl className="space-y-3.5 text-sm">
              <DetailRow label="Order ID">
                <span className="font-mono text-xs font-semibold text-gray-800">
                  {getDisplayOrderId(order)}
                </span>
              </DetailRow>
              <DetailRow label="Order Date">
                {formatSaleDateTime(order.createdAt)}
              </DetailRow>
              <DetailRow label="Last Updated">
                {formatSaleDateTime(order.updatedAt)}
              </DetailRow>
              <DetailRow label="Order Status">
                <OrderStatusBadge status={order.orderStatus} />
              </DetailRow>
              <DetailRow label="Payment Status">
                <PaymentStatusBadge status={order.paymentStatus} />
              </DetailRow>
              <DetailRow label="Total Amount">
                <span className="font-bold text-leaf">
                  {formatBDT(order.amount)}
                </span>
              </DetailRow>
            </dl>
          </section>

          <section
            aria-label="Product information snapshot"
            className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6"
          >
            <div className="mb-5 flex items-center gap-2">
              <Package size={19} className="text-leaf" aria-hidden="true" />
              <h2 className="font-bold text-gray-900">Product Information</h2>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <div className="flex h-44 w-full shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-mint text-leaf sm:h-36 sm:w-36">
                {showImage ? (
                  <Image
                    src={order.product.image as string}
                    alt={order.product.title}
                    width={144}
                    height={144}
                    sizes="144px"
                    className="h-full w-full object-cover"
                    onError={() => setImageFailed(true)}
                  />
                ) : (
                  <Package size={34} aria-hidden="true" />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="break-words text-lg font-bold text-gray-900">
                  {order.product.title}
                </h3>
                <p className="mt-2 text-xl font-black text-leaf">
                  {formatBDT(order.product.price)}
                </p>

                <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                  <div className="flex items-start gap-2">
                    <Tag
                      size={15}
                      className="mt-0.5 text-gray-400"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs text-gray-500">Category</dt>
                      <dd className="font-semibold text-gray-800">
                        {formatCategoryLabel(order.product.categoryId)}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <Package
                      size={15}
                      className="mt-0.5 text-gray-400"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs text-gray-500">Condition</dt>
                      <dd className="font-semibold text-gray-800">
                        {formatConditionLabel(order.product.condition)}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <MapPin
                      size={15}
                      className="mt-0.5 text-gray-400"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs text-gray-500">Location</dt>
                      <dd className="font-semibold text-gray-800">
                        {order.product.location || "Not specified"}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <ShoppingBag
                      size={15}
                      className="mt-0.5 text-gray-400"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs text-gray-500">Quantity</dt>
                      <dd className="font-semibold text-gray-800">
                        {order.product.quantity}
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>
            </div>

            <p className="mt-4 flex items-start gap-2 rounded-xl bg-gray-50 p-3 text-xs leading-relaxed text-gray-500">
              <ShieldCheck
                size={15}
                className="mt-0.5 shrink-0 text-leaf"
                aria-hidden="true"
              />
              Product details reflect the snapshot captured when this order was
              placed, so later listing edits do not change order history.
            </p>
          </section>

          <OrderTimeline timeline={order.timeline} />
        </div>

        <aside className="space-y-6">
          <section
            aria-label="Buyer information"
            className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
          >
            <div className="mb-5 flex items-center gap-2">
              <User size={19} className="text-leaf" aria-hidden="true" />
              <h2 className="font-bold text-gray-900">Buyer Information</h2>
            </div>

            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-mint text-sm font-bold text-leaf">
                {buyerInitials}
              </span>
              <div className="min-w-0">
                <p className="truncate font-semibold text-gray-900">
                  {order.buyer.name}
                </p>
                <p className="text-xs text-gray-500">Buyer</p>
              </div>
            </div>

            <div className="mt-5 space-y-3 text-sm text-gray-600">
              <div className="flex items-center gap-3">
                <Mail size={16} className="shrink-0 text-gray-400" aria-hidden="true" />
                {order.buyer.email ? (
                  <a
                    href={`mailto:${order.buyer.email}`}
                    className="break-all transition hover:text-leaf hover:underline"
                  >
                    {order.buyer.email}
                  </a>
                ) : (
                  <span className="text-gray-400">Email not provided</span>
                )}
              </div>

              <div className="flex items-center gap-3">
                <Phone size={16} className="shrink-0 text-gray-400" aria-hidden="true" />
                {order.buyer.phone ? (
                  <a
                    href={`tel:${order.buyer.phone}`}
                    className="transition hover:text-leaf hover:underline"
                  >
                    {order.buyer.phone}
                  </a>
                ) : (
                  <span className="text-gray-400">Phone not provided</span>
                )}
              </div>
            </div>
          </section>

          <section
            aria-label="Shipping address"
            className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
          >
            <div className="mb-4 flex items-center gap-2">
              <MapPin size={19} className="text-leaf" aria-hidden="true" />
              <h2 className="font-bold text-gray-900">Shipping Address</h2>
            </div>
            <p className="whitespace-pre-line break-words rounded-xl border border-gray-100 bg-gray-50/70 p-4 text-sm leading-relaxed text-gray-700">
              {order.shippingAddress}
            </p>
            {(order.carrier || order.trackingNumber || order.shippedAt) && (
              <dl className="mt-4 space-y-2 border-t border-gray-100 pt-4 text-sm">
                {order.carrier ? (
                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                      Carrier
                    </dt>
                    <dd className="text-right font-medium text-gray-800">
                      {order.carrier}
                    </dd>
                  </div>
                ) : null}
                {order.trackingNumber ? (
                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                      Tracking Number
                    </dt>
                    <dd className="break-all text-right font-mono text-xs font-semibold text-gray-800">
                      {order.trackingNumber}
                    </dd>
                  </div>
                ) : null}
                {order.shippedAt ? (
                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                      Shipped At
                    </dt>
                    <dd className="text-right font-medium text-gray-800">
                      {formatSaleDateTime(order.shippedAt)}
                    </dd>
                  </div>
                ) : null}
              </dl>
            )}
            <p className="mt-3 text-xs text-gray-500">
              Shipping details captured during checkout.
            </p>
          </section>

          <section
            aria-label="Payment information"
            className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
          >
            <div className="mb-5 flex items-center gap-2">
              <CreditCard size={19} className="text-leaf" aria-hidden="true" />
              <h2 className="font-bold text-gray-900">Payment Information</h2>
            </div>

            <dl className="space-y-3.5 text-sm">
              <DetailRow label="Payment Status">
                <PaymentStatusBadge status={order.payment.status} />
              </DetailRow>
              <DetailRow label="Amount">
                <span className="font-semibold text-gray-900">
                  {formatBDT(order.payment.amount)}
                </span>
              </DetailRow>
              <DetailRow label="Method">
                {order.payment.method ? (
                  <span className="capitalize">{order.payment.method}</span>
                ) : (
                  <span className="text-gray-400">Not recorded</span>
                )}
              </DetailRow>
              <DetailRow label="Transaction ID">
                {order.payment.transactionId ? (
                  <span className="break-all font-mono text-xs">
                    {order.payment.transactionId}
                  </span>
                ) : (
                  <span className="text-gray-400">Not available</span>
                )}
              </DetailRow>
              <DetailRow label="Paid At">
                {order.payment.paidAt
                  ? formatSaleDateTime(order.payment.paidAt)
                  : "Not paid yet"}
              </DetailRow>
            </dl>

            <div className="mt-5 flex items-start gap-2 rounded-xl bg-green-50/70 p-3 text-xs leading-relaxed text-leaf">
              <ShieldCheck
                size={15}
                className="mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <p>
                Payment status and payment records are managed by Stripe.
                Sellers cannot modify payment information.
              </p>
            </div>
          </section>

          <section
            aria-label="Order actions"
            className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
          >
            <div className="mb-4 flex items-center gap-2">
              <Clock size={19} className="text-leaf" aria-hidden="true" />
              <h2 className="font-bold text-gray-900">Order Actions</h2>
            </div>

            {nextStatus ? (
              <>
                <p className="text-sm leading-relaxed text-gray-600">
                  This order is paid and ready to ship. Add tracking details if
                  available, then mark it as shipped. The buyer confirms
                  delivery after receiving the order.
                </p>
                <Button
                  type="button"
                  onClick={() => onUpdateStatus(order)}
                  className="mt-4 w-full rounded-xl bg-leaf text-white hover:bg-leaf/90"
                >
                  <Truck size={16} aria-hidden="true" />
                  {getStatusActionLabel(nextStatus)}
                </Button>
                <p className="mt-3 text-xs leading-relaxed text-gray-500">
                  Only valid order status transitions are allowed. Payment status
                  is never changed by sellers.
                </p>
              </>
            ) : (
              <p className="rounded-xl bg-gray-50 p-3 text-xs leading-relaxed text-gray-600">
                {getNoActionMessage(order)}
              </p>
            )}
          </section>
        </aside>
      </div>

      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-between">
        <Button
          asChild
          variant="outline"
          className="w-fit rounded-xl border-gray-200 text-gray-700 hover:border-leaf hover:text-leaf"
        >
          <Link href="/dashboard/seller/sales">
            <ArrowLeft size={15} aria-hidden="true" />
            Back to My Sales
          </Link>
        </Button>

        <Button
          asChild
          variant="outline"
          className="w-fit rounded-xl border-gray-200 text-gray-700 hover:border-leaf hover:text-leaf"
        >
          <Link href="/dashboard/seller/listings">
            <PlusCircle size={15} aria-hidden="true" />
            My Listings
          </Link>
        </Button>
      </div>
    </div>
  );
}
