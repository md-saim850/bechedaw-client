import {
  ArrowLeft,
  CreditCard,
  LayoutDashboard,
  Package,
  ShoppingBag,
  Star,
  Store,
  Tags,
  Users,
} from "lucide-react";

import type { AdminNavItemConfig } from "./types";

export const adminMainNavigation: AdminNavItemConfig[] = [
  {
    title: "Overview",
    href: "/dashboard/admin",
    icon: LayoutDashboard,
  },
  {
    title: "Users",
    href: "/dashboard/admin/users",
    icon: Users,
  },
  {
    title: "Sellers",
    href: "/dashboard/admin/sellers",
    icon: Store,
  },
  {
    title: "Listings",
    href: "/dashboard/admin/listings",
    icon: Package,
  },
  {
    title: "Categories",
    href: "/dashboard/admin/categories",
    icon: Tags,
  },
  {
    title: "Orders",
    href: "/dashboard/admin/orders",
    icon: ShoppingBag,
  },
  {
    title: "Transactions",
    href: "/dashboard/admin/transactions",
    icon: CreditCard,
  },
  {
    title: "Reviews",
    href: "/dashboard/admin/reviews",
    icon: Star,
  },
];

export const adminBackNavigation: AdminNavItemConfig = {
  title: "Back to Marketplace",
  href: "/",
  icon: ArrowLeft,
};

export function isAdminNavActive(pathname: string, href: string): boolean {
  if (href === "/dashboard/admin") {
    return pathname === "/dashboard/admin";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}
