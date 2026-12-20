"use client";

import { WishlistCard } from "./WishlistCard";
import type { WishlistItem } from "./types";

interface WishlistGridProps {
  items: WishlistItem[];
  removingIds: ReadonlySet<string>;
  buyingId: string | null;
  onRemove: (item: WishlistItem) => void;
  onBuyNow: (item: WishlistItem) => void;
}

export function WishlistGrid({
  items,
  removingIds,
  buyingId,
  onRemove,
  onBuyNow,
}: WishlistGridProps) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
      {items.map((item) => (
        <WishlistCard
          key={item.id}
          item={item}
          removing={removingIds.has(item.listingId)}
          buying={buyingId === item.listingId}
          onRemove={onRemove}
          onBuyNow={onBuyNow}
        />
      ))}
    </div>
  );
}
