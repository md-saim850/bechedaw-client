import { UserAccessGuard } from "@/components/dashboard/user/UserAccessGuard";

export default function UserDashboardRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <UserAccessGuard>{children}</UserAccessGuard>;
}
