import {
  ArrowLeft,
  CreditCard,
  DollarSign,
  LayoutDashboard,
  Package,
  PlusCircle,
  ShoppingBag,
  User,
} from "lucide-react";

import type { SellerNavItemConfig } from "./types";

export const sellerMainNavigation: SellerNavItemConfig[] = [
  {
    title: "Overview",
    href: "/dashboard/seller",
    icon: LayoutDashboard,
  },
  {
    title: "My Listings",
    href: "/dashboard/seller/listings",
    icon: Package,
  },
  {
    title: "Create Listing",
    href: "/dashboard/seller/listings/create",
    icon: PlusCircle,
  },
  {
    title: "My Sales",
    href: "/dashboard/seller/sales",
    icon: DollarSign,
  },
  {
    title: "Payments",
    href: "/dashboard/seller/payments",
    icon: CreditCard,
  },
  {
    title: "My Purchases",
    href: "/dashboard/seller/purchases",
    icon: ShoppingBag,
  },
];

export const sellerAccountNavigation: SellerNavItemConfig[] = [
  {
    title: "My Profile",
    href: "/dashboard/seller/profile",
    icon: User,
  },
];

export const sellerBackNavigation: SellerNavItemConfig = {
  title: "Back to Marketplace",
  href: "/",
  icon: ArrowLeft,
};

const allSellerNavHrefs = [
  ...sellerMainNavigation.map((item) => item.href),
  ...sellerAccountNavigation.map((item) => item.href),
];

/**
 * Highlights only the most specific navigation item that matches the current
 * path, so "My Listings" is not active while on "Create Listing".
 */
export function isSellerNavActive(pathname: string, href: string): boolean {
  const matches = (target: string) =>
    pathname === target || pathname.startsWith(`${target}/`);

  if (!matches(href)) return false;

  return !allSellerNavHrefs.some(
    (otherHref) =>
      otherHref !== href &&
      otherHref.startsWith(`${href}/`) &&
      matches(otherHref),
  );
}
