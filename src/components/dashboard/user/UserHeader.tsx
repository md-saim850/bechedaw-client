"use client";

import Image from "next/image";
import { Menu, Search, Bell, ChevronDown } from "lucide-react";

import { authClient } from "@/lib/auth-client";

interface UserHeaderProps {
  onMenuClick: () => void;
}

export function UserHeader({ onMenuClick }: UserHeaderProps) {
  const { data: session } = authClient.useSession();
  const user = session?.user;

  const displayName = user?.name?.trim() || "User";
  const avatarInitial = displayName.charAt(0).toUpperCase();
  const role = (user as { role?: string } | undefined)?.role;
  const roleLabel =
    role === "seller"
      ? "Seller Account"
      : role === "admin"
        ? "Admin Account"
        : "Buyer Account";

  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b bg-white/95 px-4 backdrop-blur-md sm:px-8">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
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
        <button className="hidden rounded-xl bg-gray-50 p-2.5 text-gray-500 hover:bg-gray-100 sm:block">
          <Search size={20} />
        </button>

        <button className="relative rounded-xl bg-gray-50 p-2.5 text-gray-500 hover:bg-gray-100">
          <Bell size={20} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
        </button>

        <button className="flex items-center gap-2">
          <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-green-100 font-bold text-leaf">
            {user?.image ? (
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
          </div>

          <div className="hidden text-left sm:block">
            <p className="max-w-[160px] truncate text-sm font-semibold">
              {displayName}
            </p>
            <p className="text-xs text-gray-500">{roleLabel}</p>
          </div>

          <ChevronDown size={16} className="hidden sm:block" />
        </button>
      </div>
    </header>
  );
}
