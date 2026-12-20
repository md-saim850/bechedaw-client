import Link from "next/link";
import { ArrowRight } from "lucide-react";

const orders = [
  {
    id: "ORD-1001",
    product: "iPhone 13 Pro",
    amount: 65000,
    status: "Delivered",
    payment: "Paid",
  },
  {
    id: "ORD-1002",
    product: "Gaming Headphone",
    amount: 3500,
    status: "Shipped",
    payment: "Paid",
  },
  {
    id: "ORD-1003",
    product: "Mechanical Keyboard",
    amount: 4200,
    status: "Processing",
    payment: "Paid",
  },
];

export function RecentOrders() {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <h3 className="font-bold text-gray-900">Recent Orders</h3>

        <Link
          href="/dashboard/user/orders"
          className="flex items-center gap-1 text-sm font-medium text-leaf hover:underline"
        >
          View All <ArrowRight size={16} />
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px] text-left text-sm">
          <thead>
            <tr className="border-b text-xs text-gray-400">
              <th className="pb-3 font-medium">Order ID</th>
              <th className="pb-3 font-medium">Product</th>
              <th className="pb-3 font-medium">Amount</th>
              <th className="pb-3 font-medium">Payment</th>
              <th className="pb-3 font-medium">Status</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-b last:border-0">
                <td className="py-4 font-medium text-gray-700">
                  {order.id}
                </td>

                <td className="py-4 text-gray-600">{order.product}</td>

                <td className="py-4 font-semibold">
                  ৳{order.amount.toLocaleString("en-BD")}
                </td>

                <td className="py-4">
                  <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                    {order.payment}
                  </span>
                </td>

                <td className="py-4">
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}