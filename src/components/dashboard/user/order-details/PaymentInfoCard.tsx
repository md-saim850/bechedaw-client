import { CreditCard, CheckCircle } from "lucide-react";
import { OrderDetails } from "./types";
import { OrderStatusBadge } from "../orders/OrderStatusBadge";

export function PaymentInfoCard({
  order,
}: {
  order: OrderDetails;
}) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center gap-2">
        <CreditCard size={19} className="text-leaf" />
        <h2 className="font-bold text-gray-900">
          Payment Information
        </h2>
      </div>

      <div className="space-y-4 text-sm">
        <div className="flex justify-between gap-3">
          <span className="text-gray-500">Payment Status</span>
          <OrderStatusBadge status={order.paymentStatus} />
        </div>

        <div className="flex justify-between">
          <span className="text-gray-500">Quantity</span>
          <span className="font-medium">{order.quantity}</span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-500">Product Price</span>
          <span className="font-medium">
            ৳{order.listing.price.toLocaleString("en-BD")}
          </span>
        </div>

        <div className="border-t pt-4">
          <div className="flex justify-between text-base font-bold">
            <span>Total Amount</span>
            <span className="text-leaf">
              ৳{order.totalAmount.toLocaleString("en-BD")}
            </span>
          </div>
        </div>

        {order.paymentStatus === "paid" && (
          <div className="flex items-center gap-2 rounded-xl bg-green-50 p-3 text-xs font-medium text-green-700">
            <CheckCircle size={16} />
            Payment successfully completed
          </div>
        )}
      </div>
    </div>
  );
}