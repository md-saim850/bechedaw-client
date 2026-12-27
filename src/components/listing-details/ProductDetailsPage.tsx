import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { Listing, Seller } from "@/types/listing";

import ProductGallery from "./ProductGallery";
import ProductInformation from "./ProductInformation";
import ProductPrice from "./ProductPrice";
import ProductDescription from "./ProductDescription";
import ProductSpecifications from "./ProductSpecifications";
import ProductLocation from "./ProductLocation";
import SellerInformation from "./SellerInformation";
import ProductActions from "./ProductActions";
import ListingReviews from "./ListingReviews";
import RelatedListings from "./RelatedListings";

interface ProductDetailsPageProps {
  listing: Listing;
  relatedListings?: Listing[];
}

function getListingSeller(listing: Listing): {
  seller: Seller | null;
  sellerId: string | null;
} {
  if (
    listing.sellerId &&
    typeof listing.sellerId === "object" &&
    listing.sellerId !== null
  ) {
    const seller = listing.sellerId as Seller;
    return {
      seller,
      sellerId: seller._id || null,
    };
  }

  const sellerId =
    typeof listing.sellerId === "string" && listing.sellerId.trim()
      ? listing.sellerId.trim()
      : null;

  return { seller: null, sellerId };
}

function getListingCategoryId(listing: Listing): string | undefined {
  if (listing.category && typeof listing.category === "object") {
    return listing.category._id || listing.categoryId;
  }
  return listing.categoryId || undefined;
}

export default function ProductDetailsPage({
  listing,
  relatedListings = [],
}: ProductDetailsPageProps) {
  const { seller, sellerId } = getListingSeller(listing);
  const canPurchase =
    listing.status === "approved" || listing.status === "active";
  const categoryId = getListingCategoryId(listing);

  return (
    <main className="container space-y-10 py-6 md:py-10">
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 text-sm text-gray-500"
      >
        <Link href="/" className="transition hover:text-leaf">
          Home
        </Link>
        <ChevronRight size={14} className="shrink-0 text-gray-400" />
        <Link href="/browse" className="transition hover:text-leaf">
          Browse
        </Link>
        {categoryId && (
          <>
            <ChevronRight size={14} className="shrink-0 text-gray-400" />
            <Link
              href={`/browse?categoryId=${encodeURIComponent(categoryId)}`}
              className="hidden truncate transition hover:text-leaf sm:inline"
            >
              {typeof listing.category === "object" && listing.category?.name
                ? listing.category.name
                : "Category"}
            </Link>
          </>
        )}
        <ChevronRight size={14} className="shrink-0 text-gray-400" />
        <span className="truncate text-ink">{listing.title}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.55fr)_minmax(340px,1fr)]">
        <div className="order-1 min-w-0 lg:col-start-1 lg:row-start-1">
          <ProductGallery images={listing.images ?? []} title={listing.title} />
        </div>

        <aside className="order-2 flex flex-col gap-6 lg:sticky lg:top-24 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start">
          <ProductInformation listing={listing} />

          <div className="space-y-5 rounded-2xl border border-black/5 bg-white p-5 shadow-soft">
            <ProductPrice
              price={listing.price}
              originalPrice={listing.originalPrice}
              condition={listing.condition}
              status={listing.status}
            />

            {listing.status === "sold" && (
              <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
                This product has already been sold.
              </p>
            )}

            {!canPurchase && listing.status !== "sold" && (
              <p className="rounded-lg bg-paper px-3 py-2 text-sm text-gray-500">
                This listing is not available for purchase right now.
              </p>
            )}

            <div className="border-t border-black/5 pt-4">
              <ProductActions listing={listing} />
            </div>
          </div>

          <SellerInformation seller={seller} disabled={!canPurchase} />
        </aside>

        <div className="order-3 min-w-0 space-y-6 lg:col-start-1 lg:row-start-2">
          <ProductDescription description={listing.description} />
          <ProductSpecifications listing={listing} />
          <ProductLocation location={listing.location} />
        </div>
      </div>

      <ListingReviews sellerId={sellerId} sellerName={seller?.name} />

      <RelatedListings listings={relatedListings} />
    </main>
  );
}
