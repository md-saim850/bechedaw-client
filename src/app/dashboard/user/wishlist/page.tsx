"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { RotateCcw, SearchX } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { WishlistEmpty } from "@/components/dashboard/user/wishlist/WishlistEmpty";
import { WishlistError } from "@/components/dashboard/user/wishlist/WishlistError";
import { WishlistFilters } from "@/components/dashboard/user/wishlist/WishlistFilters";
import { WishlistGrid } from "@/components/dashboard/user/wishlist/WishlistGrid";
import { WishlistHeader } from "@/components/dashboard/user/wishlist/WishlistHeader";
import { WishlistSkeleton } from "@/components/dashboard/user/wishlist/WishlistSkeleton";
import { WishlistStats } from "@/components/dashboard/user/wishlist/WishlistStats";
import {
  DEFAULT_WISHLIST_FILTERS,
  type WishlistFilterValues,
  type WishlistItem,
} from "@/components/dashboard/user/wishlist/types";
import {
  filterAndSortWishlistItems,
  formatCategoryLabel,
  hasActiveWishlistFilters,
} from "@/components/dashboard/user/wishlist/wishlist-utils";
import {
  getWishlist,
  removeFromWishlist,
  startListingCheckout,
} from "@/lib/wishlist";

export default function WishlistPage() {
  const [items, setItems] = useState<WishlistItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [removingIds, setRemovingIds] = useState<Set<string>>(
    () => new Set(),
  );
  const [buyingId, setBuyingId] = useState<string | null>(null);
  const [filters, setFilters] = useState<WishlistFilterValues>(
    DEFAULT_WISHLIST_FILTERS,
  );

  const loadWishlist = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await getWishlist();
      setItems(Array.isArray(data) ? data : []);
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Unable to load your wishlist",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadWishlist();
  }, [loadWishlist]);

  const stats = useMemo(
    () => ({
      total: items.length,
      available: items.filter((item) => item.available).length,
      unavailable: items.filter((item) => !item.available).length,
    }),
    [items],
  );

  const categories = useMemo(() => {
    const unique = new Set<string>();
    for (const item of items) {
      if (item.listing?.categoryId) unique.add(item.listing.categoryId);
    }
    return Array.from(unique).sort((a, b) =>
      formatCategoryLabel(a).localeCompare(formatCategoryLabel(b)),
    );
  }, [items]);

  const filteredItems = useMemo(
    () => filterAndSortWishlistItems(items, filters),
    [items, filters],
  );

  const hasActiveFilters = useMemo(
    () => hasActiveWishlistFilters(filters),
    [filters],
  );

  const handleFilterChange = useCallback(
    (patch: Partial<WishlistFilterValues>) => {
      setFilters((previous) => ({ ...previous, ...patch }));
    },
    [],
  );

  const clearFilters = useCallback(() => {
    setFilters({ ...DEFAULT_WISHLIST_FILTERS });
  }, []);

  const handleRemove = useCallback(async (item: WishlistItem) => {
    setRemovingIds((previous) => {
      const next = new Set(previous);
      next.add(item.listingId);
      return next;
    });

    try {
      await removeFromWishlist(item.listingId);
      setItems((previous) =>
        previous.filter((entry) => entry.id !== item.id),
      );
      toast.success("Removed from your wishlist");
    } catch (removeError) {
      toast.error(
        removeError instanceof Error
          ? removeError.message
          : "Could not remove this item",
      );
    } finally {
      setRemovingIds((previous) => {
        const next = new Set(previous);
        next.delete(item.listingId);
        return next;
      });
    }
  }, []);

  const handleBuyNow = useCallback(async (item: WishlistItem) => {
    if (!item.listing || !item.available) return;

    const shippingAddress = window.prompt("Enter your full shipping address");
    if (!shippingAddress?.trim()) return;

    setBuyingId(item.listingId);

    try {
      const result = await startListingCheckout(
        item.listing._id,
        shippingAddress.trim(),
      );
      window.location.assign(result.url);
    } catch (checkoutError) {
      toast.error(
        checkoutError instanceof Error
          ? checkoutError.message
          : "Unable to start checkout",
      );
      setBuyingId(null);
    }
  }, []);

  return (
    <div className="space-y-6 sm:space-y-8">
      <WishlistHeader
        totalCount={loading || error ? undefined : items.length}
      />

      {loading ? (
        <WishlistSkeleton />
      ) : error ? (
        <WishlistError message={error} onRetry={loadWishlist} />
      ) : items.length === 0 ? (
        <WishlistEmpty />
      ) : (
        <>
          <WishlistStats
            total={stats.total}
            available={stats.available}
            unavailable={stats.unavailable}
          />

          <WishlistFilters
            filters={filters}
            categories={categories}
            resultCount={filteredItems.length}
            totalCount={items.length}
            hasActiveFilters={hasActiveFilters}
            onChange={handleFilterChange}
            onClear={clearFilters}
          />

          {filteredItems.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-gray-200 bg-white p-8 text-center shadow-sm sm:p-12">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-green-50 text-leaf">
                <SearchX size={30} />
              </div>

              <h3 className="mt-4 text-lg font-bold text-gray-900">
                No items match your filters
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">
                Try a different search term, category or price range to find
                what you are looking for.
              </p>

              <Button
                type="button"
                variant="outline"
                onClick={clearFilters}
                className="mt-5 rounded-xl border-gray-200 text-gray-700 hover:bg-green-50 hover:text-leaf"
              >
                <RotateCcw />
                Clear all filters
              </Button>
            </div>
          ) : (
            <WishlistGrid
              items={filteredItems}
              removingIds={removingIds}
              buyingId={buyingId}
              onRemove={handleRemove}
              onBuyNow={handleBuyNow}
            />
          )}
        </>
      )}
    </div>
  );
}
