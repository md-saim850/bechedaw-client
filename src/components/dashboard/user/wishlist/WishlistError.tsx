"use client";

import { AlertTriangle, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";

interface WishlistErrorProps {
  message: string;
  onRetry: () => void;
}

export function WishlistError({ message, onRetry }: WishlistErrorProps) {
  return (
    <div
      role="alert"
      className="rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm sm:p-12"
    >
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500">
        <AlertTriangle size={30} />
      </div>

      <h3 className="mt-4 text-lg font-bold text-gray-900">
        Couldn&apos;t load your wishlist
      </h3>

      <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">{message}</p>

      <Button
        type="button"
        onClick={onRetry}
        className="mt-5 rounded-xl bg-leaf text-white hover:bg-leaf/90"
      >
        <RotateCcw />
        Try again
      </Button>
    </div>
  );
}
