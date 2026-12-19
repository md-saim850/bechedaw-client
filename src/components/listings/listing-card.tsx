import Link from "next/link";
import type { Listing } from "@/types/listing";
import Image from "next/image";
export function ListingCard({ listing }: { listing: Listing }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-black/5 bg-white transition hover:-translate-y-1 hover:shadow-soft">
      <div className="aspect-[4/3] bg-mint">
        <Image
          width={300}
          height={300}
          src={
            listing.images?.[0] ||
            "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=800"
          }
          alt={listing.title}
          className="h-full w-full object-cover"
        />
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full bg-mint px-2.5 py-1 text-xs font-semibold capitalize text-leaf">
            {listing.condition}
          </span>
          <span className="text-xs text-gray-500">{listing.location}</span>
        </div>
        <h3 className="mt-3 line-clamp-1 font-bold">{listing.title}</h3>
        <p className="mt-2 text-lg font-black">
          ৳{listing.price.toLocaleString("en-BD")}
        </p>
        <Link
          href={`/listing/${listing._id}`}
          className="mt-4 inline-flex text-sm font-semibold text-leaf"
        >
          View details →
        </Link>
      </div>
    </article>
  );
}
