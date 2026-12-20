import Link from "next/link";
import { Plus } from "lucide-react";

interface DashboardWelcomeProps {
  name?: string;
}

export function DashboardWelcome({ name }: DashboardWelcomeProps) {
  return (
    <section className="flex flex-col justify-between gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:p-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-leaf">
          Seller Dashboard
        </p>
        <h1 className="mt-1 text-2xl font-bold text-gray-900">
          Welcome back, {name || "Seller"}! 👋
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Here&apos;s an overview of your store&apos;s performance and recent
          activity.
        </p>
      </div>

      <Link
        href="/dashboard/seller/listings/create"
        className="flex w-fit shrink-0 items-center gap-2 rounded-xl bg-leaf px-5 py-3 text-sm font-semibold text-white transition hover:bg-leaf/90"
      >
        <Plus size={17} />
        Create Listing
      </Link>
    </section>
  );
}
