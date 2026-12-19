
import { MapPin, Eye, CalendarDays } from "lucide-react";
import type { Listing } from "@/types/listing";

interface ProductInfoProps {
  listing: Listing;
}

export default function ProductInfo({ listing }: ProductInfoProps) {
  return (
    <div className="space-y-4">
      <div>
        <p className="text-sm font-medium text-green-700">
          {listing.categoryId}
        </p>

        <h1 className="mt-2 text-2xl font-bold tracking-tight md:text-3xl">
          {listing.title}
        </h1>
      </div>

      <div className="flex flex-wrap gap-4 text-sm text-gray-500">
        <span className="flex items-center gap-1">
          <MapPin size={16} />
          {listing.location}
        </span>

        <span className="flex items-center gap-1">
          <Eye size={16} />
          {listing.views} views
        </span>

        <span className="flex items-center gap-1">
          <CalendarDays size={16} />
          {new Date(listing.createdAt).toLocaleDateString("en-BD")}
        </span>
      </div>
    </div>
  );
}
