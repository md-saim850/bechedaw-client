import { notFound } from "next/navigation";

import { OrderDetailsHeader } from "@/components/dashboard/user/order-details/OrderDetailsHeader";
import { OrderProductCard } from "@/components/dashboard/user/order-details/OrderProductCard";
import { SellerInfoCard } from "@/components/dashboard/user/order-details/SellerInfoCard";
import { PaymentInfoCard } from "@/components/dashboard/user/order-details/PaymentInfoCard";
import { OrderTimeline } from "@/components/dashboard/user/order-details/OrderTimeline";
import { OrderActions } from "@/components/dashboard/user/order-details/OrderActions";

import { OrderDetails } from "@/components/dashboard/user/order-details/types";

const demoOrder: OrderDetails = {
  _id: "order001",
  orderNumber: "BCD-1001",
  quantity: 1,
  totalAmount: 65000,
  paymentStatus: "paid",
  orderStatus: "shipped",
  createdAt: "2026-12-15",

  listing: {
    _id: "listing001",
    title: "Apple iPhone 13 Pro 128GB",
    image:
      "https://images.unsplash.com/photo-1632633173522-1f1b7e8f5c4d?w=500",
    price: 65000,
    condition: "Like New",
  },

  seller: {
    name: "Karim Ahmed",
    email: "karim@example.com",
    phone: "+8801712345678",
    image: "https://i.pravatar.cc/150?img=12",
    location: "Dohar, Dhaka",
  },

  shippingAddress: {
    name: "MD. Saim",
    phone: "+8801712345678",
    address: "Dohar, Dhaka",
    city: "Dhaka",
  },

  timeline: [
    {
      status: "pending",
      description: "Your order has been placed.",
      date: "2026-12-15",
      completed: true,
    },
    {
      status: "confirmed",
      description: "Seller confirmed your order.",
      date: "2026-12-15",
      completed: true,
    },
    {
      status: "processing",
      description: "Your order is being prepared.",
      date: "2026-12-16",
      completed: true,
    },
    {
      status: "shipped",
      description: "Your package is on its way.",
      date: "2026-12-17",
      completed: true,
    },
    {
      status: "delivered",
      description: "Your order will be marked delivered after receipt.",
      date: "",
      completed: false,
    },
  ],
};

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function OrderDetailsPage({
  params,
}: PageProps) {
  const { id } = await params;

  // Demo validation. Replace with API request using id.
  if (id !== demoOrder._id) {
    notFound();
  }

  const order = demoOrder;

  return (
    <div className="space-y-7">
      <OrderDetailsHeader order={order} />

      <div className="grid gap-6 xl:grid-cols-3">
        {/* Main Content */}
        <div className="space-y-6 xl:col-span-2">
          <OrderProductCard order={order} />

          <OrderTimeline timeline={order.timeline} />

          {/* Shipping Address */}
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h2 className="mb-4 font-bold text-gray-900">
              Shipping Address
            </h2>

            <p className="text-sm font-semibold text-gray-800">
              {order.shippingAddress.name}
            </p>

            <p className="mt-2 text-sm text-gray-500">
              {order.shippingAddress.address},{" "}
              {order.shippingAddress.city}
            </p>

            <p className="mt-2 text-sm text-gray-500">
              {order.shippingAddress.phone}
            </p>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <PaymentInfoCard order={order} />

          <SellerInfoCard seller={order.seller} />

          <OrderActions order={order} />
        </div>
      </div>
    </div>
  );
}