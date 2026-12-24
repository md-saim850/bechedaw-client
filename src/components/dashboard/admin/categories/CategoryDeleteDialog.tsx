"use client";

import { AlertTriangle, Loader2, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { AdminCategory } from "./types";

interface CategoryDeleteDialogProps {
  category: AdminCategory | null;
  isSubmitting: boolean;
  error?: string | null;
  onClose: () => void;
  onConfirm: () => void;
}

export function CategoryDeleteDialog({
  category,
  isSubmitting,
  error = null,
  onClose,
  onConfirm,
}: CategoryDeleteDialogProps) {
  return (
    <Dialog
      open={Boolean(category)}
      onOpenChange={(open) => {
        if (!open && !isSubmitting) onClose();
      }}
    >
      <DialogContent
        className="max-w-md"
        onEscapeKeyDown={(event) => {
          if (isSubmitting) event.preventDefault();
        }}
        onPointerDownOutside={(event) => {
          if (isSubmitting) event.preventDefault();
        }}
      >
        {category ? (
          <>
            <DialogHeader>
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
                  <AlertTriangle size={22} />
                </span>
                <div>
                  <DialogTitle>Delete this category?</DialogTitle>
                  <DialogDescription className="mt-1">
                    Admin moderation
                  </DialogDescription>
                </div>
              </div>
            </DialogHeader>

            <div className="rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-700">
              <p className="leading-relaxed">
                “{category.name}” will be permanently deleted and removed from
                category selection. Categories with attached listings cannot be
                deleted.
              </p>
            </div>

            {category.listingCount > 0 ? (
              <p
                role="alert"
                className="rounded-xl border border-amber-100 bg-amber-50 p-3 text-sm text-amber-800"
              >
                This category still has{" "}
                {category.listingCount.toLocaleString("en-BD")}{" "}
                {category.listingCount === 1 ? "listing" : "listings"} attached.
                Reassign or remove those listings before deleting it.
              </p>
            ) : null}

            {error ? (
              <p
                role="alert"
                className="rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-700"
              >
                {error}
              </p>
            ) : null}

            <DialogFooter>
              <Button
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
                disabled={
                  isSubmitting ||
                  category.listingCount > 0 ||
                  Boolean(error)
                }
                className="rounded-xl bg-red-600 text-white hover:bg-red-700"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 size={16} />
                    Delete Category
                  </>
                )}
              </Button>
            </DialogFooter>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
