import Image from "next/image";
import { Package } from "lucide-react";
import { OrderDetails } from "./types";
import { formatBuyerOrderAmount } from "../orders/order-utils";

export function OrderProductCard({ order }: { order: OrderDetails }) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center gap-2">
        <Package size={19} className="text-leaf" />
        <h2 className="font-bold text-gray-900">Product Information</h2>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row">
        {order.listing.image ? (
          <Image
            src={order.listing.image}
            alt={order.listing.title}
            width={130}
            height={130}
            className="h-32 w-full rounded-xl object-cover sm:w-32"
          />
        ) : (
          <div className="flex h-32 w-full shrink-0 items-center justify-center rounded-xl bg-mint text-leaf sm:w-32">
            <Package size={34} aria-hidden="true" />
          </div>
        )}

        <div className="flex-1">
          <h3 className="text-lg font-bold text-gray-900">
            {order.listing.title}
          </h3>

          <p className="mt-2 text-sm text-gray-500">
            Condition:{" "}
            <span className="font-medium capitalize text-gray-700">
              {order.listing.condition || "Not specified"}
            </span>
          </p>

          <p className="mt-1 text-sm text-gray-500">
            Quantity: {order.quantity}
          </p>

          <p className="mt-3 text-xl font-bold text-leaf">
            {formatBuyerOrderAmount(order.totalAmount)}
          </p>
        </div>
      </div>
    </div>
  );
}
