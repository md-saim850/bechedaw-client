"use client";
import { useEffect, useState } from "react";
import { ListingCard } from "./listing-card";
import { api } from "@/lib/api";
import type { Listing } from "@/types/listing";
export function ListingGrid({ featured = false }: { featured?: boolean }) {
  const [items, setItems] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    api<Listing[]>(
      `/listings${featured ? "?featured=true&limit=4" : "?limit=12"}`,
    )
      .then(setItems)
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  }, [featured]);
  if (loading)
    return (
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((n) => (
          <div key={n} className="h-72 animate-pulse rounded-2xl bg-gray-200" />
        ))}
      </div>
    );
  if (!items.length)
    return (
      <div className="rounded-2xl border border-dashed p-10 text-center text-gray-500">
        No approved listings yet. Check back soon.
      </div>
    );
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <ListingCard key={item._id} listing={item} />
      ))}
    </div>
  );
}
