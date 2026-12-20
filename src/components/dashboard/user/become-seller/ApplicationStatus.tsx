import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  RefreshCw,
  Store,
  XCircle,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type {
  SellerApplication,
  SellerApplicationStatus,
} from "./types";

interface ApplicationStatusProps {
  application: SellerApplication;
  onResubmit?: () => void;
}

const STATUS_STYLES: Record<SellerApplicationStatus, string> = {
  pending: "bg-amber-50 text-amber-700",
  approved: "bg-green-50 text-leaf",
  rejected: "bg-red-50 text-red-600",
};

const STATUS_LABELS: Record<SellerApplicationStatus, string> = {
  pending: "Pending Review",
  approved: "Approved",
  rejected: "Rejected",
};

function formatDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function ApplicationStatus({
  application,
  onResubmit,
}: ApplicationStatusProps) {
  const status = application.status;

  return (
    <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-gray-900">
            Application Status
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Track the review status of your seller application.
          </p>
        </div>

        <span
          className={cn(
            "rounded-full px-3 py-1 text-xs font-semibold",
            STATUS_STYLES[status],
          )}
        >
          {STATUS_LABELS[status]}
        </span>
      </div>

      <div className="mt-5 rounded-2xl border border-gray-100 bg-gray-50/70 p-4 sm:p-5">
        {status === "pending" && (
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
              <Clock size={24} />
            </div>

            <div>
              <h3 className="font-bold text-gray-900">
                Your application is under review
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-gray-600">
                We&apos;ve received your application for{" "}
                <span className="font-semibold text-gray-800">
                  {application.businessName}
                </span>
                . Our team will review it soon. You can&apos;t submit another
                application while this one is pending.
              </p>
            </div>
          </div>
        )}

        {status === "rejected" && (
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-red-50 text-red-500">
              <XCircle size={24} />
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="font-bold text-gray-900">
                Your application was not approved
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-gray-600">
                Please review the feedback below, update your details, and
                resubmit your application.
              </p>

              <div className="mt-3 flex items-start gap-2 rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-700">
                <AlertCircle size={17} className="mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold">Rejection reason</p>
                  <p className="mt-0.5 break-words">
                    {application.rejectionReason ||
                      "No rejection reason was provided."}
                  </p>
                </div>
              </div>

              {onResubmit && (
                <Button
                  type="button"
                  onClick={onResubmit}
                  className="mt-4 w-fit rounded-xl bg-leaf text-white hover:bg-leaf/90"
                >
                  <RefreshCw />
                  Update &amp; Resubmit Application
                </Button>
              )}
            </div>
          </div>
        )}

        {status === "approved" && (
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-green-50 text-leaf">
              <CheckCircle2 size={24} />
            </div>

            <div>
              <h3 className="font-bold text-gray-900">
                You&apos;re an approved seller!
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-gray-600">
                Your seller account is active. Redirecting you to your seller
                dashboard where you can start listing products.
              </p>

              <Link
                href="/dashboard/seller"
                className="mt-4 inline-flex w-fit items-center gap-2 rounded-xl bg-leaf px-5 py-3 text-sm font-semibold text-white transition hover:bg-leaf/90"
              >
                <Store size={17} />
                Go to Seller Dashboard
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        )}
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-gray-100 p-3">
          <p className="text-xs font-medium text-gray-400">Business Name</p>
          <p className="mt-1 truncate text-sm font-semibold text-gray-800">
            {application.businessName}
          </p>
        </div>

        <div className="rounded-xl border border-gray-100 p-3">
          <p className="flex items-center gap-1 text-xs font-medium text-gray-400">
            <CalendarDays size={13} />
            Submitted On
          </p>
          <p className="mt-1 text-sm font-semibold text-gray-800">
            {formatDate(application.createdAt)}
          </p>
        </div>

        <div className="rounded-xl border border-gray-100 p-3">
          <p className="flex items-center gap-1 text-xs font-medium text-gray-400">
            <CalendarDays size={13} />
            Last Updated
          </p>
          <p className="mt-1 text-sm font-semibold text-gray-800">
            {formatDate(application.updatedAt)}
          </p>
        </div>
      </div>
    </section>
  );
}
