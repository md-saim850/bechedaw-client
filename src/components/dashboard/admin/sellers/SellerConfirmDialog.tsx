"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  AlertTriangle,
  Ban,
  CheckCircle2,
  Loader2,
  PauseCircle,
  PlayCircle,
  ShieldCheck,
  Store,
  X,
  XCircle,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { SellerStatusBadge } from "./SellerBadges";
import type { AdminSeller, AdminSellerAction } from "./types";

interface SellerConfirmDialogProps {
  seller: AdminSeller | null;
  action: AdminSellerAction | null;
  isSubmitting: boolean;
  onClose: () => void;
  onConfirm: (payload?: { rejectionReason?: string }) => void;
}

interface ActionCopy {
  title: string;
  confirmLabel: string;
  loadingLabel: string;
  description: (seller: AdminSeller) => string;
  tone: "danger" | "success";
}

const ACTION_COPY: Record<AdminSellerAction, ActionCopy> = {
  approve: {
    title: "Approve seller application?",
    confirmLabel: "Approve Seller",
    loadingLabel: "Approving...",
    description: (seller) =>
      `“${seller.businessName}” will become an approved seller and can start creating listings immediately.`,
    tone: "success",
  },
  reject: {
    title: "Reject seller application?",
    confirmLabel: "Reject Application",
    loadingLabel: "Rejecting...",
    description: (seller) =>
      `The seller application for “${seller.businessName}” will be rejected. The rejection reason is stored with the application and shown to the applicant, who can update and resubmit it.`,
    tone: "danger",
  },
  suspend: {
    title: "Suspend this seller?",
    confirmLabel: "Suspend Seller",
    loadingLabel: "Suspending...",
    description: (seller) =>
      `“${seller.businessName}” will lose access to seller tools and cannot create or manage listings until reinstated. Their account can still sign in to the marketplace.`,
    tone: "danger",
  },
  reinstate: {
    title: "Reinstate this seller?",
    confirmLabel: "Reinstate Seller",
    loadingLabel: "Reinstating...",
    description: (seller) =>
      `“${seller.businessName}” will regain access to seller tools and can create and manage listings again.`,
    tone: "success",
  },
  ban: {
    title: "Ban this seller?",
    confirmLabel: "Ban Seller",
    loadingLabel: "Banning...",
    description: (seller) =>
      `“${seller.businessName}” will be immediately blocked from signing in and using marketplace features.`,
    tone: "danger",
  },
  unban: {
    title: "Unban this seller?",
    confirmLabel: "Unban Seller",
    loadingLabel: "Unbanning...",
    description: (seller) =>
      seller.sellerStatus === "suspended"
        ? `“${seller.businessName}” will regain account access, but the seller account remains suspended until reinstated.`
        : `“${seller.businessName}” will regain access to their account and marketplace features.`,
    tone: "success",
  },
};

function ActionIcon({ action }: { action: AdminSellerAction }) {
  switch (action) {
    case "approve":
      return <CheckCircle2 size={22} />;
    case "reject":
      return <XCircle size={22} />;
    case "suspend":
      return <PauseCircle size={22} />;
    case "reinstate":
      return <PlayCircle size={22} />;
    case "ban":
      return <Ban size={22} />;
    case "unban":
      return <ShieldCheck size={22} />;
  }
}

