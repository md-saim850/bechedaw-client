import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  Clock,
  RefreshCw,
  ShoppingBag,
  XCircle,
} from "lucide-react";

import type { SellerApplicationStatus } from "./types";

interface SellerStatusPageProps {
  status: SellerApplicationStatus;
  businessName: string;
  rejectionReason?: string | null;
}

export function SellerStatusPage({
  status,
  businessName,
  rejectionReason,
}: SellerStatusPageProps) {
  const isPending = status === "pending";

  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-[#F7F9F7] px-4 py-12">
      <div className="w-full max-w-xl rounded-3xl border border-gray-100 bg-white p-6 text-center shadow-soft sm:p-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xl font-black tracking-tight text-ink"
        >
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-leaf text-white">
            <ShoppingBag size={20} />
          </span>
          bechedaw<span className="text-leaf">.</span>
        </Link>

        <div
          className={`mx-auto mt-7 flex h-16 w-16 items-center justify-center rounded-2xl ${
            isPending ? "bg-amber-50 text-amber-600" : "bg-red-50 text-red-500"
          }`}
        >
          {isPending ? <Clock size={30} /> : <XCircle size={30} />}
        </div>

        <span
          className={`mt-4 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
            isPending
              ? "bg-amber-50 text-amber-700"
              : "bg-red-50 text-red-600"
          }`}
        >
          {isPending ? "Pending Approval" : "Application Rejected"}
        </span>

        <h1 className="mt-4 text-2xl font-bold text-gray-900">
          {isPending
            ? "Your seller application is under review"
            : "Your seller application was not approved"}
        </h1>

        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-gray-600">
          {isPending ? (
            <>
              We&apos;ve received the application for{" "}
              <span className="font-semibold text-gray-800">
                {businessName}
              </span>
              . Our team is reviewing your details. You will be able to access
              the seller dashboard once your application is approved.
            </>
          ) : (
            <>
              The seller application for{" "}
              <span className="font-semibold text-gray-800">
                {businessName}
              </span>{" "}
              was rejected. Review the feedback and resubmit an updated
              application to try again.
            </>
          )}
        </p>

        {!isPending && (
          <div className="mt-5 flex items-start gap-2 rounded-2xl border border-red-100 bg-red-50 p-4 text-left text-sm text-red-700">
            <AlertCircle size={18} className="mt-0.5 shrink-0" />
            <div>
              <p className="font-semibold">Rejection reason</p>
              <p className="mt-1 break-words">
                {rejectionReason ||
                  "No rejection reason was provided. Please contact support for more details."}
              </p>
            </div>
          </div>
        )}

        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          {isPending ? (
            <Link
              href="/dashboard/user/become-seller"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-leaf px-5 py-3 text-sm font-semibold text-white transition hover:bg-leaf/90"
            >
              View Application
              <ArrowRight size={16} />
            </Link>
          ) : (
            <Link
              href="/dashboard/user/become-seller"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-leaf px-5 py-3 text-sm font-semibold text-white transition hover:bg-leaf/90"
            >
              <RefreshCw size={16} />
              Update &amp; Resubmit
            </Link>
          )}

          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-700 transition hover:border-leaf hover:text-leaf"
          >
            Back to Marketplace
          </Link>
        </div>
      </div>
    </div>
  );
}
