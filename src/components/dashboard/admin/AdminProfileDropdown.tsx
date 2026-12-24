"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChevronDown,
  LayoutDashboard,
  Loader2,
  LogOut,
  ShoppingBag,
} from "lucide-react";
import { toast } from "sonner";

import { signOut } from "@/lib/auth-client";
import { cn } from "@/lib/utils";
import type { AdminDashboardUser } from "./types";

interface AdminProfileDropdownProps {
  user: AdminDashboardUser;
}

export function AdminProfileDropdown({ user }: AdminProfileDropdownProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const displayName = user.name.trim() || "Admin";
  const avatarInitial = displayName.charAt(0).toUpperCase();

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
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

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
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
      router.push("/");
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
        aria-label="Open admin account menu"
        className="flex items-center gap-2 rounded-full p-1 transition hover:bg-gray-50 sm:rounded-xl sm:px-2 sm:py-1.5"
      >
        <span className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-green-100 text-sm font-bold text-leaf">
          {user.image ? (
            <Image
              src={user.image}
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
          <span className="block max-w-[150px] truncate text-sm font-semibold text-gray-900">
            {displayName}
          </span>
          <span className="block text-xs text-gray-500">Administrator</span>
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
          aria-label="Admin account menu"
          className="absolute right-0 z-50 mt-2 w-64 rounded-2xl border border-gray-100 bg-white p-2 shadow-lg"
        >
          <div className="border-b border-gray-100 px-3 py-3">
            <p className="truncate text-sm font-semibold text-gray-900">
              {displayName}
            </p>
            <p className="mt-0.5 truncate text-xs text-gray-500">
              {user.email}
            </p>
          </div>

          <div className="py-2">
            <Link
              href="/dashboard/admin"
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-green-50 hover:text-leaf"
            >
              <LayoutDashboard size={17} />
              Admin Overview
            </Link>

            <Link
              href="/"
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-green-50 hover:text-leaf"
            >
              <ShoppingBag size={17} />
              Back to Marketplace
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
