"use client";

import { useCallback, useEffect, useState } from "react";

import { getSellerListing } from "@/lib/seller-listings";
import type { SellerListingDetail } from "../types";
import { EditListingForm } from "./EditListingForm";
import { ListingEditError } from "./ListingEditError";
import { ListingEditLoading } from "./ListingEditLoading";

interface EditListingPageProps {
  listingId: string;
}

export function EditListingPage({ listingId }: EditListingPageProps) {
  const [listing, setListing] = useState<SellerListingDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    setListing(null);

    getSellerListing(listingId)
      .then((result) => {
        if (!active) return;
        setListing(result);
      })
      .catch((loadError) => {
        if (!active) return;
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Unable to load this listing.",
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [listingId, reloadKey]);

  const handleRetry = useCallback(() => {
    setReloadKey((key) => key + 1);
  }, []);

  if (loading) return <ListingEditLoading />;

  if (error || !listing) {
    return (
      <ListingEditError
        message={error || "This listing could not be found."}
        onRetry={handleRetry}
      />
    );
  }

  return <EditListingForm key={listing._id} listing={listing} />;
}
