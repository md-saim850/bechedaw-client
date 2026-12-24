import { AdminAccessGuard } from "@/components/dashboard/admin/AdminAccessGuard";

export default function AdminDashboardRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AdminAccessGuard>{children}</AdminAccessGuard>;
}
