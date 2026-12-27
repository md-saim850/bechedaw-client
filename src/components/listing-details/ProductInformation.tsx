import { CalendarDays, Eye, MapPin, Tag } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Listing } from "@/types/listing";

interface ProductInformationProps {
  listing: Listing;
}

function getCategoryLabel(listing: Listing) {
  if (listing.category && typeof listing.category === "object") {
    return listing.category.name;
  }

  if (
    typeof listing.category === "string" &&
    listing.category.trim().length > 0
  ) {
    return listing.category;
  }

  if (listing.categoryId && !/^[a-f\d]{24}$/i.test(listing.categoryId)) {
    return listing.categoryId;
  }

  return "Uncategorized";
}

function formatDate(value?: string) {
  if (!value) return "Recently";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Recently";

  return date.toLocaleDateString("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function ProductInformation({
  listing,
}: ProductInformationProps) {
  const categoryLabel = getCategoryLabel(listing);
  const location = listing.location?.trim() || "Location not specified";
  const views = listing.views ?? 0;

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <Badge className="border-transparent bg-mint text-leaf hover:bg-mint">
          <Tag className="mr-1.5 h-3 w-3" />
          {categoryLabel}
        </Badge>

        {listing.isFeatured && (
          <Badge className="border-transparent bg-ink text-white hover:bg-ink">
            Featured
          </Badge>
        )}
      </div>

      <h1 className="break-words text-2xl font-black leading-tight tracking-tight text-ink sm:text-3xl">
        {listing.title}
      </h1>

      <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-500">
        <span className="inline-flex min-w-0 items-center gap-1.5">
          <MapPin size={16} className="shrink-0 text-leaf" aria-hidden="true" />
          <span className="truncate">{location}</span>
        </span>

        <span className="inline-flex items-center gap-1.5">
          <Eye size={16} className="shrink-0 text-leaf" aria-hidden="true" />
          <span>
            {views.toLocaleString("en-BD")} {views === 1 ? "view" : "views"}
          </span>
        </span>

        <span className="inline-flex items-center gap-1.5">
          <CalendarDays
            size={16}
            className="shrink-0 text-leaf"
            aria-hidden="true"
          />
          <span>
            Posted{" "}
            <time dateTime={listing.createdAt}>{formatDate(listing.createdAt)}</time>
          </span>
        </span>
      </div>
    </section>
  );
}
