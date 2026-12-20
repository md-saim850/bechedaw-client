"use client";

import { Search, SlidersHorizontal } from "lucide-react";

interface OrdersFiltersProps {
  search: string;
  setSearch: (value: string) => void;
  status: string;
  setStatus: (value: string) => void;
}

export function OrdersFilters({
  search,
  setSearch,
  status,
  setStatus,
}: OrdersFiltersProps) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-gray-100 bg-white p-4 sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <Search
          size={19}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="text"
          placeholder="Search by order ID or product name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="h-11 w-full rounded-xl border border-gray-200 bg-gray-50 pl-10 pr-4 text-sm outline-none transition focus:border-leaf focus:bg-white"
        />
      </div>

      <div className="flex items-center gap-2">
        <SlidersHorizontal size={18} className="text-gray-500" />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="h-11 w-full min-w-40 rounded-xl border border-gray-200 bg-white px-3 text-sm outline-none focus:border-leaf"
        >
          <option value="all">All Orders</option>
          <option value="pending">Pending</option>
          <option value="confirmed">Confirmed</option>
          <option value="processing">Processing</option>
          <option value="shipped">Shipped</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>
    </div>
  );
}