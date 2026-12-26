"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  ShoppingBag,
  CreditCard,
  Heart,
  Star,
  Store,
  User,
  ChevronLeft,
  X,
  LogOut,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";

import { signOut } from "@/lib/auth-client";

const navigation = [
  {
    title: "Overview",
    href: "/dashboard/user",
    icon: LayoutDashboard,
  },
  {
    title: "My Orders",
    href: "/dashboard/user/orders",
    icon: ShoppingBag,
  },
  {
    title: "Payment History",
    href: "/dashboard/user/payments",
    icon: CreditCard,
  },
  {
    title: "Wishlist",
    href: "/dashboard/user/wishlist",
    icon: Heart,
  },
  {
    title: "My Reviews",
    href: "/dashboard/user/reviews",
    icon: Star,
  },
];

const accountNavigation = [
  {
    title: "Become a Seller",
    href: "/dashboard/user/become-seller",
    icon: Store,
  },
  {
    title: "My Profile",
    href: "/dashboard/user/profile",
    icon: User,
  },
];

interface UserSidebarProps {
  open: boolean;
  onClose: () => void;
}

export function UserSidebar({ open, onClose }: UserSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    if (loggingOut) return;

    setLoggingOut(true);
    try {
      const { error } = await signOut();
      if (error) {
        toast.error(error.message || "Unable to log out. Please try again.");
        return;
      }

      onClose();
      router.push("/");
      router.refresh();
    } catch {
      toast.error("Unable to log out. Please try again.");
    } finally {
      setLoggingOut(false);
    }
  };

  const renderLinks = (items: typeof navigation) =>
    items.map((item) => {
      const Icon = item.icon;
      const active =
        pathname === item.href ||
        (item.href !== "/dashboard/user" &&
          pathname.startsWith(`${item.href}/`));

      return (
        <Link
          key={item.href}
          href={item.href}
          onClick={onClose}
          className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
            active
              ? "bg-leaf text-white shadow-sm"
              : "text-gray-600 hover:bg-green-50 hover:text-leaf"
          }`}
        >
          <Icon size={19} />
          {item.title}
        </Link>
      );
    });

  return (
    <>
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r bg-white transition-transform duration-300 lg:static lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b px-6">
          <Link href="/" className="text-2xl font-extrabold text-leaf">
            bechedaw.
          </Link>

          <button onClick={onClose} className="lg:hidden">
            <X size={22} />
          </button>
        </div>

        <div className="flex-1 space-y-8 overflow-y-auto p-5">
          <div>
            <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
              Main Menu
            </p>
            <nav className="space-y-2">{renderLinks(navigation)}</nav>
          </div>

          <div>
            <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
              Account
            </p>
            <nav className="space-y-2">
              {renderLinks(accountNavigation)}
            </nav>
          </div>
        </div>

        <div className="space-y-2 border-t p-5">
          <Link
            href="/"
            className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm text-gray-500 transition hover:bg-green-50 hover:text-leaf"
          >
            <ChevronLeft size={18} />
            Back to Marketplace
          </Link>

          <button
            type="button"
            onClick={() => void handleLogout()}
            disabled={loggingOut}
            className="flex w-full items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loggingOut ? (
              <Loader2 size={18} className="animate-spin" />
            ) : (
              <LogOut size={18} />
            )}
            {loggingOut ? "Logging out..." : "Logout"}
          </button>
        </div>
      </aside>
    </>
  );
}