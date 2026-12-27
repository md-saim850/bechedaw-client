import type { Metadata } from "next";
import { notFound } from "next/navigation";

import ProductDetailsPage from "@/components/listing-details/ProductDetailsPage";
import {
  getListingById,
  getListingCategoryId,
  getRelatedListings,
  isPublicListing,
  isValidListingId,
} from "@/lib/listing-details";
import type { Listing } from "@/types/listing";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

const SITE_NAME = "Bechedaw";
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.CLIENT_URL ||
  "http://localhost:3000";

function formatCondition(condition: string): string {
  return condition
    .split(/[-_ ]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function truncateText(value: string, maxLength: number): string {
  const text = value.replace(/\s+/g, " ").trim();
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength - 1).trimEnd()}…`;
}

function getListingImage(listing: Listing): string | null {
  const image = listing.images?.find(
    (entry) =>
      typeof entry === "string" &&
      (entry.startsWith("https://") || entry.startsWith("http://")),
  );
  return image ?? null;
}

function buildListingDescription(listing: Listing): string {
  const description = listing.description?.trim();
  if (description) return truncateText(description, 160);

  const condition = formatCondition(listing.condition);
  const location = listing.location?.trim();
  const locationText = location ? ` in ${location}` : "";
  const price = Number.isFinite(listing.price)
    ? `৳${listing.price.toLocaleString("en-BD")}`
    : "an affordable price";

  return truncateText(
    `Buy ${listing.title} in ${condition} condition for ${price}${locationText} on ${SITE_NAME}.`,
    160,
  );
}

function buildListingMetadata(listing: Listing): Metadata {
  const title = `${listing.title} | ${SITE_NAME}`;
  const description = buildListingDescription(listing);
  const image = getListingImage(listing);
  const path = `/listing/${encodeURIComponent(listing._id)}`;
  const categoryName =
    listing.category && typeof listing.category === "object"
      ? listing.category.name
      : undefined;
  const keywords = [
    listing.title,
    categoryName,
    formatCondition(listing.condition),
    listing.location,
    "second-hand marketplace",
    SITE_NAME,
  ].filter((keyword): keyword is string => Boolean(keyword?.trim()));

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    keywords,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title,
      description,
      url: path,
      ...(image
        ? {
            images: [
              {
                url: image,
                alt: listing.title,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title,
      description,
      ...(image ? { images: [image] } : {}),
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

const notFoundMetadata: Metadata = {
  title: `Listing not found | ${SITE_NAME}`,
  description:
    "This listing may have been sold, removed, or is no longer available on Bechedaw.",
  robots: {
    index: false,
    follow: false,
  },
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;

  if (!isValidListingId(id)) return notFoundMetadata;

  try {
    const listing = await getListingById(id);

    if (!listing || !isPublicListing(listing)) {
      return notFoundMetadata;
    }

    return buildListingMetadata(listing);
  } catch (error) {
    console.error("Listing metadata fetch error:", error);
    return {
      title: `Listing details | ${SITE_NAME}`,
      robots: { index: false, follow: false },
    };
  }
}

export default async function ListingDetailsPage({ params }: PageProps) {
  const { id } = await params;

  if (!isValidListingId(id)) {
    notFound();
  }

  const listing = await getListingById(id);

  if (!listing || !isPublicListing(listing)) {
    notFound();
  }

  const relatedListings = await getRelatedListings(
    getListingCategoryId(listing),
    listing._id,
  );

  return (
    <ProductDetailsPage
      listing={listing}
      relatedListings={relatedListings}
    />
  );
}
