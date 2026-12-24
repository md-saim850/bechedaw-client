import { Package, Star } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function FeaturedBadge({ className }: { className?: string }) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "gap-1 rounded-full border-amber-200 bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-700",
        className,
      )}
    >
      <Star size={11} className="fill-amber-500 text-amber-500" />
      Featured
    </Badge>
  );
}

export function InactiveListingBadge({ className }: { className?: string }) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "rounded-full border-gray-200 bg-gray-50 px-2 py-0.5 text-[11px] font-semibold text-gray-600",
        className,
      )}
    >
      <Package size={11} />
      Inactive
    </Badge>
  );
}
