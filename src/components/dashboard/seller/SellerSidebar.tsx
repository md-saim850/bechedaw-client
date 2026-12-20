"use client";

import { usePathname } from "next/navigation";
import { Store } from "lucide-react";

import { SellerNavItem } from "./SellerNavItem";
import {
  isSellerNavActive,
  sellerAccountNavigation,
  sellerBackNavigation,
  sellerMainNavigation,
} from "./seller-navigation";

interface SellerSidebarProps {
  businessName: string;
}

export function SellerSidebar({ businessName }: SellerSidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      aria-label="Seller dashboard sidebar"
      className="hidden w-72 shrink-0 flex-col border-r border-gray-100 bg-white lg:flex"
    >
      <div className="flex h-20 items-center border-b border-gray-100 px-6">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mint text-leaf">
            <Store size={20} />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-bold text-gray-900">Seller Center</p>
            <p className="truncate text-xs text-gray-500">{businessName}</p>
          </div>
        </div>
      </div>

      <div className="flex-1 space-y-8 overflow-y-auto p-5">
        <div>
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
            Main Menu
          </p>
          <nav className="space-y-2">
            {sellerMainNavigation.map((item) => (
              <SellerNavItem
                key={item.href}
                item={item}
                active={isSellerNavActive(pathname, item.href)}
              />
            ))}
          </nav>
        </div>

        <div>
          <p className="mb-3 px-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
            Account
          </p>
          <nav className="space-y-2">
            {sellerAccountNavigation.map((item) => (
              <SellerNavItem
                key={item.href}
                item={item}
                active={isSellerNavActive(pathname, item.href)}
              />
            ))}
          </nav>
        </div>
      </div>

      <div className="border-t border-gray-100 p-5">
        <SellerNavItem
          item={sellerBackNavigation}
          active={isSellerNavActive(pathname, sellerBackNavigation.href)}
          variant="back"
        />
      </div>
    </aside>
  );
}
