"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  Flag,
  Heart,
  Loader2,
  Share2,
  ShoppingCart,
} from "lucide-react";
import { toast } from "sonner";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { createListingOrder } from "@/lib/checkout";
import {
  addToWishlist,
  getWishlist,
  removeFromWishlist,
} from "@/lib/wishlist";
import { cn } from "@/lib/utils";
import type { Listing } from "@/types/listing";

interface ProductActionsProps {
  listing: Listing;
  onBuyNow?: (listingId: string) => Promise<void>;
}

async function copyToClipboard(value: string) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(value);
    return;
  }

  const textarea = document.createElement("textarea");
  textarea.value = value;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  const copied = document.execCommand("copy");
  document.body.removeChild(textarea);

  if (!copied) {
    throw new Error("Unable to copy link");
  }
}

export default function ProductActions({
  listing,
  onBuyNow,
}: ProductActionsProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, isPending: isAuthPending } = authClient.useSession();

  const currentUserId = session?.user?.id;
  const [isSaved, setIsSaved] = useState(false);
  const [wishlistChecking, setWishlistChecking] = useState(false);
  const [wishlistBusy, setWishlistBusy] = useState(false);
  const [buying, setBuying] = useState(false);
  const [sharing, setSharing] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [reporting, setReporting] = useState(false);

  const sellerId =
    typeof listing.sellerId === "string"
      ? listing.sellerId
      : listing.sellerId?._id;
  const isOwner = Boolean(
    currentUserId && sellerId && currentUserId === sellerId,
  );
  const isDeleted = Boolean(listing.isDeleted);
  const isPurchasable =
    (listing.status === "approved" || listing.status === "active") &&
    !isDeleted;
  const canBuy = isPurchasable && !isOwner;

  useEffect(() => {
    if (!currentUserId) {
      setIsSaved(false);
      setWishlistChecking(false);
      return;
    }

    let active = true;
    setWishlistChecking(true);

    getWishlist()
      .then((items) => {
        if (!active) return;
        const saved = Array.isArray(items)
          ? items.some(
              (item) =>
                item.listingId === listing._id ||
                item.listing?._id === listing._id,
            )
          : false;
        setIsSaved(saved);
      })
      .catch(() => {
        if (active) setIsSaved(false);
      })
      .finally(() => {
        if (active) setWishlistChecking(false);
      });

    return () => {
      active = false;
    };
  }, [currentUserId, listing._id]);

  const redirectToLogin = useCallback(() => {
    const fallbackPath = `/listing/${listing._id}`;
    const currentPath = `${pathname || fallbackPath}${window.location.search}`;
    const returnTo = currentPath.startsWith("/") ? currentPath : fallbackPath;

    toast.info("Please sign in to continue.");
    router.push(`/login?next=${encodeURIComponent(returnTo)}`);
  }, [listing._id, pathname, router]);

  const handleBuyNow = async () => {
    if (!canBuy) {
      toast.error(
        isOwner
          ? "You cannot purchase your own listing."
          : isDeleted || listing.status === "sold"
            ? "This listing is no longer available."
            : "This listing is not available for purchase right now.",
      );
      return;
    }

    if (!currentUserId) {
      redirectToLogin();
      return;
    }

    if (!onBuyNow) {
      setBuying(true);
      try {
        const order = await createListingOrder(listing._id);
        router.push(`/checkout/${order.orderId}`);
        return;
      } catch (error) {
        toast.error(
          error instanceof Error
            ? error.message
            : "Unable to start checkout. Please try again.",
        );
      } finally {
        setBuying(false);
      }
      return;
    }

    setBuying(true);
    try {
      await onBuyNow(listing._id);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to start checkout. Please try again.",
      );
    } finally {
      setBuying(false);
    }
  };

  const handleWishlist = async () => {
    if (isAuthPending) return;
    if (!currentUserId) {
      redirectToLogin();
      return;
    }

    setWishlistBusy(true);
    try {
      if (isSaved) {
        await removeFromWishlist(listing._id);
        setIsSaved(false);
        toast.success("Removed from your wishlist");
      } else {
        await addToWishlist(listing._id);
        setIsSaved(true);
        toast.success("Added to your wishlist");
      }
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to update your wishlist",
      );
    } finally {
      setWishlistBusy(false);
    }
  };

  const handleShare = async () => {
    if (sharing) return;

    const shareData = {
      title: listing.title || document.title,
      text: listing.title
        ? `Check out ${listing.title} on Bechedaw`
        : undefined,
      url: window.location.href,
    };

    setSharing(true);
    try {
      if (typeof navigator.share === "function") {
        await navigator.share(shareData);
        toast.success("Listing shared");
        return;
      }

      await copyToClipboard(window.location.href);
      toast.success("Link copied to clipboard");
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        return;
      }
      toast.error("Unable to share this listing");
    } finally {
      setSharing(false);
    }
  };

  const handleReportClick = () => {
    if (isAuthPending) return;
    if (!currentUserId) {
      redirectToLogin();
      return;
    }
    setReportOpen(true);
  };

  const handleConfirmReport = () => {
    if (!currentUserId) {
      setReportOpen(false);
      redirectToLogin();
      return;
    }

    setReporting(true);
    toast.success("Listing reported. Our team will review it.");
    setReporting(false);
    setReportOpen(false);
  };

  const wishlistDisabled =
    wishlistBusy ||
    isAuthPending ||
    (Boolean(currentUserId) && wishlistChecking);

  return (
    <>
      {isOwner && (
        <p className="mb-3 rounded-lg bg-paper px-3 py-2 text-sm text-gray-500">
          This is your listing.
        </p>
      )}

      <div className="grid gap-2">
        <Button
          type="button"
          size="lg"
          onClick={handleBuyNow}
          disabled={buying || isAuthPending || !canBuy}
          aria-busy={buying}
          className="w-full bg-leaf text-white hover:bg-leaf/90"
        >
          {buying ? (
            <Loader2 className="animate-spin" aria-hidden="true" />
          ) : (
            <ShoppingCart aria-hidden="true" />
          )}
          {buying ? "Starting checkout..." : "Buy Now"}
        </Button>

        <Button
          type="button"
          variant="outline"
          onClick={handleWishlist}
          disabled={wishlistDisabled}
          aria-pressed={isSaved}
          aria-busy={wishlistBusy || wishlistChecking}
          className={cn(
            "w-full border-black/10 bg-white hover:bg-paper hover:text-leaf",
            isSaved && "border-leaf/30 bg-mint/60 text-leaf",
          )}
        >
          {wishlistBusy || wishlistChecking ? (
            <Loader2 className="animate-spin" aria-hidden="true" />
          ) : (
            <Heart
              aria-hidden="true"
              className={isSaved ? "fill-red-500 text-red-500" : undefined}
            />
          )}
          {isSaved ? "In Wishlist" : "Add to Wishlist"}
        </Button>

        <div className="grid grid-cols-2 gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={handleShare}
            disabled={sharing}
            aria-busy={sharing}
            className="border-black/10 bg-white text-ink hover:bg-paper hover:text-leaf"
          >
            {sharing ? (
              <Loader2 className="animate-spin" aria-hidden="true" />
            ) : (
              <Share2 aria-hidden="true" />
            )}
            Share
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={handleReportClick}
            disabled={isAuthPending}
            className="border-black/10 bg-white text-gray-600 hover:bg-paper hover:text-ink"
          >
            <Flag aria-hidden="true" />
            Report
          </Button>
        </div>
      </div>

      <AlertDialog open={reportOpen} onOpenChange={setReportOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Report this listing?</AlertDialogTitle>
            <AlertDialogDescription>
              If this listing appears fraudulent, misleading, prohibited, or
              otherwise unsafe, our moderation team will review it. You can
              also contact support with additional details.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel
              disabled={reporting}
              className="border-gray-200 bg-white text-gray-700 hover:bg-gray-50 hover:text-gray-900"
            >
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              disabled={reporting}
              onClick={handleConfirmReport}
              className="bg-red-600 text-white hover:bg-red-700"
            >
              {reporting && (
                <Loader2 className="animate-spin" aria-hidden="true" />
              )}
              Report listing
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
