import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { AdminDashboardLayout } from "./AdminDashboardLayout";
import type { AdminDashboardUser } from "./types";

interface SessionUser {
  id: string;
  name?: string | null;
  email?: string | null;
  image?: string | null;
  role?: string | null;
  isBanned?: boolean | null;
}

interface AdminAccessGuardProps {
  children: React.ReactNode;
}

export async function AdminAccessGuard({ children }: AdminAccessGuardProps) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user) redirect("/login");

  const user = session.user as unknown as SessionUser;

  if (user.isBanned) redirect("/login");

  if (user.role !== "admin") {
    redirect(user.role === "seller" ? "/dashboard/seller" : "/dashboard/user");
  }

  const adminUser: AdminDashboardUser = {
    id: user.id,
    name: user.name ?? "",
    email: user.email ?? "",
    image: user.image ?? null,
    role: user.role,
  };

  return (
    <AdminDashboardLayout user={adminUser}>{children}</AdminDashboardLayout>
  );
}
