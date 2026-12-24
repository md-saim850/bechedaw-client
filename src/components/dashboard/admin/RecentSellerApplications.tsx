import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Store } from "lucide-react";

import { formatDashboardDate } from "@/components/dashboard/seller/dashboard-format";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { AdminRecentSellerApplication } from "./dashboard-types";

interface RecentSellerApplicationsProps {
  applications: AdminRecentSellerApplication[];
}

const applicationStatusStyles: Record<string, string> = {
  pending: "bg-amber-50 text-amber-700 border-amber-100",
  approved: "bg-green-50 text-green-700 border-green-100",
  rejected: "bg-red-50 text-red-700 border-red-100",
};

export function RecentSellerApplications({
  applications,
}: RecentSellerApplicationsProps) {
  return (
    <Card className="flex h-full flex-col rounded-2xl border-gray-100 bg-white shadow-sm">
      <CardHeader className="flex flex-row flex-wrap items-start justify-between gap-3 space-y-0">
        <div>
          <CardTitle className="text-lg font-bold text-gray-900">
            Recent Seller Applications
          </CardTitle>
          <CardDescription className="mt-1">
            Latest users applying to open a store.
          </CardDescription>
        </div>

        <Link
          href="/dashboard/admin/sellers"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-leaf transition hover:underline"
        >
          Review All
          <ArrowRight size={16} />
        </Link>
      </CardHeader>

      <CardContent className="flex-1">
        {applications.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-gray-50/60 px-4 py-12 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mint text-leaf">
              <Store size={22} />
            </div>
            <h3 className="mt-4 font-semibold text-gray-900">
              No seller applications
            </h3>
            <p className="mt-1 max-w-sm text-sm text-gray-500">
              Applications from users wanting to sell will show up here.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {applications.map((application) => (
              <div
                key={application._id}
                className="flex items-center gap-3 rounded-xl border border-gray-100 p-3 transition hover:border-green-200 hover:bg-green-50/30"
              >
                {application.logo ? (
                  <Image
                    src={application.logo}
                    alt={application.businessName}
                    width={44}
                    height={44}
                    sizes="44px"
                    className="h-11 w-11 shrink-0 rounded-xl object-cover"
                  />
                ) : (
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mint text-leaf">
                    <Store size={20} />
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-gray-900">
                    {application.businessName}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-gray-500">
                    {application.applicantName}
                    {application.applicantEmail
                      ? ` · ${application.applicantEmail}`
                      : ""}
                  </p>
                  <p className="mt-1 text-xs text-gray-400">
                    {formatDashboardDate(application.createdAt)}
                  </p>
                </div>

                <Badge
                  variant="outline"
                  className={cn(
                    "shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold capitalize",
                    applicationStatusStyles[application.status] ??
                      "bg-gray-100 text-gray-600 border-gray-200",
                  )}
                >
                  {application.status}
                </Badge>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
