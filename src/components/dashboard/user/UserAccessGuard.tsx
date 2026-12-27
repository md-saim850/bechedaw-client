import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { UserDashboardLayout } from "./UserDashboardLayout";

export interface UserDashboardUser {
  id: string;
  name: string;
  email: string;
  image: string | null;
  role: string;
}

interface SessionUser {
  id: string;
  name?: string | null;
  email?: string | null;
  image?: string | null;
  profileImage?: string | null;
  role?: string | null;
  isBanned?: boolean | null;
}

interface UserAccessGuardProps {
  children: React.ReactNode;
}

export async function UserAccessGuard({ children }: UserAccessGuardProps) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user) redirect("/login");

  const user = session.user as unknown as SessionUser;
  if (user.isBanned) redirect("/login");

  const dashboardUser: UserDashboardUser = {
    id: user.id,
    name: user.name ?? "",
    email: user.email ?? "",
    image: user.image || user.profileImage || null,
    role: user.role ?? "user",
  };

  return (
    <UserDashboardLayout user={dashboardUser}>{children}</UserDashboardLayout>
  );
}
