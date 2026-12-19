
"use client";

import type { Listing, Seller } from "@/types/listing";

import ProductGallery from "./ProductGallery";
import ProductInfo from "./ProductInfo";
import ProductPrice from "./ProductPrice";
import ProductDescription from "./ProductDescription";
import SellerCard from "./SellerCard";
import ProductActions from "./ProductActions";
import ProductPurchase from "./ProductPurchase";

interface ProductDetailsPageProps {
  listing: Listing;
  onCheckout: (listingId: string) => Promise<void>;
  currentUserId?: string;
}

export default function ProductDetailsPage({
  listing,
  onCheckout,
  currentUserId,
}: ProductDetailsPageProps) {
  const seller =
    typeof listing.sellerId === "string"
      ? null
      : listing.sellerId as Seller;

  const isOwner = currentUserId === seller?._id;
  const canPurchase = listing.status === "approved" ||
    listing.status === "active";

  const canBuy = canPurchase && !isOwner;

  return (
    <main className="container mx-auto space-y-10 px-4 py-8">
      <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">

        {/* Left: Product information */}
        <div className="space-y-8">
          <ProductGallery
            images={listing.images}
            title={listing.title}
          />

          <ProductInfo listing={listing} />

          <div className="border-t pt-6">
            <ProductDescription
              description={listing.description}
            />
          </div>

          <div className="border-t pt-6">
            <h2 className="mb-4 text-xl font-semibold">
              Product Details
            </h2>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-500">Condition</p>
                <p className="mt-1 font-medium">
                  {listing.condition}
                </p>
              </div>

              <div>
                <p className="text-gray-500">Location</p>
                <p className="mt-1 font-medium">
                  {listing.location}
                </p>
              </div>
            </div>
          </div>

          <ProductActions />
        </div>

        {/* Right: Purchase and seller */}
        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="space-y-5 rounded-2xl border bg-white p-5">
            <ProductPrice
              price={listing.price}
              condition={listing.condition}
              status={listing.status}
            />

            {isOwner && (
              <p className="text-sm text-gray-500">
                This is your listing.
              </p>
            )}

            {listing.status === "sold" && (
              <p className="text-sm text-red-600">
                This product has already been sold.
              </p>
            )}

            <ProductPurchase
              listingId={listing._id}
              disabled={!canBuy}
              onCheckout={onCheckout}
            />
          </div>

          {seller && (
            <SellerCard
              seller={seller}
              disabled={!canPurchase || isOwner}
            />
          )}
        </aside>
      </div>
    </main>
  );
}
