
import { notFound } from "next/navigation";
import ProductDetailsClient from "@/components/listing-details/ProductDetailsClient";
import type { Listing } from "@/types/listing";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

async function getListing(id: string): Promise<Listing | null> {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/listings/${id}`,
      {
        cache: "no-store",
      }
    );

    if (response.status === 404) {
      return null;
    }

    if (!response.ok) {
      throw new Error("Failed to fetch listing details");
    }

    const result = await response.json();

    return result.data ?? null;
  } catch (error) {
    console.error("Listing fetch error:", error);
    throw error;
  }
}

export default async function ListingDetailsPage({
  params,
}: PageProps) {
  const { id } = await params;

  const listing = await getListing(id);

  console.log(listing);
  // if (!listing) {
  //   notFound();
  // }

  // if (
  //   listing.status !== "approved" &&
  //   listing.status !== "active"
  // ) {
  //   notFound();
  // }

  // return <ProductDetailsClient listing={listing} />;
}
