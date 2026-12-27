"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChevronDown,
  Loader2,
  LogOut,
  ShoppingBag,
  Star,
  Store,
  User,
} from "lucide-react";
import { toast } from "sonner";

import { authClient, signOut } from "@/lib/auth-client";
import { cn } from "@/lib/utils";
import type { UserDashboardUser } from "./UserAccessGuard";

interface UserProfileDropdownProps {
  user: UserDashboardUser;
}

export function UserProfileDropdown({ user }: UserProfileDropdownProps) {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const [open, setOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const sessionUser = session?.user as
    | {
        name?: string | null;
        email?: string | null;
        image?: string | null;
        profileImage?: string | null;
        role?: string | null;
      }
    | undefined;

  const displayName =
    sessionUser?.name?.trim() || user.name.trim() || "User";
  const displayEmail = sessionUser?.email?.trim() || user.email;
  const profileImage =
    sessionUser?.image || sessionUser?.profileImage || user.image || null;
  const role = sessionUser?.role || user.role;
  const roleLabel =
    role === "seller"
      ? "Seller Account"
      : role === "admin"
        ? "Admin Account"
        : "Buyer Account";
  const avatarInitial = displayName.charAt(0).toUpperCase();

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const handleLogout = async () => {
    if (loggingOut) return;

    setLoggingOut(true);
    try {
      const { error } = await signOut();
      if (error) {
        toast.error(error.message || "Unable to log out. Please try again.");
        return;
      }

      setOpen(false);
      router.push("/login");
      router.refresh();
    } catch {
      toast.error("Unable to log out. Please try again.");
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((previous) => !previous)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Open account menu"
        className="flex items-center gap-2 rounded-full p-1 transition hover:bg-gray-50 sm:rounded-xl sm:px-2 sm:py-1.5"
      >
        <span className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-green-100 text-sm font-bold text-leaf">
          {profileImage ? (
            <Image
              src={profileImage}
              alt={displayName}
              fill
              sizes="40px"
              className="object-cover"
            />
          ) : (
            avatarInitial
          )}
        </span>

        <span className="hidden text-left sm:block">
          <span className="block max-w-[160px] truncate text-sm font-semibold text-gray-900">
            {displayName}
          </span>
          <span className="block text-xs text-gray-500">{roleLabel}</span>
        </span>

        <ChevronDown
          size={16}
          className={cn(
            "hidden text-gray-400 transition sm:block",
            open && "rotate-180",
          )}
        />
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Buyer account menu"
          className="absolute right-0 z-50 mt-2 w-64 rounded-2xl border border-gray-100 bg-white p-2 shadow-lg"
        >
          <div className="border-b border-gray-100 px-3 py-3">
            <p className="truncate text-sm font-semibold text-gray-900">
              {displayName}
            </p>
            {displayEmail && (
              <p className="mt-0.5 truncate text-xs text-gray-500">
                {displayEmail}
              </p>
            )}
          </div>

          <div className="py-2">
            <Link
              href="/dashboard/user/profile"
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-green-50 hover:text-leaf"
            >
              <User size={17} />
              My Profile
            </Link>

            <Link
              href="/dashboard/user/orders"
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-green-50 hover:text-leaf"
            >
              <ShoppingBag size={17} />
              My Orders
            </Link>

            <Link
              href="/dashboard/user/reviews"
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-green-50 hover:text-leaf"
            >
              <Star size={17} />
              My Reviews
            </Link>

            <Link
              href="/dashboard/user/become-seller"
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-green-50 hover:text-leaf"
            >
              <Store size={17} />
              Become a Seller
            </Link>
          </div>

          <div className="border-t border-gray-100 pt-2">
            <button
              type="button"
              role="menuitem"
              onClick={() => void handleLogout()}
              disabled={loggingOut}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loggingOut ? (
                <Loader2 size={17} className="animate-spin" />
              ) : (
                <LogOut size={17} />
              )}
              {loggingOut ? "Logging out..." : "Logout"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
