"use client";

import { useCallback, useEffect, useState } from "react";
import { Check, ExternalLink, Loader2, Search, X } from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  getAdminSellerApplication,
  getAdminSellerApplications,
  getSellerApplicationDocument,
  reviewSellerApplication,
} from "@/lib/admin-seller-applications";
import { cn } from "@/lib/utils";
import type {
  AdminSellerApplication,
  SellerApplicationStatus,
  SellerApplicationsMeta,
} from "./types";

const PAGE_SIZE = 10;
const EMPTY_META: SellerApplicationsMeta = {
  page: 1,
  limit: PAGE_SIZE,
  total: 0,
  totalPages: 0,
  hasNextPage: false,
  hasPreviousPage: false,
};

const STATUS_LABEL: Record<SellerApplicationStatus, string> = {
  pending: "Pending",
  approved: "Approved",
  rejected: "Rejected",
};

const STATUS_STYLE: Record<SellerApplicationStatus, string> = {
  pending: "border-amber-200 bg-amber-50 text-amber-700",
  approved: "border-green-200 bg-green-50 text-green-700",
  rejected: "border-red-200 bg-red-50 text-red-700",
};

function dateLabel(value?: string) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleString("en-BD", { dateStyle: "medium", timeStyle: "short" });
}

function applicationDocumentUrl(application: AdminSellerApplication) {
  return application.nidOrDocument || application.documentUrl || "";
}

