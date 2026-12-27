"use client";

import { useCallback, useEffect, useState } from "react";
import { AlertTriangle, RotateCcw, ShoppingBag } from "lucide-react";

import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { getFeaturedListings } from "@/lib/home";
import type { Listing } from "@/types/listing";
import { ListingCard } from "./listing-card";

interface ListingGridProps {
  featured?: boolean;
  categoryId?: string;
  categoryName?: string;
}

export function ListingGrid({
  featured = false,
  categoryId,
  categoryName,
}: ListingGridProps) {
  const [items, setItems] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadListings = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      if (featured) {
        const data = await getFeaturedListings(4);
        setItems(Array.isArray(data) ? data : []);
      } else {
        const params = new URLSearchParams({ limit: "12" });
        if (categoryId) params.set("categoryId", categoryId);
        else if (categoryName) params.set("category", categoryName);

        const data = await api<Listing[]>(`/listings?${params.toString()}`);
        setItems(Array.isArray(data) ? data : []);
      }
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Unable to load listings.",
      );
    } finally {
      setLoading(false);
    }
  }, [featured, categoryId, categoryName]);

  useEffect(() => {
    void loadListings();
  }, [loadListings]);

  if (loading) {
    return (
      <div
        className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        aria-busy="true"
        aria-label="Loading listings"
      >
        {[1, 2, 3, 4].map((n) => (
          <div
            key={n}
            className="overflow-hidden rounded-2xl border border-black/5 bg-white p-3"
          >
            <div className="aspect-[4/3] animate-pulse rounded-xl bg-gray-100" />
            <div className="mt-4 h-4 w-1/3 animate-pulse rounded bg-gray-100" />
            <div className="mt-3 h-5 w-4/5 animate-pulse rounded bg-gray-100" />
            <div className="mt-2 h-3 w-full animate-pulse rounded bg-gray-100" />
            <div className="mt-4 h-5 w-1/2 animate-pulse rounded bg-gray-100" />
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div
        role="alert"
        className="flex flex-col items-center justify-center rounded-2xl border border-red-100 bg-white p-10 text-center"
      >
        <AlertTriangle size={28} className="text-red-500" />
        <p className="mt-3 text-base font-semibold text-ink">
          Couldn&apos;t load listings
        </p>
        <p className="mt-1 max-w-md text-sm text-gray-500">{error}</p>
        <Button
          type="button"
          onClick={() => void loadListings()}
          className="mt-4 rounded-xl bg-leaf text-white hover:bg-leaf/90"
        >
          <RotateCcw size={15} />
          Try again
        </Button>
      </div>
    );
  }

  if (!items.length) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-white p-12 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-mint text-leaf">
          <ShoppingBag size={22} />
        </div>
        <p className="mt-3 text-base font-semibold text-ink">
          No approved listings available
        </p>
        <p className="mt-1 text-sm text-gray-500">
          {categoryName
            ? `No active listings found in ${categoryName} right now.`
            : "Check back soon for new pre-loved finds from the community."}
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <ListingCard key={item._id} listing={item} />
      ))}
    </div>
  );
}
