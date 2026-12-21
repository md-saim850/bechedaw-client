"use client";

import Link from "next/link";
import { AlertCircle, ArrowLeft, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";

interface ListingEditErrorProps {
  message: string;
  onRetry?: () => void;
}

export function ListingEditError({ message, onRetry }: ListingEditErrorProps) {
  return (
    <div className="mx-auto max-w-xl rounded-2xl border border-red-100 bg-white p-6 text-center shadow-sm sm:p-8">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-500">
        <AlertCircle size={26} aria-hidden="true" />
      </div>
      <h1 className="mt-4 text-xl font-black text-ink">
        Unable to load listing
      </h1>
      <p role="alert" className="mx-auto mt-2 max-w-md text-sm text-gray-500">
        {message}
      </p>

      <div className="mt-6 flex flex-col-reverse justify-center gap-3 sm:flex-row">
        <Button
          asChild
          variant="outline"
          className="rounded-xl border-gray-200 text-gray-700 hover:border-leaf hover:text-leaf"
        >
          <Link href="/dashboard/seller/listings">
            <ArrowLeft size={15} aria-hidden="true" />
            Back to My Listings
          </Link>
        </Button>

        {onRetry ? (
          <Button
            type="button"
            onClick={onRetry}
            className="rounded-xl bg-leaf text-white hover:bg-leaf/90"
          >
            <RotateCcw size={15} aria-hidden="true" />
            Try Again
          </Button>
        ) : null}
      </div>
    </div>
  );
}
