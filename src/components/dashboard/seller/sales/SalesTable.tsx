"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  Eye,
  Package,
  Truck,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { OrderStatusBadge } from "./OrderStatusBadge";
import { PaymentStatusBadge } from "./PaymentStatusBadge";
import {
  formatBDT,
  formatSaleDate,
  getAllowedNextStatuses,
  getDisplayOrderId,
} from "./sales-utils";
import type { SellerSale, SellerSaleUpdatableStatus } from "./types";

interface SalesTableProps {
  orders: SellerSale[];
  onUpdateStatus: (order: SellerSale) => void;
}

interface SalesTableRowProps {
  order: SellerSale;
  onUpdateStatus: (order: SellerSale) => void;
}

function StatusActionButton({
  status,
  onClick,
}: {
  status: SellerSaleUpdatableStatus;
  onClick: () => void;
}) {
  const Icon = status === "shipped" ? Truck : CheckCircle2;

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={onClick}
      title={status === "shipped" ? "Mark order as shipped" : "Mark order as delivered"}
      className="h-8 rounded-lg border-green-200 bg-mint px-2.5 text-xs font-semibold text-leaf hover:border-leaf hover:bg-green-100"
    >
      <Icon size={14} aria-hidden="true" />
      {status === "shipped" ? "Mark Shipped" : "Mark Delivered"}
    </Button>
  );
}

function SalesTableRow({ order, onUpdateStatus }: SalesTableRowProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = Boolean(order.productImage) && !imageFailed;
  const nextStatuses = getAllowedNextStatuses(order);

  return (
    <tr className="border-b border-gray-100 transition hover:bg-green-50/30 last:border-0">
      <td className="whitespace-nowrap px-4 py-4">
        <span
          title={order._id}
          className="font-mono text-xs font-semibold text-gray-700"
        >
          {getDisplayOrderId(order)}
        </span>
      </td>

      <td className="px-4 py-4">
        <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl bg-mint text-leaf">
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
      </td>

      <td className="px-4 py-4">
        <div className="min-w-[170px] max-w-[240px]">
          <p
            className="truncate text-sm font-semibold text-gray-900"
            title={order.productTitle}
          >
            {order.productTitle}
          </p>
          <p className="mt-0.5 truncate text-xs text-gray-400">
            {order.buyerName}
          </p>
        </div>
      </td>

      <td className="px-4 py-4 text-sm text-gray-600">
        <p className="max-w-36 truncate">{order.buyerName}</p>
      </td>

      <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-600">
        {order.buyerPhone ? (
          <a
            href={`tel:${order.buyerPhone}`}
            className="transition hover:text-leaf hover:underline"
          >
            {order.buyerPhone}
          </a>
        ) : (
          <span className="text-gray-400">Not provided</span>
        )}
      </td>

      <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-600">
        {formatSaleDate(order.createdAt)}
      </td>

      <td className="whitespace-nowrap px-4 py-4 text-sm font-bold text-leaf">
        {formatBDT(order.amount)}
      </td>

      <td className="px-4 py-4">
        <PaymentStatusBadge status={order.paymentStatus} />
      </td>

      <td className="px-4 py-4">
        <OrderStatusBadge status={order.orderStatus} />
      </td>

      <td className="px-4 py-4">
        <div className="flex min-w-[150px] flex-wrap items-center gap-1.5">
          <Button
            asChild
            variant="outline"
            size="sm"
            className="h-8 rounded-lg border-gray-200 px-2.5 text-xs font-semibold text-gray-600 hover:border-leaf hover:bg-green-50 hover:text-leaf"
          >
            <Link
              href={`/dashboard/seller/sales/${order._id}`}
              aria-label={`View order details for ${order.productTitle}`}
            >
              <Eye size={14} aria-hidden="true" />
              View
            </Link>
          </Button>

          {nextStatuses.map((status) => (
            <StatusActionButton
              key={status}
              status={status}
              onClick={() => onUpdateStatus(order)}
            />
          ))}
        </div>
      </td>
    </tr>
  );
}

export function SalesTable({ orders, onUpdateStatus }: SalesTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[1280px] text-left">
        <caption className="sr-only">
          Orders received from buyers with order ID, product, buyer contact,
          order date, amount, payment status, order status and actions
        </caption>
        <thead>
          <tr className="border-b border-gray-100 bg-gray-50/80 text-xs font-semibold uppercase tracking-wide text-gray-500">
            <th scope="col" className="px-4 py-4">
              Order ID
            </th>
            <th scope="col" className="px-4 py-4">
              Product Image
            </th>
            <th scope="col" className="px-4 py-4">
              Product Name
            </th>
            <th scope="col" className="px-4 py-4">
              Buyer Name
            </th>
            <th scope="col" className="px-4 py-4">
              Buyer Phone
            </th>
            <th scope="col" className="px-4 py-4">
              Order Date
            </th>
            <th scope="col" className="px-4 py-4">
              Total Amount
            </th>
            <th scope="col" className="px-4 py-4">
              Payment Status
            </th>
            <th scope="col" className="px-4 py-4">
              Order Status
            </th>
            <th scope="col" className="px-4 py-4">
              Actions
            </th>
          </tr>
        </thead>

        <tbody>
          {orders.map((order) => (
            <SalesTableRow
              key={order._id}
              order={order}
              onUpdateStatus={onUpdateStatus}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