export function AdminSellerApplicationsPage() {
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<SellerApplicationStatus | "all">("all");
  const [page, setPage] = useState(1);
  const [items, setItems] = useState<AdminSellerApplication[]>([]);
  const [meta, setMeta] = useState(EMPTY_META);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [detailsId, setDetailsId] = useState<string | null>(null);
  const [selected, setSelected] = useState<AdminSellerApplication | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState("");
  const [busy, setBusy] = useState(false);
  const [reload, setReload] = useState(0);
  const [documentUrl, setDocumentUrl] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setQuery(search.trim());
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    getAdminSellerApplications({ q: query, status, page, limit: PAGE_SIZE })
      .then((result) => {
        if (!active) return;
        setItems(result.data ?? []);
        setMeta(result.meta ?? EMPTY_META);
      })
      .catch((cause: unknown) => {
        if (active) {
          setError(
            cause instanceof Error
              ? cause.message
              : "Unable to load applications",
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [query, status, page, reload]);

  useEffect(
    () => () => {
      if (documentUrl) URL.revokeObjectURL(documentUrl);
    },
    [documentUrl],
  );

  const loadDetails = useCallback(async (applicationId: string) => {
    setSelected(null);
    setDetailError("");
    setDetailLoading(true);
    try {
      const application = await getAdminSellerApplication(applicationId);
      setSelected(application);
    } catch (cause) {
      setDetailError(
        cause instanceof Error
          ? cause.message
          : "Unable to load application details",
      );
    } finally {
      setDetailLoading(false);
    }
  }, []);

  const openDetails = useCallback(
    (application: AdminSellerApplication) => {
      setDetailsId(application._id);
      void loadDetails(application._id);
    },
    [loadDetails],
  );

  const closeDetails = useCallback(() => {
    if (busy) return;
    setDetailsId(null);
    setSelected(null);
    setDetailError("");
  }, [busy]);

  const openDocument = async () => {
    if (!selected) return;
    const submittedDocument = applicationDocumentUrl(selected);
    if (!submittedDocument) {
      toast.error("No verification document was attached to this application");
      return;
    }

    try {
      const blob = await getSellerApplicationDocument(submittedDocument);
      if (documentUrl) URL.revokeObjectURL(documentUrl);
      const url = URL.createObjectURL(blob);
      setDocumentUrl(url);
      window.open(url, "_blank", "noopener,noreferrer");
    } catch (cause) {
      toast.error(
        cause instanceof Error ? cause.message : "Unable to open document",
      );
    }
  };

  const review = async (nextStatus: "approved" | "rejected") => {
    if (!selected || busy) return;
    const action = nextStatus === "approved" ? "approve" : "reject";
    const applicantName = selected.applicant?.name || "this applicant";
    if (
      !window.confirm(
        `Are you sure you want to ${action} ${applicantName}'s application?`,
      )
    ) {
      return;
    }

    const rejectionReason =
      nextStatus === "rejected"
        ? window.prompt("Enter a rejection reason:")?.trim()
        : undefined;
    if (nextStatus === "rejected" && !rejectionReason) {
      toast.error("A rejection reason is required");
      return;
    }

    setBusy(true);
    try {
      const reviewed = await reviewSellerApplication(
        selected._id,
        nextStatus,
        rejectionReason,
      );
      // Keep the prior applicant data if a stale server response omits it.
      setSelected({
        ...reviewed,
        applicant: reviewed.applicant ?? selected.applicant ?? null,
      });
      toast.success(
        nextStatus === "approved"
          ? "Application approved; the user is now a seller"
          : "Application rejected",
      );
      setReload((value) => value + 1);
    } catch (cause) {
      toast.error(
        cause instanceof Error ? cause.message : "Unable to review application",
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs font-bold uppercase tracking-widest text-leaf">
          Admin Dashboard
        </p>
        <h1 className="mt-1 text-2xl font-black text-ink sm:text-3xl">
          Seller Applications
        </h1>
        <p className="mt-1.5 text-sm text-gray-500">
          Review applicant information and verification documents, then approve
          or reject applications.
        </p>
      </header>

      <section className="flex flex-col gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-md">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            size={17}
          />
          <Input
            aria-label="Search applications"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search business, applicant or email"
            className="pl-9"
          />
        </div>
        <div
          className="flex flex-wrap gap-2"
          aria-label="Filter applications by status"
        >
          {(["all", "pending", "approved", "rejected"] as const).map(
            (value) => (
              <button
                key={value}
                type="button"
                onClick={() => {
                  setStatus(value);
                  setPage(1);
                }}
                aria-pressed={status === value}
                className={cn(
                  "rounded-lg border px-3 py-2 text-xs font-semibold capitalize",
                  status === value
                    ? "border-leaf bg-leaf text-white"
                    : "border-gray-200 text-gray-600 hover:border-leaf",
                )}
              >
                {value}
              </button>
            ),
          )}
        </div>
      </section>

      <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
          <div>
            <h2 className="font-bold text-gray-900">Applications</h2>
            <p className="mt-1 text-xs text-gray-500">
              {meta.total} {meta.total === 1 ? "application" : "applications"}
            </p>
          </div>
          {loading && <Loader2 className="animate-spin text-leaf" size={18} />}
        </div>

        {error ? (
          <div role="alert" className="p-8 text-center">
            <p className="text-sm text-red-600">{error}</p>
            <Button
              className="mt-3"
              onClick={() => setReload((value) => value + 1)}
            >
              Try again
            </Button>
          </div>
        ) : loading && items.length === 0 ? (
          <div className="p-10 text-center text-sm text-gray-500">
            Loading applications…
          </div>
        ) : items.length === 0 ? (
          <div className="p-10 text-center text-sm text-gray-500">
            No seller applications found.
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                  <tr>
                    <th className="px-5 py-3">Applicant</th>
                    <th className="px-5 py-3">Email</th>
                    <th className="px-5 py-3">Business</th>
                    <th className="px-5 py-3">Submitted</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {items.map((item) => (
                    <tr key={item._id} className="hover:bg-gray-50/70">
                      <td className="px-5 py-3.5 font-semibold text-gray-900">
                        {item.applicant?.name || "Unnamed applicant"}
                      </td>
                      <td className="px-5 py-3.5 text-gray-600">
                        {item.applicant?.email || "—"}
                      </td>
                      <td className="px-5 py-3.5 text-gray-700">
                        {item.businessName || "—"}
                      </td>
                      <td className="whitespace-nowrap px-5 py-3.5 text-gray-600">
                        {dateLabel(item.createdAt)}
                      </td>
                      <td className="px-5 py-3.5">
                        <Badge className={cn("border", STATUS_STYLE[item.status])}>
                          {STATUS_LABEL[item.status]}
                        </Badge>
                      </td>
                      <td className="px-5 py-3.5">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => openDetails(item)}
                        >
                          View Details
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex items-center justify-between border-t border-gray-100 px-5 py-3 text-xs text-gray-500">
              <span>
                Page {meta.page} of {Math.max(meta.totalPages, 1)}
              </span>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={!meta.hasPreviousPage || loading}
                  onClick={() => setPage((value) => value - 1)}
                >
                  Previous
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={!meta.hasNextPage || loading}
                  onClick={() => setPage((value) => value + 1)}
                >
                  Next
                </Button>
              </div>
            </div>
          </>
        )}
      </section>

      {detailsId && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/45 p-3"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeDetails();
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="application-detail-title"
            className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl sm:p-7"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-leaf">
                  Application details
                </p>
                <h2
                  id="application-detail-title"
                  className="mt-1 text-xl font-bold text-ink"
                >
                  {selected?.businessName || "Seller application"}
                </h2>
              </div>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Close details"
                onClick={closeDetails}
                disabled={busy}
              >
                <X size={18} />
              </Button>
            </div>

            {detailLoading ? (
              <div
                className="flex justify-center py-12"
                aria-label="Loading application details"
                aria-busy="true"
              >
                <Loader2 className="animate-spin text-leaf" />
              </div>
            ) : detailError ? (
              <div role="alert" className="py-8 text-center">
                <p className="text-sm text-red-600">{detailError}</p>
                <Button
                  className="mt-3"
                  onClick={() => void loadDetails(detailsId)}
                >
                  Try again
                </Button>
              </div>
            ) : selected ? (
              <>
                {!selected.applicant && (
                  <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
                    Applicant account details are unavailable. The application
                    itself is still available for review.
                  </p>
                )}
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl bg-gray-50 p-3">
                    <p className="text-xs text-gray-500">Applicant</p>
                    <p className="mt-1 font-semibold">
                      {selected.applicant?.name || "—"}
                    </p>
                  </div>
                  <div className="rounded-xl bg-gray-50 p-3">
                    <p className="text-xs text-gray-500">Email</p>
                    <p className="mt-1 break-all font-semibold">
                      {selected.applicant?.email || "—"}
                    </p>
                  </div>
                  <div className="rounded-xl bg-gray-50 p-3">
                    <p className="text-xs text-gray-500">Phone</p>
                    <p className="mt-1 font-semibold">
                      {selected.applicant?.phone || selected.phone || "—"}
                    </p>
                  </div>
                  <div className="rounded-xl bg-gray-50 p-3">
                    <p className="text-xs text-gray-500">Submitted at</p>
                    <p className="mt-1 font-semibold">
                      {dateLabel(selected.createdAt)}
                    </p>
                  </div>
                  <div className="rounded-xl bg-gray-50 p-3 sm:col-span-2">
                    <p className="text-xs text-gray-500">Address</p>
                    <p className="mt-1 font-semibold">
                      {selected.address || "—"}
                    </p>
                  </div>
                  <div className="rounded-xl bg-gray-50 p-3 sm:col-span-2">
                    <p className="text-xs text-gray-500">
                      Business description
                    </p>
                    <p className="mt-1 whitespace-pre-wrap text-sm leading-6 text-gray-700">
                      {selected.businessDescription || selected.description || "—"}
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <Badge className={cn("border", STATUS_STYLE[selected.status])}>
                    {STATUS_LABEL[selected.status]}
                  </Badge>
                  <Button
                    variant="outline"
                    onClick={() => void openDocument()}
                    disabled={!applicationDocumentUrl(selected)}
                  >
                    <ExternalLink size={15} /> View verification document
                  </Button>
                </div>
                {selected.status === "pending" && (
                  <div className="mt-6 flex flex-col-reverse gap-2 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">
                    <Button
                      variant="outline"
                      disabled={busy}
                      onClick={() => void review("rejected")}
                    >
                      <X size={16} /> Reject
                    </Button>
                    <Button
                      className="bg-leaf text-white hover:bg-leaf/90"
                      disabled={busy}
                      onClick={() => void review("approved")}
                    >
                      {busy ? (
                        <Loader2 className="animate-spin" size={16} />
                      ) : (
                        <Check size={16} />
                      )}
                      Approve Application
                    </Button>
                  </div>
                )}
              </>
            ) : (
              <div role="alert" className="py-8 text-center text-sm text-red-600">
                Application details are unavailable. Try loading them again.
                <div>
                  <Button
                    className="mt-3"
                    onClick={() => void loadDetails(detailsId)}
                  >
                    Try again
                  </Button>
                </div>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
