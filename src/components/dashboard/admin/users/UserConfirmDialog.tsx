"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  AlertTriangle,
  Ban,
  Loader2,
  ShieldCheck,
  UserCheck,
  UserRound,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { AdminUser, UserConfirmAction } from "./types";

interface UserConfirmDialogProps {
  user: AdminUser | null;
  action: UserConfirmAction | null;
  isSubmitting: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

const ACTION_COPY: Record<
  UserConfirmAction,
  {
    title: string;
    confirmLabel: string;
    loadingLabel: string;
    description: string;
    tone: "danger" | "success";
  }
> = {
  ban: {
    title: "Ban this user?",
    confirmLabel: "Ban User",
    loadingLabel: "Banning...",
    description:
      "This user will be immediately blocked from signing in and using marketplace features.",
    tone: "danger",
  },
  unban: {
    title: "Unban this user?",
    confirmLabel: "Unban User",
    loadingLabel: "Unbanning...",
    description:
      "This user will regain access to their account and marketplace features.",
    tone: "success",
  },
  promote: {
    title: "Promote to seller?",
    confirmLabel: "Promote to Seller",
    loadingLabel: "Promoting...",
    description:
      "This user will be granted seller access, approved to create listings, and any pending seller application will be approved.",
    tone: "success",
  },
};

export function UserConfirmDialog({
  user,
  action,
  isSubmitting,
  onClose,
  onConfirm,
}: UserConfirmDialogProps) {
  const [mounted, setMounted] = useState(false);
  const cancelButtonRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!user || !action) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isSubmitting) onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    cancelButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [user, action, isSubmitting, onClose]);

  if (!mounted || !user || !action) return null;

  const copy = ACTION_COPY[action];
  const displayName = user.name || "Unnamed user";
  const initial = displayName.charAt(0).toUpperCase();
  const isDanger = copy.tone === "danger";

  return createPortal(
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isSubmitting) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        className="w-full max-w-md rounded-2xl border border-gray-100 bg-white p-5 shadow-2xl sm:p-6"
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
              {action === "ban" ? (
                <Ban size={22} />
              ) : action === "unban" ? (
                <ShieldCheck size={22} />
              ) : (
                <UserCheck size={22} />
              )}
            </span>
            <div>
              <h2 id={titleId} className="text-lg font-bold text-gray-900">
                {copy.title}
              </h2>
              <p className="mt-0.5 text-xs text-gray-500">
                {action === "promote"
                  ? "This changes the account role to seller."
                  : "This changes the account access status."}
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
          <div className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-mint text-sm font-bold text-leaf">
            {user.image ? (
              <Image
                src={user.image}
                alt={displayName}
                fill
                sizes="44px"
                className="object-cover"
              />
            ) : (
              initial || <UserRound size={18} />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-gray-900">
              {displayName}
            </p>
            <p className="truncate text-xs text-gray-500">
              {user.email || "No email"}
            </p>
          </div>
          <span
            className={cn(
              "shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold capitalize",
              isDanger
                ? "bg-red-50 text-red-700"
                : "bg-green-50 text-green-700",
            )}
          >
            {user.role}
          </span>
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
          <p className="leading-relaxed">{copy.description}</p>
        </div>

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
            onClick={onConfirm}
            disabled={isSubmitting}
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
