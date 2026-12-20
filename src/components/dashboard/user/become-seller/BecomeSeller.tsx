"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertTriangle, ArrowUpRight, RotateCcw, Store } from "lucide-react";

import { Button } from "@/components/ui/button";
import { getMySellerApplication } from "@/lib/seller-applications";
import { ApplicationStatus } from "./ApplicationStatus";
import { SellerApplicationForm } from "./SellerApplicationForm";
import { SellerBenefits } from "./SellerBenefits";
import type { SellerApplication } from "./types";

function ApplicationSkeleton() {
  return (
    <div
      className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6"
      aria-busy="true"
      aria-label="Loading your seller application"
    >
      <div className="space-y-2">
        <div className="h-5 w-1/3 animate-pulse rounded bg-gray-100" />
        <div className="h-3 w-2/3 animate-pulse rounded bg-gray-100" />
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {[0, 1].map((index) => (
          <div key={index} className="space-y-2">
            <div className="h-3 w-1/4 animate-pulse rounded bg-gray-100" />
            <div className="h-11 animate-pulse rounded-xl bg-gray-100" />
          </div>
        ))}
      </div>

      <div className="mt-5 space-y-2">
        <div className="h-3 w-1/4 animate-pulse rounded bg-gray-100" />
        <div className="h-28 animate-pulse rounded-xl bg-gray-100" />
      </div>

      <div className="mt-5 space-y-2">
        <div className="h-3 w-1/4 animate-pulse rounded bg-gray-100" />
        <div className="h-16 animate-pulse rounded-xl bg-gray-100" />
      </div>

      <div className="mt-5 h-24 animate-pulse rounded-2xl bg-gray-100" />

      <div className="mt-5 h-11 w-44 animate-pulse rounded-xl bg-gray-100" />
    </div>
  );
}

interface ApplicationErrorProps {
  message: string;
  onRetry: () => void;
}

function ApplicationError({ message, onRetry }: ApplicationErrorProps) {
  return (
    <div
      role="alert"
      className="rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm sm:p-12"
    >
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500">
        <AlertTriangle size={30} />
      </div>

      <h2 className="mt-4 text-lg font-bold text-gray-900">
        Couldn&apos;t load your application
      </h2>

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

export function BecomeSeller() {
  const router = useRouter();
  const [application, setApplication] = useState<SellerApplication | null>(
    null,
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  const loadApplication = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await getMySellerApplication();
      setApplication(data);
      setShowForm(!data);
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Unable to load your seller application",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadApplication();
  }, [loadApplication]);

  useEffect(() => {
    if (application?.status === "approved") {
      router.replace("/dashboard/seller");
    }
  }, [application, router]);

  const handleApplicationSuccess = useCallback(
    (saved: SellerApplication) => {
      setApplication(saved);
      if (saved.status === "approved") {
        router.replace("/dashboard/seller");
      } else {
        setShowForm(false);
      }
    },
    [router],
  );

  const isRejected = application?.status === "rejected";

  return (
    <div className="space-y-6 sm:space-y-8">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-mint text-leaf">
            <Store size={22} />
          </span>

          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Become a Seller
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-gray-500">
              Turn the things you no longer need into extra income. Join
              Bechedaw sellers and reach buyers across Bangladesh.
            </p>
          </div>
        </div>

        <Link
          href="/"
          className="flex w-fit items-center gap-2 rounded-xl bg-leaf px-5 py-3 text-sm font-semibold text-white transition hover:bg-leaf/90"
        >
          Explore Marketplace
          <ArrowUpRight size={17} />
        </Link>
      </section>

      <SellerBenefits />

      {loading ? (
        <ApplicationSkeleton />
      ) : error ? (
        <ApplicationError message={error} onRetry={loadApplication} />
      ) : application?.status === "pending" ||
        application?.status === "approved" ? (
        <ApplicationStatus application={application} />
      ) : isRejected && !showForm ? (
        <ApplicationStatus
          application={application}
          onResubmit={() => setShowForm(true)}
        />
      ) : (
        <SellerApplicationForm
          key={application?._id ?? "new"}
          application={isRejected ? application : null}
          onSuccess={handleApplicationSuccess}
          onCancel={isRejected ? () => setShowForm(false) : undefined}
        />
      )}
    </div>
  );
}
