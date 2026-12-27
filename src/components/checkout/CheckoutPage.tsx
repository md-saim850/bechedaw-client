"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  Loader2,
  RefreshCw,
  ShoppingBag,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { authClient } from "@/lib/auth-client";
import { getCheckoutOrder } from "@/lib/checkout";
import type { CheckoutOrderSummary } from "@/types/checkout";

import { CheckoutContent } from "./CheckoutContent";

function isAbortError(error: unknown): boolean {
  return (
    error instanceof Error &&
    (error.name === "AbortError" ||
      error.message === "The operation was aborted.")
  );
}

function CheckoutLoading() {
  return (
    <div
      className="space-y-6"
      role="status"
      aria-live="polite"
      aria-label="Loading checkout"
    >
      <div className="space-y-3">
        <div className="h-4 w-36 animate-pulse rounded-full bg-gray-200" />
        <div className="h-8 w-60 animate-pulse rounded-xl bg-gray-200" />
        <div className="h-4 w-80 max-w-full animate-pulse rounded-full bg-gray-200" />
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.55fr)_minmax(320px,1fr)]">
        <div className="space-y-6">
          {Array.from({ length: 3 }).map((_, index) => (
            <Card
              key={index}
              className="rounded-2xl border-gray-100 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center gap-2 text-sm font-semibold text-gray-500">
                <Loader2
                  className="h-4 w-4 animate-spin text-leaf"
                  aria-hidden="true"
                />
                Loading checkout details...
              </div>
              <div className="mt-5 space-y-3">
                <div className="h-5 w-2/3 animate-pulse rounded-lg bg-gray-100" />
                <div className="h-4 w-full animate-pulse rounded-lg bg-gray-100" />
                <div className="h-4 w-1/2 animate-pulse rounded-lg bg-gray-100" />
              </div>
            </Card>
          ))}
        </div>

        <div>
          <Card className="rounded-2xl border-gray-100 bg-white p-5 shadow-sm">
            <div className="h-5 w-36 animate-pulse rounded-full bg-gray-100" />
            <div className="mt-5 space-y-3">
              <div className="h-4 w-full animate-pulse rounded-full bg-gray-100" />
              <div className="h-4 w-3/4 animate-pulse rounded-full bg-gray-100" />
              <div className="h-10 w-full animate-pulse rounded-xl bg-gray-100" />
            </div>
          </Card>
        </div>
      </div>

      <span className="sr-only">Loading checkout details</span>
    </div>
  );
}

interface CheckoutErrorProps {
  message: string;
  loading: boolean;
  orderId: string;
  onRetry: () => void;
}

function CheckoutError({
  message,
  loading,
  orderId,
  onRetry,
}: CheckoutErrorProps) {
  return (
    <Card className="mx-auto max-w-xl rounded-3xl border-red-100 bg-white p-6 text-center shadow-soft sm:p-8">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-500">
        <AlertCircle className="h-7 w-7" aria-hidden="true" />
      </div>
      <h1 className="mt-4 text-xl font-black text-ink">
        Unable to load checkout
      </h1>
      <p role="alert" className="mx-auto mt-2 max-w-md text-sm text-gray-500">
        {message || "This order could not be loaded for checkout."}
      </p>

      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
        <Button
          type="button"
          onClick={onRetry}
          disabled={loading}
          className="rounded-xl bg-leaf text-white hover:bg-leaf/90"
        >
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
          )}
          Try again
        </Button>

        <Button
          asChild
          variant="outline"
          className="rounded-xl border-gray-200 bg-white text-gray-700 hover:bg-gray-50 hover:text-gray-900"
        >
          <Link href="/dashboard/user/orders">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to My Orders
          </Link>
        </Button>
      </div>

      <div className="mt-4">
        <Button
          asChild
          variant="ghost"
          size="sm"
          className="text-gray-500 hover:bg-gray-100 hover:text-leaf"
        >
          <Link href="/browse">
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            Browse listings
          </Link>
        </Button>
      </div>

      {orderId ? (
        <p className="mt-4 break-all text-xs text-gray-400">
          Order reference: <span className="font-mono">{orderId}</span>
        </p>
      ) : null}
    </Card>
  );
}

interface CheckoutPageProps {
  orderId: string;
}

export function CheckoutPage({ orderId }: CheckoutPageProps) {
  const router = useRouter();
  const { data: session, isPending: isAuthPending } = authClient.useSession();
  const [order, setOrder] = useState<CheckoutOrderSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const hasSession = Boolean(session?.user);

  useEffect(() => {
    if (isAuthPending) return;

    if (!hasSession) {
      const next = encodeURIComponent(`/checkout/${orderId}`);
      router.replace(`/login?next=${next}`);
      return;
    }

    let active = true;
    const controller = new AbortController();

    setLoading(true);
    setError("");
    setOrder(null);

    getCheckoutOrder(orderId, controller.signal)
      .then((result) => {
        if (!active) return;
        setOrder(result);
      })
      .catch((loadError) => {
        if (!active || isAbortError(loadError)) return;
        setError(
          loadError instanceof Error
            ? loadError.message
            : "This order could not be loaded for checkout.",
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [hasSession, isAuthPending, orderId, reloadKey, router]);

  if (loading && !order) {
    return <CheckoutLoading />;
  }

  if (error && !order) {
    return (
      <CheckoutError
        message={error}
        loading={loading}
        orderId={orderId}
        onRetry={() => setReloadKey((key) => key + 1)}
      />
    );
  }

  if (!order) {
    return null;
  }

  return <CheckoutContent order={order} />;
}
