import { SellerAccessGuard } from "@/components/dashboard/seller/SellerAccessGuard";

export default function SellerDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <SellerAccessGuard>{children}</SellerAccessGuard>;
}
