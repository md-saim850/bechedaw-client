"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  CalendarDays,
  CreditCard,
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
  User,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { getSellerPurchase } from "@/lib/seller-purchases";
import {
  formatCategoryLabel,
  formatConditionLabel,
} from "../listings/listing-utils";
import { OrderStatusBadge } from "../sales/OrderStatusBadge";
import { PaymentStatusBadge } from "../sales/PaymentStatusBadge";
import { OrderTimeline } from "./OrderTimeline";
import {
  formatBDT,
  formatPurchaseDateTime,
  getDisplayOrderId,
  getInitials,
} from "./purchase-utils";
import type { SellerPurchaseDetail } from "./types";

interface PurchaseOrderDetailsProps {
  purchaseId: string;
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

  if (image && !failed) {
    return (
      <Image
        src={image}
        alt={name}
        width={48}
        height={48}
        sizes="48px"
        className="h-12 w-12 shrink-0 rounded-full object-cover"
        onError={() => setFailed(true)}
      />
    );
  }

  return (
    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-mint text-sm font-bold text-leaf">
      {getInitials(name, fallback)}
    </span>
  );
}

function PurchaseDetailsLoading() {
  return (
    <div className="space-y-6" role="status" aria-live="polite">
      <div className="space-y-3">
        <div className="h-4 w-36 animate-pulse rounded-full bg-gray-100" />
        <div className="h-8 w-56 animate-pulse rounded-xl bg-gray-100" />
        <div className="h-4 w-72 max-w-full animate-pulse rounded-full bg-gray-100" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
        <div className="space-y-6">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-center gap-2 text-sm font-semibold text-gray-600">
              <Loader2
                size={16}
                className="animate-spin text-leaf"
                aria-hidden="true"
              />
              Loading purchase details...
            </div>
            <div className="mt-6 space-y-4">
              {Array.from({ length: 5 }).map((_, index) => (
                <div
                  key={index}
                  className="h-6 animate-pulse rounded-lg bg-gray-100"
                />
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="h-5 w-40 animate-pulse rounded-full bg-gray-100" />
            <div className="mt-5 h-12 w-12 animate-pulse rounded-full bg-gray-100" />
            <div className="mt-4 space-y-3">
              <div className="h-4 w-2/3 animate-pulse rounded-full bg-gray-100" />
              <div className="h-4 w-1/2 animate-pulse rounded-full bg-gray-100" />
            </div>
          </div>
        </div>
      </div>

      <span className="sr-only">Loading purchase details</span>
    </div>
  );
}

export function PurchaseOrderDetails({
  purchaseId,
}: PurchaseOrderDetailsProps) {
  const [purchase, setPurchase] = useState<SellerPurchaseDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    setPurchase(null);
    setImageFailed(false);

    getSellerPurchase(purchaseId)
      .then((result) => {
        if (!active) return;
        setPurchase(result);
      })
      .catch((loadError) => {
        if (!active) return;
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Unable to load this purchase.",
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [purchaseId, reloadKey]);

  const handleRetry = useCallback(() => {
    setReloadKey((key) => key + 1);
  }, []);

  if (loading) return <PurchaseDetailsLoading />;

  if (error || !purchase) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-red-100 bg-white p-6 text-center shadow-sm sm:p-8">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-500">
          <AlertCircle size={26} aria-hidden="true" />
        </div>
        <h1 className="mt-4 text-xl font-black text-ink">
          Unable to load purchase
        </h1>
        <p role="alert" className="mx-auto mt-2 max-w-md text-sm text-gray-500">
          {error || "This purchase could not be found."}
        </p>

        <div className="mt-6 flex flex-col-reverse justify-center gap-3 sm:flex-row">
          <Button
            asChild
            variant="outline"
            className="rounded-xl border-gray-200 text-gray-700 hover:border-leaf hover:text-leaf"
          >
            <Link href="/dashboard/seller/purchases">
              <ArrowLeft size={15} aria-hidden="true" />
              Back to My Purchases
            </Link>
          </Button>

          <Button
            type="button"
            onClick={handleRetry}
            className="rounded-xl bg-leaf text-white hover:bg-leaf/90"
          >
            <RotateCcw size={15} aria-hidden="true" />
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  const showImage = Boolean(purchase.product.image) && !imageFailed;

  return (
    <div className="space-y-6 sm:space-y-7">
      <div className="space-y-4">
        <Link
          href="/dashboard/seller/purchases"
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-leaf"
        >
          <ArrowLeft size={17} aria-hidden="true" />
          Back to My Purchases
        </Link>

        <header className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-widest text-leaf">
              Seller Dashboard
            </p>
            <h1 className="mt-1 text-2xl font-black text-ink sm:text-3xl">
              Purchase Details
            </h1>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span className="font-mono text-sm font-semibold text-gray-700">
                {getDisplayOrderId(purchase)}
              </span>
              <span className="text-gray-300" aria-hidden="true">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-gray-500">
                <CalendarDays size={14} aria-hidden="true" />
                Placed {formatPurchaseDateTime(purchase.createdAt)}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <PaymentStatusBadge status={purchase.paymentStatus} />
            <OrderStatusBadge status={purchase.orderStatus} />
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
                  {getDisplayOrderId(purchase)}
                </span>
              </DetailRow>
              <DetailRow label="Order Date">
                {formatPurchaseDateTime(purchase.createdAt)}
              </DetailRow>
              <DetailRow label="Last Updated">
                {formatPurchaseDateTime(purchase.updatedAt)}
              </DetailRow>
              <DetailRow label="Order Status">
                <OrderStatusBadge status={purchase.orderStatus} />
              </DetailRow>
              <DetailRow label="Payment Status">
                <PaymentStatusBadge status={purchase.paymentStatus} />
              </DetailRow>
              <DetailRow label="Total Amount">
                <span className="font-bold text-leaf">
                  {formatBDT(purchase.amount)}
                </span>
              </DetailRow>
            </dl>
          </section>

          <section
            aria-label="Product information"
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
                    src={purchase.product.image as string}
                    alt={purchase.product.title}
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
                  {purchase.product.title}
                </h3>
                <p className="mt-2 text-xl font-black text-leaf">
                  {formatBDT(purchase.product.price)}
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
                        {formatCategoryLabel(purchase.product.categoryId)}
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
                        {formatConditionLabel(purchase.product.condition)}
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
                        {purchase.product.location || "Not specified"}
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
                        {purchase.product.quantity}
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
              placed, so later listing edits do not change your purchase history.
            </p>
          </section>

          <OrderTimeline timeline={purchase.timeline} />
        </div>

        <aside className="space-y-6">
          <section
            aria-label="Seller information"
            className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
          >
            <div className="mb-5 flex items-center gap-2">
              <Store size={19} className="text-leaf" aria-hidden="true" />
              <h2 className="font-bold text-gray-900">Seller Information</h2>
            </div>

            <div className="flex items-center gap-3">
              <PersonAvatar
                name={purchase.seller.name}
                image={purchase.seller.image}
                fallback="S"
              />
              <div className="min-w-0">
                <p className="truncate font-semibold text-gray-900">
                  {purchase.seller.name}
                </p>
                <p className="text-xs text-gray-500">Seller</p>
              </div>
            </div>

            <div className="mt-5 space-y-3 text-sm text-gray-600">
              <div className="flex items-center gap-3">
                <Mail
                  size={16}
                  className="shrink-0 text-gray-400"
                  aria-hidden="true"
                />
                {purchase.seller.email ? (
                  <a
                    href={`mailto:${purchase.seller.email}`}
                    className="break-all transition hover:text-leaf hover:underline"
                  >
                    {purchase.seller.email}
                  </a>
                ) : (
                  <span className="text-gray-400">Email not provided</span>
                )}
              </div>

              <div className="flex items-center gap-3">
                <Phone
                  size={16}
                  className="shrink-0 text-gray-400"
                  aria-hidden="true"
                />
                {purchase.seller.phone ? (
                  <a
                    href={`tel:${purchase.seller.phone}`}
                    className="transition hover:text-leaf hover:underline"
                  >
                    {purchase.seller.phone}
                  </a>
                ) : (
                  <span className="text-gray-400">Phone not provided</span>
                )}
              </div>

              <div className="flex items-center gap-3">
                <MapPin
                  size={16}
                  className="shrink-0 text-gray-400"
                  aria-hidden="true"
                />
                {purchase.seller.location ? (
                  <span className="break-words">{purchase.seller.location}</span>
                ) : (
                  <span className="text-gray-400">Location not provided</span>
                )}
              </div>
            </div>
          </section>

          <section
            aria-label="Buyer information"
            className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
          >
            <div className="mb-5 flex items-center gap-2">
              <User size={19} className="text-leaf" aria-hidden="true" />
              <h2 className="font-bold text-gray-900">Buyer Information</h2>
            </div>

            <div className="flex items-center gap-3">
              <PersonAvatar
                name={purchase.buyer.name}
                image={purchase.buyer.image}
                fallback="Y"
              />
              <div className="min-w-0">
                <p className="truncate font-semibold text-gray-900">
                  {purchase.buyer.name}
                </p>
                <p className="text-xs text-gray-500">You (Buyer)</p>
              </div>
            </div>

            <div className="mt-5 space-y-3 text-sm text-gray-600">
              <div className="flex items-center gap-3">
                <Mail
                  size={16}
                  className="shrink-0 text-gray-400"
                  aria-hidden="true"
                />
                {purchase.buyer.email ? (
                  <a
                    href={`mailto:${purchase.buyer.email}`}
                    className="break-all transition hover:text-leaf hover:underline"
                  >
                    {purchase.buyer.email}
                  </a>
                ) : (
                  <span className="text-gray-400">Email not provided</span>
                )}
              </div>

              <div className="flex items-center gap-3">
                <Phone
                  size={16}
                  className="shrink-0 text-gray-400"
                  aria-hidden="true"
                />
                {purchase.buyer.phone ? (
                  <a
                    href={`tel:${purchase.buyer.phone}`}
                    className="transition hover:text-leaf hover:underline"
                  >
                    {purchase.buyer.phone}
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
              {purchase.shippingAddress}
            </p>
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
                <PaymentStatusBadge status={purchase.payment.status} />
              </DetailRow>
              <DetailRow label="Amount">
                <span className="font-semibold text-gray-900">
                  {formatBDT(purchase.payment.amount)}
                </span>
              </DetailRow>
              <DetailRow label="Method">
                {purchase.payment.method ? (
                  <span className="capitalize">{purchase.payment.method}</span>
                ) : (
                  <span className="text-gray-400">Not recorded</span>
                )}
              </DetailRow>
              <DetailRow label="Transaction ID">
                {purchase.payment.transactionId ? (
                  <span className="break-all font-mono text-xs">
                    {purchase.payment.transactionId}
                  </span>
                ) : (
                  <span className="text-gray-400">Not available</span>
                )}
              </DetailRow>
              <DetailRow label="Paid At">
                {purchase.payment.paidAt
                  ? formatPurchaseDateTime(purchase.payment.paidAt)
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
                Payment records are managed by Stripe. Purchase history is
                independent of your seller sales.
              </p>
            </div>
          </section>
        </aside>
      </div>

      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-between">
        <Button
          asChild
          variant="outline"
          className="w-fit rounded-xl border-gray-200 text-gray-700 hover:border-leaf hover:text-leaf"
        >
          <Link href="/dashboard/seller/purchases">
            <ArrowLeft size={15} aria-hidden="true" />
            Back to My Purchases
          </Link>
        </Button>

        <Button
          asChild
          variant="outline"
          className="w-fit rounded-xl border-gray-200 text-gray-700 hover:border-leaf hover:text-leaf"
        >
          <Link href="/browse">
            <ShoppingBag size={15} aria-hidden="true" />
            Browse Marketplace
          </Link>
        </Button>
      </div>
    </div>
  );
}
