"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Eye, Package, UserRound } from "lucide-react";

import { OrderStatusBadge } from "./OrderStatusBadge";
import { PaymentStatusBadge } from "./PaymentStatusBadge";
import { SalesStatusActionButton } from "./SalesStatusActionButton";
import {
  formatBDT,
  formatSaleDate,
  getAllowedNextStatuses,
  getDisplayOrderId,
} from "./sales-utils";
import type { SellerSale } from "./types";

interface SalesCardProps {
  order: SellerSale;
  onUpdateStatus: (order: SellerSale) => void;
}

export function SalesCard({ order, onUpdateStatus }: SalesCardProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = Boolean(order.productImage) && !imageFailed;
  const nextStatuses = getAllowedNextStatuses(order);

  return (
    <article className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between gap-3 border-b border-gray-100 pb-3">
        <div className="min-w-0">
          <p className="text-xs text-gray-400">Order ID</p>
          <h3
            title={order._id}
            className="mt-1 truncate font-mono text-sm font-bold text-gray-800"
          >
            {getDisplayOrderId(order)}
          </h3>
        </div>

        <OrderStatusBadge status={order.orderStatus} />
      </div>

      <div className="flex gap-3 py-4">
        <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-mint text-leaf">
          {showImage ? (
            <Image
              src={order.productImage as string}
              alt={order.productTitle}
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
            {order.productTitle}
          </h4>

          <p className="mt-2 flex items-center gap-1.5 text-xs text-gray-500">
            <UserRound size={13} aria-hidden="true" />
            <span className="truncate">{order.buyerName}</span>
          </p>

          <p className="mt-2 text-base font-bold text-leaf">
            {formatBDT(order.amount)}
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
            {formatSaleDate(order.createdAt)}
          </p>
        </div>

        <div>
          <div className="text-xs text-gray-400">Payment</div>
          <div className="mt-1">
            <PaymentStatusBadge status={order.paymentStatus} />
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-2">
        <Link
          href={`/dashboard/seller/sales/${order._id}`}
          aria-label={`View order details for ${order.productTitle}`}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-leaf py-2.5 text-sm font-semibold text-leaf transition hover:bg-leaf hover:text-white"
        >
          <Eye size={16} aria-hidden="true" />
          View Details
        </Link>

        {nextStatuses.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {nextStatuses.map((status) => (
              <SalesStatusActionButton
                key={status}
                status={status}
                onClick={() => onUpdateStatus(order)}
                className="h-10 flex-1 justify-center rounded-xl"
              />
            ))}
          </div>
        ) : null}
      </div>
    </article>
  );
}
