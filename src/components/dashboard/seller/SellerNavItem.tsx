"use client";

import Link from "next/link";

import { cn } from "@/lib/utils";
import type { SellerNavItemConfig } from "./types";

interface SellerNavItemProps {
  item: SellerNavItemConfig;
  active: boolean;
  onNavigate?: () => void;
  variant?: "default" | "back";
}

export function SellerNavItem({
  item,
  active,
  onNavigate,
  variant = "default",
}: SellerNavItemProps) {
  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition",
        active
          ? "bg-leaf text-white shadow-sm"
          : variant === "back"
            ? "text-gray-500 hover:bg-green-50 hover:text-leaf"
            : "text-gray-600 hover:bg-green-50 hover:text-leaf",
      )}
    >
      <Icon size={19} />
      {item.title}
    </Link>
  );
}
