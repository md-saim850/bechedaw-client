"use client";

import Link from "next/link";
import { Bell, Menu, ShieldCheck } from "lucide-react";

import { AdminProfileDropdown } from "./AdminProfileDropdown";
import type { AdminDashboardUser } from "./types";

interface AdminHeaderProps {
  user: AdminDashboardUser;
  onMenuClick: () => void;
}

export function AdminHeader({ user, onMenuClick }: AdminHeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between gap-3 border-b border-gray-100 bg-white/95 px-4 backdrop-blur-md sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="rounded-lg p-2 text-gray-600 transition hover:bg-gray-100 lg:hidden"
        >
          <Menu size={22} />
        </button>

        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 text-lg font-black tracking-tight text-ink"
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-leaf text-white">
            <ShieldCheck size={18} />
          </span>
          <span className="hidden sm:inline">
            bechedaw<span className="text-leaf">.</span>
          </span>
        </Link>

        <span className="hidden h-8 w-px bg-gray-200 sm:block" />

        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-gray-900">
            Admin Dashboard
          </p>
          <p className="hidden text-xs text-gray-500 sm:block">
            Manage marketplace operations
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-4">
        <button
          type="button"
          aria-label="Notifications"
          className="relative rounded-xl bg-gray-50 p-2.5 text-gray-500 transition hover:bg-gray-100 hover:text-leaf"
        >
          <Bell size={20} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
        </button>

        <AdminProfileDropdown user={user} />
      </div>
    </header>
  );
}
