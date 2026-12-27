"use client";

import { Bell, Menu, Search } from "lucide-react";

import type { UserDashboardUser } from "./UserAccessGuard";
import { UserProfileDropdown } from "./UserProfileDropdown";

interface UserHeaderProps {
  user: UserDashboardUser;
  onMenuClick: () => void;
}

export function UserHeader({ user, onMenuClick }: UserHeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b bg-white/95 px-4 backdrop-blur-md sm:px-8">
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="rounded-lg p-2 hover:bg-gray-100 lg:hidden"
        >
          <Menu size={22} />
        </button>

        <div>
          <h1 className="text-lg font-bold text-gray-900">
            Buyer Dashboard
          </h1>
          <p className="hidden text-xs text-gray-500 sm:block">
            Manage your marketplace activities
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 sm:gap-5">
        <button
          type="button"
          aria-label="Search"
          className="hidden rounded-xl bg-gray-50 p-2.5 text-gray-500 hover:bg-gray-100 sm:block"
        >
          <Search size={20} />
        </button>

        <button
          type="button"
          aria-label="Notifications"
          className="relative rounded-xl bg-gray-50 p-2.5 text-gray-500 hover:bg-gray-100"
        >
          <Bell size={20} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
        </button>

        <UserProfileDropdown user={user} />
      </div>
    </header>
  );
}
