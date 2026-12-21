interface ListingsSkeletonProps {
  rows?: number;
}

export function ListingsSkeleton({ rows = 5 }: ListingsSkeletonProps) {
  return (
    <div
      className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"
      aria-busy="true"
      aria-label="Loading your listings"
    >
      <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
        <div>
          <div className="h-5 w-32 animate-pulse rounded bg-gray-100" />
          <div className="mt-2 h-3 w-24 animate-pulse rounded bg-gray-100" />
        </div>
        <div className="h-8 w-8 animate-pulse rounded-full bg-gray-100" />
      </div>

      <div className="hidden overflow-x-auto md:block">
        <div className="min-w-[980px]">
          <div className="flex gap-4 border-b border-gray-100 bg-gray-50/80 px-5 py-4">
            {[48, 200, 110, 80, 90, 60, 100, 110].map((width, index) => (
              <div
                key={index}
                className="h-3 animate-pulse rounded bg-gray-200"
                style={{ width }}
              />
            ))}
          </div>

          {Array.from({ length: rows }).map((_, index) => (
            <div
              key={index}
              className="flex items-center gap-4 border-b border-gray-100 px-5 py-4 last:border-0"
            >
              <div className="h-12 w-12 shrink-0 animate-pulse rounded-xl bg-gray-100" />
              <div className="min-w-[180px] flex-1">
                <div className="h-4 w-3/4 animate-pulse rounded bg-gray-100" />
                <div className="mt-2 h-3 w-1/2 animate-pulse rounded bg-gray-100" />
              </div>
              <div className="h-4 w-20 animate-pulse rounded bg-gray-100" />
              <div className="h-4 w-16 animate-pulse rounded bg-gray-100" />
              <div className="h-6 w-20 animate-pulse rounded-full bg-gray-100" />
              <div className="h-4 w-10 animate-pulse rounded bg-gray-100" />
              <div className="h-4 w-20 animate-pulse rounded bg-gray-100" />
              <div className="flex gap-1.5">
                {[0, 1, 2].map((item) => (
                  <div
                    key={item}
                    className="h-8 w-8 animate-pulse rounded-lg bg-gray-100"
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-3 p-4 md:hidden">
        {Array.from({ length: rows }).map((_, index) => (
          <div
            key={index}
            className="flex items-center gap-3 rounded-xl border border-gray-100 p-3"
          >
            <div className="h-14 w-14 shrink-0 animate-pulse rounded-xl bg-gray-100" />
            <div className="flex-1">
              <div className="h-4 w-2/3 animate-pulse rounded bg-gray-100" />
              <div className="mt-2 h-3 w-1/3 animate-pulse rounded bg-gray-100" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
