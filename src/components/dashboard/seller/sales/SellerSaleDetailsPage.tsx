"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { AlertCircle, ArrowLeft, Loader2, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { getSellerSale } from "@/lib/seller-sales";
import { SalesOrderDetails } from "./SalesOrderDetails";
import { UpdateOrderStatusDialog } from "./UpdateOrderStatusDialog";
import type { SellerSaleDetail } from "./types";

interface SellerSaleDetailsPageProps {
  orderId: string;
}

function SaleDetailsLoading() {
  return (
    <div className="space-y-6" role="status" aria-live="polite">
      <div className="space-y-3">
        <div className="h-4 w-32 animate-pulse rounded-full bg-gray-100" />
        <div className="h-8 w-56 animate-pulse rounded-xl bg-gray-100" />
        <div className="h-4 w-72 max-w-full animate-pulse rounded-full bg-gray-100" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
        <div className="space-y-6">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-center gap-2 text-sm font-semibold text-gray-600">
              <Loader2
                size={16}
                className="animate-spin text-leaf"
                aria-hidden="true"
              />
              Loading order details...
            </div>
            <div className="mt-6 space-y-4">
              {Array.from({ length: 5 }).map((_, index) => (
                <div
                  key={index}
                  className="h-6 animate-pulse rounded-lg bg-gray-100"
                />
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="h-5 w-40 animate-pulse rounded-full bg-gray-100" />
            <div className="mt-5 h-12 w-12 animate-pulse rounded-full bg-gray-100" />
            <div className="mt-4 space-y-3">
              <div className="h-4 w-2/3 animate-pulse rounded-full bg-gray-100" />
              <div className="h-4 w-1/2 animate-pulse rounded-full bg-gray-100" />
            </div>
          </div>
        </div>
      </div>

      <span className="sr-only">Loading order details</span>
    </div>
  );
}

export function SellerSaleDetailsPage({ orderId }: SellerSaleDetailsPageProps) {
  const [order, setOrder] = useState<SellerSaleDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [dialogOrder, setDialogOrder] = useState<SellerSaleDetail | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    setOrder(null);
    setDialogOrder(null);

    getSellerSale(orderId)
      .then((result) => {
        if (!active) return;
        setOrder(result);
      })
      .catch((loadError) => {
        if (!active) return;
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Unable to load this order.",
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [orderId, reloadKey]);

  const handleRetry = useCallback(() => {
    setReloadKey((key) => key + 1);
  }, []);

  const handleUpdated = useCallback((updated: SellerSaleDetail) => {
    setOrder(updated);
    setDialogOrder(null);
  }, []);

  if (loading) return <SaleDetailsLoading />;

  if (error || !order) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-red-100 bg-white p-6 text-center shadow-sm sm:p-8">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-500">
          <AlertCircle size={26} aria-hidden="true" />
        </div>
        <h1 className="mt-4 text-xl font-black text-ink">
          Unable to load order
        </h1>
        <p role="alert" className="mx-auto mt-2 max-w-md text-sm text-gray-500">
          {error || "This order could not be found."}
        </p>

        <div className="mt-6 flex flex-col-reverse justify-center gap-3 sm:flex-row">
          <Button
            asChild
            variant="outline"
            className="rounded-xl border-gray-200 text-gray-700 hover:border-leaf hover:text-leaf"
          >
            <Link href="/dashboard/seller/sales">
              <ArrowLeft size={15} aria-hidden="true" />
              Back to My Sales
            </Link>
          </Button>

          <Button
            type="button"
            onClick={handleRetry}
            className="rounded-xl bg-leaf text-white hover:bg-leaf/90"
          >
            <RotateCcw size={15} aria-hidden="true" />
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  return (
    <>
      <SalesOrderDetails order={order} onUpdateStatus={setDialogOrder} />
      <UpdateOrderStatusDialog
        order={dialogOrder}
        onClose={() => setDialogOrder(null)}
        onUpdated={handleUpdated}
      />
    </>
  );
}
