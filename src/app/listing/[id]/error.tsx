"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";

interface ListingErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ListingError({ error, reset }: ListingErrorProps) {
  useEffect(() => {
    console.error("Listing details error:", error);
  }, [error]);

  return (
    <main className="container py-16">
      <div
        role="alert"
        className="mx-auto flex max-w-lg flex-col items-center gap-4 rounded-2xl border border-black/5 bg-white px-6 py-12 text-center shadow-soft"
      >
        <span className="grid h-14 w-14 place-items-center rounded-full bg-red-50 text-red-500">
          <AlertTriangle size={26} aria-hidden="true" />
        </span>

        <div>
          <h1 className="text-2xl font-bold tracking-tight text-ink">
            Unable to load this listing
          </h1>
          <p className="mt-2 text-sm leading-6 text-gray-500">
            Something went wrong while fetching the listing details. Please try
            again or browse other listings.
          </p>
        </div>

        <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
          <Button
            type="button"
            onClick={reset}
            className="bg-leaf text-white hover:bg-leaf/90"
          >
            <RotateCcw aria-hidden="true" />
            Try again
          </Button>
          <Button
            asChild
            variant="outline"
            className="border-black/10 bg-white text-ink hover:bg-paper hover:text-leaf"
          >
            <Link href="/browse">Browse listings</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
