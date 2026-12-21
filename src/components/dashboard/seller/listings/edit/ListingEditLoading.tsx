import { Loader2 } from "lucide-react";

export function ListingEditLoading() {
  return (
    <div className="space-y-6 sm:space-y-7" role="status" aria-live="polite">
      <div className="space-y-3">
        <div className="h-4 w-36 animate-pulse rounded-full bg-gray-100" />
        <div className="h-8 w-64 max-w-full animate-pulse rounded-xl bg-gray-100" />
        <div className="h-4 w-96 max-w-full animate-pulse rounded-full bg-gray-100" />
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px] xl:grid-cols-[minmax(0,1fr)_420px]">
        <div className="space-y-6">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-center gap-2 text-sm font-semibold text-gray-600">
              <Loader2 size={16} className="animate-spin text-leaf" aria-hidden="true" />
              Loading listing details...
            </div>
            <div className="mt-6 space-y-4">
              <div className="h-11 animate-pulse rounded-xl bg-gray-100" />
              <div className="h-28 animate-pulse rounded-xl bg-gray-100" />
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="h-11 animate-pulse rounded-xl bg-gray-100" />
                <div className="h-11 animate-pulse rounded-xl bg-gray-100" />
                <div className="h-11 animate-pulse rounded-xl bg-gray-100" />
                <div className="h-11 animate-pulse rounded-xl bg-gray-100" />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
            <div className="h-5 w-40 animate-pulse rounded-full bg-gray-100" />
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {Array.from({ length: 3 }).map((_, index) => (
                <div
                  key={index}
                  className="aspect-square animate-pulse rounded-xl bg-gray-100"
                />
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
          <div className="h-5 w-36 animate-pulse rounded-full bg-gray-100" />
          <div className="mt-4 aspect-[4/3] animate-pulse rounded-2xl bg-gray-100" />
          <div className="mt-4 space-y-3">
            <div className="h-4 w-24 animate-pulse rounded-full bg-gray-100" />
            <div className="h-5 w-3/4 animate-pulse rounded-full bg-gray-100" />
            <div className="h-6 w-32 animate-pulse rounded-full bg-gray-100" />
          </div>
        </div>
      </div>

      <span className="sr-only">Loading listing details</span>
    </div>
  );
}
