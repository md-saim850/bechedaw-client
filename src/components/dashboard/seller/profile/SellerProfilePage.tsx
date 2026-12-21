"use client";

import { useCallback, useEffect, useState } from "react";
import {
  AlertTriangle,
  RotateCcw,
  ShieldCheck,
  Store,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { getSellerProfile } from "@/lib/seller-profile";
import { AccountInformation } from "@/components/dashboard/user/profile/AccountInformation";
import { SellerProfileForm } from "./SellerProfileForm";
import type { SellerProfile } from "./types";

function SellerProfileSkeleton() {
  return (
    <div
      className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px] xl:items-start"
      aria-busy="true"
      aria-label="Loading seller profile"
    >
      <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 animate-pulse rounded-xl bg-gray-100" />
          <div className="space-y-2">
            <div className="h-4 w-40 animate-pulse rounded bg-gray-100" />
            <div className="h-3 w-56 animate-pulse rounded bg-gray-100" />
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="h-28 w-28 shrink-0 animate-pulse rounded-3xl bg-gray-100" />
          <div className="space-y-3">
            <div className="flex gap-2">
              <div className="h-9 w-32 animate-pulse rounded-xl bg-gray-100" />
              <div className="h-9 w-28 animate-pulse rounded-xl bg-gray-100" />
            </div>
            <div className="h-3 w-60 animate-pulse rounded bg-gray-100" />
          </div>
        </div>

        <div className="mt-6 border-t border-gray-100 pt-6">
          <div className="grid gap-5 sm:grid-cols-2">
            {[0, 1, 2].map((item) => (
              <div
                key={item}
                className={`space-y-2 ${item === 2 ? "sm:col-span-2" : ""}`}
              >
                <div className="h-3 w-24 animate-pulse rounded bg-gray-100" />
                <div className="h-11 animate-pulse rounded-xl bg-gray-100" />
              </div>
            ))}
            {[0, 1, 2, 3].map((item) => (
              <div
                key={`address-${item}`}
                className={`space-y-2 ${item > 1 ? "sm:col-span-2" : ""}`}
              >
                <div className="h-3 w-24 animate-pulse rounded bg-gray-100" />
                <div
                  className={`animate-pulse rounded-xl bg-gray-100 ${
                    item > 1 ? "h-20" : "h-11"
                  }`}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 border-t border-gray-100 pt-6">
          <div className="grid gap-5 sm:grid-cols-2">
            {[0, 1, 2, 3].map((item) => (
              <div
                key={`business-${item}`}
                className={`space-y-2 ${item > 0 ? "sm:col-span-2" : ""}`}
              >
                <div className="h-3 w-28 animate-pulse rounded bg-gray-100" />
                <div
                  className={`animate-pulse rounded-xl bg-gray-100 ${
                    item === 1 || item > 2 ? "h-20" : "h-11"
                  }`}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">
          <div className="h-9 w-full animate-pulse rounded-xl bg-gray-100 sm:w-24" />
          <div className="h-9 w-full animate-pulse rounded-xl bg-gray-100 sm:w-36" />
        </div>
      </div>

      <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 animate-pulse rounded-xl bg-gray-100" />
          <div className="space-y-2">
            <div className="h-4 w-44 animate-pulse rounded bg-gray-100" />
            <div className="h-3 w-48 animate-pulse rounded bg-gray-100" />
          </div>
        </div>

        <div className="mt-5 space-y-4">
          {[0, 1, 2, 3].map((item) => (
            <div
              key={item}
              className="space-y-2 rounded-xl border border-gray-100 p-3.5"
            >
              <div className="h-3 w-24 animate-pulse rounded bg-gray-100" />
              <div className="h-4 w-48 animate-pulse rounded bg-gray-100" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

interface SellerProfileErrorProps {
  message: string;
  onRetry: () => void;
}

function SellerProfileError({ message, onRetry }: SellerProfileErrorProps) {
  return (
    <div
      role="alert"
      className="rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm sm:p-12"
    >
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500">
        <AlertTriangle size={30} />
      </div>

      <h2 className="mt-4 text-lg font-bold text-gray-900">
        Couldn&apos;t load your seller profile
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

export function SellerProfilePage() {
  const { refetch } = authClient.useSession();
  const [profile, setProfile] = useState<SellerProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadProfile = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await getSellerProfile();
      setProfile(data);
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Unable to load your seller profile",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadProfile();
  }, [loadProfile]);

  const handleProfileUpdated = useCallback(
    (updated: SellerProfile) => {
      setProfile(updated);
      void refetch();
    },
    [refetch],
  );

  return (
    <div className="space-y-6 sm:space-y-8">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-mint text-leaf">
            <Store size={22} />
          </span>

          <div>
            <h1 className="text-2xl font-bold text-gray-900">Seller Profile</h1>
            <p className="mt-1 max-w-2xl text-sm text-gray-500">
              Manage your personal information, storefront details and public
              business contact information.
            </p>
          </div>
        </div>

        <span className="hidden w-fit items-center gap-2 rounded-xl border border-green-100 bg-white px-4 py-2.5 text-xs font-semibold text-leaf shadow-sm sm:inline-flex">
          <ShieldCheck size={15} />
          Secure seller settings
        </span>
      </section>

      {loading ? (
        <SellerProfileSkeleton />
      ) : error || !profile ? (
        <SellerProfileError
          message={error ?? "Profile information is unavailable right now."}
          onRetry={loadProfile}
        />
      ) : (
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px] xl:items-start">
          <SellerProfileForm
            key={profile.id}
            profile={profile}
            onProfileUpdated={handleProfileUpdated}
          />
          <AccountInformation profile={profile} />
        </div>
      )}
    </div>
  );
}
