"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShieldCheck, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { AdminNavItem } from "./AdminNavItem";
import {
  adminBackNavigation,
  adminMainNavigation,
  isAdminNavActive,
} from "./admin-navigation";

interface AdminSidebarProps {
  open: boolean;
  onClose: () => void;
}

export function AdminSidebar({ open, onClose }: AdminSidebarProps) {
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
    <>
      {open && (
        <div
          onClick={onClose}
          aria-hidden="true"
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      <aside
        aria-label="Admin dashboard sidebar"
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] shrink-0 flex-col border-r border-gray-100 bg-white shadow-xl transition-transform duration-300 lg:static lg:z-auto lg:translate-x-0 lg:shadow-none",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-20 items-center justify-between border-b border-gray-100 px-6">
          <Link href="/" className="flex min-w-0 items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mint text-leaf">
              <ShieldCheck size={20} />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-bold text-gray-900">
                Admin Panel
              </span>
              <span className="block truncate text-xs text-gray-500">
                Bechedaw Control
              </span>
            </span>
          </Link>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation"
            className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-900 lg:hidden"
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
              {adminMainNavigation.map((item) => (
                <AdminNavItem
                  key={item.href}
                  item={item}
                  active={isAdminNavActive(pathname, item.href)}
                  onNavigate={onClose}
                />
              ))}
            </nav>
          </div>
        </div>

        <div className="border-t border-gray-100 p-5">
          <AdminNavItem
            item={adminBackNavigation}
            active={isAdminNavActive(pathname, adminBackNavigation.href)}
            onNavigate={onClose}
            variant="back"
          />
        </div>
      </aside>
    </>
  );
}
