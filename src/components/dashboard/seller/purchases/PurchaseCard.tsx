"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Eye, Package, Store } from "lucide-react";

import { OrderStatusBadge } from "../sales/OrderStatusBadge";
import { PaymentStatusBadge } from "../sales/PaymentStatusBadge";
import {
  formatBDT,
  formatPurchaseDate,
  getDisplayOrderId,
} from "./purchase-utils";
import type { SellerPurchase } from "./types";

interface PurchaseCardProps {
  purchase: SellerPurchase;
}

export function PurchaseCard({ purchase }: PurchaseCardProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = Boolean(purchase.productImage) && !imageFailed;

  return (
    <article className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between gap-3 border-b border-gray-100 pb-3">
        <div>
          <p className="text-xs text-gray-400">Order ID</p>
          <h3 className="mt-1 font-mono text-sm font-bold text-gray-800">
            {getDisplayOrderId(purchase)}
          </h3>
        </div>

        <OrderStatusBadge status={purchase.orderStatus} />
      </div>

      <div className="flex gap-3 py-4">
        <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-mint text-leaf">
          {showImage ? (
            <Image
              src={purchase.productImage as string}
              alt={purchase.productTitle}
              width={80}
              height={80}
              sizes="80px"
              className="h-20 w-20 object-cover"
              onError={() => setImageFailed(true)}
            />
          ) : (
            <Package size={28} aria-hidden="true" />
          )}
        </div>

        <div className="min-w-0 flex-1">
          <h4 className="line-clamp-2 text-sm font-semibold text-gray-800">
            {purchase.productTitle}
          </h4>

          <p className="mt-2 flex items-center gap-1.5 text-xs text-gray-500">
            <Store size={13} aria-hidden="true" />
            <span className="truncate">{purchase.sellerName}</span>
          </p>

          <p className="mt-2 text-base font-bold text-leaf">
            {formatBDT(purchase.amount)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 rounded-xl bg-gray-50 p-3">
        <div>
          <div className="flex items-center gap-1 text-xs text-gray-400">
            <CalendarDays size={13} aria-hidden="true" />
            Order Date
          </div>
          <p className="mt-1 text-sm font-medium text-gray-700">
            {formatPurchaseDate(purchase.createdAt)}
          </p>
        </div>

        <div>
          <div className="text-xs text-gray-400">Payment</div>
          <div className="mt-1">
            <PaymentStatusBadge status={purchase.paymentStatus} />
          </div>
        </div>
      </div>

      <Link
        href={`/dashboard/seller/purchases/${purchase._id}`}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-leaf py-3 text-sm font-semibold text-leaf transition hover:bg-leaf hover:text-white"
      >
        <Eye size={17} aria-hidden="true" />
        View Details
      </Link>
    </article>
  );
}