export function SellerConfirmDialog({
  seller,
  action,
  isSubmitting,
  onClose,
  onConfirm,
}: SellerConfirmDialogProps) {
  const [mounted, setMounted] = useState(false);
  const [rejectionReason, setRejectionReason] = useState("");
  const cancelButtonRef = useRef<HTMLButtonElement>(null);
  const reasonRef = useRef<HTMLTextAreaElement>(null);
  const titleId = useId();
  const descriptionId = useId();
  const reasonId = useId();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setRejectionReason("");
  }, [seller?._id, action]);

  useEffect(() => {
    if (!seller || !action) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isSubmitting) onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    if (action === "reject") {
      reasonRef.current?.focus();
    } else {
      cancelButtonRef.current?.focus();
    }

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [seller, action, isSubmitting, onClose]);

  if (!mounted || !seller || !action) return null;

  const copy = ACTION_COPY[action];
  const displayName = seller.businessName || seller.name || "Unnamed seller";
  const isDanger = copy.tone === "danger";
  const isReject = action === "reject";
  const trimmedReason = rejectionReason.trim();
  const canConfirm = !isSubmitting && (!isReject || trimmedReason.length > 0);

  const handleConfirm = () => {
    if (!canConfirm) return;
    onConfirm(isReject ? { rejectionReason: trimmedReason } : undefined);
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isSubmitting) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl border border-gray-100 bg-white p-5 shadow-2xl sm:p-6"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span
              className={cn(
                "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl",
                isDanger
                  ? "bg-red-50 text-red-600"
                  : "bg-mint text-leaf",
              )}
            >
              <ActionIcon action={action} />
            </span>
            <div>
              <h2 id={titleId} className="text-lg font-bold text-gray-900">
                {copy.title}
              </h2>
              <p className="mt-0.5 text-xs text-gray-500">
                {seller.businessName}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            aria-label="Close confirmation dialog"
            className="rounded-lg p-1.5 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600 disabled:opacity-50"
          >
            <X size={18} />
          </button>
        </div>

        <div className="mt-5 flex items-center gap-3 rounded-xl border border-gray-100 bg-gray-50/70 p-3">
          <div className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-mint text-leaf">
            {seller.logo ? (
              <Image
                src={seller.logo}
                alt={displayName}
                fill
                sizes="44px"
                className="object-cover"
              />
            ) : (
              <Store size={20} />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-gray-900">
              {displayName}
            </p>
            <p className="truncate text-xs text-gray-500">
              {seller.name || "Unnamed owner"}
              {seller.email ? ` · ${seller.email}` : ""}
            </p>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-1">
            <SellerStatusBadge status={seller.sellerStatus} />
            {seller.isBanned ? (
              <span className="rounded-full bg-red-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-red-700">
                Banned
              </span>
            ) : null}
          </div>
        </div>

        <div
          id={descriptionId}
          className={cn(
            "mt-4 flex items-start gap-2 rounded-xl border p-3 text-sm",
            isDanger
              ? "border-red-100 bg-red-50 text-red-700"
              : "border-green-100 bg-green-50 text-leaf",
          )}
        >
          {isDanger ? (
            <AlertTriangle size={17} className="mt-0.5 shrink-0" />
          ) : (
            <ShieldCheck size={17} className="mt-0.5 shrink-0" />
          )}
          <p className="leading-relaxed">{copy.description(seller)}</p>
        </div>

        {isReject ? (
          <div className="mt-4 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <Label
                htmlFor={reasonId}
                className="text-sm font-semibold text-gray-800"
              >
                Rejection reason <span className="text-red-500">*</span>
              </Label>
              <span className="text-[11px] text-gray-400">
                {rejectionReason.length}/1000
              </span>
            </div>
            <Textarea
              ref={reasonRef}
              id={reasonId}
              value={rejectionReason}
              onChange={(event) => setRejectionReason(event.target.value)}
              maxLength={1000}
              rows={4}
              disabled={isSubmitting}
              placeholder="Explain why this application is being rejected..."
              aria-required="true"
              className="resize-none rounded-xl border-gray-200 text-sm focus-visible:ring-leaf"
            />
            <p className="text-xs text-gray-500">
              This reason is stored with the application and shown to the
              applicant.
            </p>
          </div>
        ) : null}

        <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button
            ref={cancelButtonRef}
            type="button"
            variant="outline"
            onClick={onClose}
            disabled={isSubmitting}
            className="rounded-xl border-gray-200 text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </Button>

          <Button
            type="button"
            onClick={handleConfirm}
            disabled={!canConfirm}
            className={cn(
              "rounded-xl text-white",
              isDanger
                ? "bg-red-600 hover:bg-red-700"
                : "bg-leaf hover:bg-leaf/90",
            )}
          >
            {isSubmitting ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                {copy.loadingLabel}
              </>
            ) : (
              copy.confirmLabel
            )}
          </Button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
