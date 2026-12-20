"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { Store, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { SellerNavItem } from "./SellerNavItem";
import {
  isSellerNavActive,
  sellerAccountNavigation,
  sellerBackNavigation,
  sellerMainNavigation,
} from "./seller-navigation";

interface SellerMobileNavigationProps {
  open: boolean;
  onClose: () => void;
  businessName: string;
}

export function SellerMobileNavigation({
  open,
  onClose,
  businessName,
}: SellerMobileNavigationProps) {
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  return (
    <div className="lg:hidden">
      {open && (
        <div
          onClick={onClose}
          aria-hidden="true"
          className="fixed inset-0 z-40 bg-black/40"
        />
      )}

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Seller mobile navigation"
        aria-hidden={!open}
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] flex-col border-r border-gray-100 bg-white shadow-xl transition-transform duration-300",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-20 items-center justify-between border-b border-gray-100 px-5">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mint text-leaf">
              <Store size={20} />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-bold text-gray-900">Seller Center</p>
              <p className="truncate text-xs text-gray-500">{businessName}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation"
            className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-900"
          >
            <X size={20} />
          </button>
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
                  onNavigate={onClose}
                />
              ))}
            </nav>
          </div>

          <div>
            <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
              Account
            </p>
            <nav className="space-y-2">
              {sellerAccountNavigation.map((item) => (
                <SellerNavItem
                  key={item.href}
                  item={item}
                  active={isSellerNavActive(pathname, item.href)}
                  onNavigate={onClose}
                />
              ))}
            </nav>
          </div>
        </div>

        <div className="border-t border-gray-100 p-5">
          <SellerNavItem
            item={sellerBackNavigation}
            active={isSellerNavActive(pathname, sellerBackNavigation.href)}
            onNavigate={onClose}
            variant="back"
          />
        </div>
      </aside>
    </div>
  );
}
