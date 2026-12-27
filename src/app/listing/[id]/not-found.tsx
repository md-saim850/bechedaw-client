import Link from "next/link";
import { PackageX } from "lucide-react";

export default function ListingNotFound() {
  return (
    <main className="container py-16">
      <div className="mx-auto flex max-w-lg flex-col items-center gap-4 rounded-2xl border border-black/5 bg-white px-6 py-12 text-center shadow-soft">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-mint text-leaf">
          <PackageX size={26} />
        </span>

        <div>
          <h1 className="text-2xl font-bold tracking-tight text-ink">
            Listing not found
          </h1>
          <p className="mt-2 text-sm leading-6 text-gray-500">
            This listing may have been sold, removed, or is no longer available.
          </p>
        </div>

        <Link
          href="/browse"
          className="mt-2 rounded-full bg-leaf px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-leaf/90"
        >
          Browse other listings
        </Link>
      </div>
    </main>
  );
}
