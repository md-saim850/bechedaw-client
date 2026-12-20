import { Star } from "lucide-react";

import { cn } from "@/lib/utils";

interface ReviewStarsProps {
  rating: number;
  size?: number;
  showValue?: boolean;
  className?: string;
}

const STARS = [1, 2, 3, 4, 5];

export function ReviewStars({
  rating,
  size = 16,
  showValue = false,
  className,
}: ReviewStarsProps) {
  const safeRating = Number.isFinite(rating)
    ? Math.max(0, Math.min(5, rating))
    : 0;
  const filledStars = Math.round(safeRating);

  return (
    <div
      className={cn("inline-flex items-center gap-1", className)}
      role="img"
      aria-label={`Rated ${safeRating} out of 5`}
    >
      <span className="inline-flex items-center gap-0.5">
        {STARS.map((star) => (
          <Star
            key={star}
            size={size}
            className={cn(
              star <= filledStars
                ? "fill-amber-400 text-amber-400"
                : "fill-gray-100 text-gray-200",
            )}
          />
        ))}
      </span>

      {showValue && (
        <span className="ml-1 text-xs font-semibold text-gray-600">
          {safeRating.toFixed(1)}
        </span>
      )}
    </div>
  );
}
