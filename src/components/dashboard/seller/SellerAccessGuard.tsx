import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { ObjectId } from "mongodb";

import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { SellerDashboardLayout } from "./SellerDashboardLayout";
import { SellerStatusPage } from "./SellerStatusPage";
import type {
  SellerApplicationStatus,
  SellerDashboardUser,
} from "./types";

interface SessionUser {
  id: string;
  name?: string | null;
  email?: string | null;
  image?: string | null;
  role?: string | null;
  sellerStatus?: string | null;
  isBanned?: boolean | null;
}

interface SellerApplicationRecord {
  businessName?: string;
  rejectionReason?: string | null;
}

async function getSellerApplication(userId: string) {
  if (!ObjectId.isValid(userId)) return null;

  try {
    return await db
      .collection<SellerApplicationRecord>("sellerApplications")
      .findOne({ userId: new ObjectId(userId) });
  } catch (error) {
    console.error("Failed to load seller application", error);
    return null;
  }
}

interface SellerAccessGuardProps {
  children: React.ReactNode;
}

export async function SellerAccessGuard({ children }: SellerAccessGuardProps) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user) redirect("/login");

  const user = session.user as unknown as SessionUser;

  if (user.isBanned) redirect("/login");

  const role = user.role ?? "user";
  const sellerStatus = user.sellerStatus ?? "none";

  if (sellerStatus === "pending" || sellerStatus === "rejected") {
    const application = await getSellerApplication(user.id);
    return (
      <SellerStatusPage
        status={sellerStatus as SellerApplicationStatus}
        businessName={
          application?.businessName?.trim() ||
          user.name?.trim() ||
          "Your business"
        }
        rejectionReason={application?.rejectionReason ?? null}
      />
    );
  }

  {console.log(role);}

  if (role !== "seller" || sellerStatus !== "approved") {
    redirect(role === "admin" ? "/dashboard/admin" : "/dashboard/user");
  }

  const application = await getSellerApplication(user.id);
  const businessName =
    application?.businessName?.trim() ||
    user.name?.trim() ||
    "My Store";

  const sellerUser: SellerDashboardUser = {
    id: user.id,
    name: user.name ?? "",
    email: user.email ?? "",
    image: user.image ?? null,
    role,
    sellerStatus,
    businessName,
  };

  return (
    <SellerDashboardLayout user={sellerUser}>{children}</SellerDashboardLayout>
  );
}
