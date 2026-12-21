"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Eye, Package } from "lucide-react";

import { Button } from "@/components/ui/button";
import { OrderStatusBadge } from "../sales/OrderStatusBadge";
import { PaymentStatusBadge } from "../sales/PaymentStatusBadge";
import {
  formatBDT,
  formatPurchaseDate,
  getDisplayOrderId,
} from "./purchase-utils";
import type { SellerPurchase } from "./types";

interface PurchasesTableProps {
  purchases: SellerPurchase[];
}

function PurchasesTableRow({ purchase }: { purchase: SellerPurchase }) {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = Boolean(purchase.productImage) && !imageFailed;

  return (
    <tr className="border-b border-gray-100 transition hover:bg-green-50/30 last:border-0">
      <td className="whitespace-nowrap px-4 py-4">
        <span
          title={purchase._id}
          className="font-mono text-xs font-semibold text-gray-700"
        >
          {getDisplayOrderId(purchase)}
        </span>
      </td>

      <td className="px-4 py-4">
        <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl bg-mint text-leaf">
          {showImage ? (
            <Image
              src={purchase.productImage as string}
              alt={purchase.productTitle}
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
        <p
          className="max-w-[240px] truncate text-sm font-semibold text-gray-900"
          title={purchase.productTitle}
        >
          {purchase.productTitle}
        </p>
      </td>

      <td className="px-4 py-4">
        <p
          className="max-w-40 truncate text-sm text-gray-600"
          title={purchase.sellerName}
        >
          {purchase.sellerName}
        </p>
      </td>

      <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-600">
        {formatPurchaseDate(purchase.createdAt)}
      </td>

      <td className="whitespace-nowrap px-4 py-4 text-sm font-bold text-leaf">
        {formatBDT(purchase.amount)}
      </td>

      <td className="px-4 py-4">
        <PaymentStatusBadge status={purchase.paymentStatus} />
      </td>

      <td className="px-4 py-4">
        <OrderStatusBadge status={purchase.orderStatus} />
      </td>

      <td className="px-4 py-4">
        <Button
          asChild
          variant="outline"
          size="sm"
          className="h-8 rounded-lg border-gray-200 px-2.5 text-xs font-semibold text-gray-600 hover:border-leaf hover:bg-green-50 hover:text-leaf"
        >
          <Link
            href={`/dashboard/seller/purchases/${purchase._id}`}
            aria-label={`View purchase details for ${purchase.productTitle}`}
          >
            <Eye size={14} aria-hidden="true" />
            View Details
          </Link>
        </Button>
      </td>
    </tr>
  );
}

export function PurchasesTable({ purchases }: PurchasesTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[1100px] text-left">
        <caption className="sr-only">
          Your purchases with order ID, product, seller, order date, amount,
          payment status, order status and details action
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
              Seller Name
            </th>
            <th scope="col" className="px-4 py-4">
              Order Date
            </th>
            <th scope="col" className="px-4 py-4">
              Amount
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
          {purchases.map((purchase) => (
            <PurchasesTableRow key={purchase._id} purchase={purchase} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
