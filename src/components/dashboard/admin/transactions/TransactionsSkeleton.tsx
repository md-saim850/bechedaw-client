interface TransactionsSkeletonProps {
  rows?: number;
}

export function TransactionsSkeleton({
  rows = 5,
}: TransactionsSkeletonProps) {
  return (
    <div
      className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"
      aria-busy="true"
      aria-label="Loading transactions"
    >
      <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
        <div>
          <div className="h-5 w-40 animate-pulse rounded bg-gray-100" />
          <div className="mt-2 h-3 w-32 animate-pulse rounded bg-gray-100" />
        </div>
        <div className="h-8 w-8 animate-pulse rounded-full bg-gray-100" />
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-[1180px]">
          <div className="flex gap-6 border-b border-gray-100 bg-gray-50/80 px-5 py-4">
            {[170, 130, 130, 130, 90, 90, 100, 120, 60].map((width, index) => (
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
              className="flex items-center gap-6 border-b border-gray-100 px-5 py-4 last:border-0"
            >
              <div className="flex min-w-[170px] items-center gap-3">
                <div className="h-10 w-10 shrink-0 animate-pulse rounded-xl bg-gray-100" />
                <div className="flex-1">
                  <div className="h-4 w-32 animate-pulse rounded bg-gray-100" />
                  <div className="mt-2 h-3 w-24 animate-pulse rounded bg-gray-100" />
                </div>
              </div>
              <div className="min-w-[130px] space-y-2">
                <div className="h-4 w-24 animate-pulse rounded bg-gray-100" />
                <div className="h-3 w-32 animate-pulse rounded bg-gray-100" />
              </div>
              <div className="min-w-[130px] space-y-2">
                <div className="h-4 w-28 animate-pulse rounded bg-gray-100" />
                <div className="h-3 w-32 animate-pulse rounded bg-gray-100" />
              </div>
              <div className="min-w-[130px] space-y-2">
                <div className="h-4 w-28 animate-pulse rounded bg-gray-100" />
                <div className="h-3 w-32 animate-pulse rounded bg-gray-100" />
              </div>
              <div className="h-4 w-16 animate-pulse rounded bg-gray-100" />
              <div className="h-6 w-16 animate-pulse rounded-full bg-gray-100" />
              <div className="h-6 w-20 animate-pulse rounded-full bg-gray-100" />
              <div className="h-4 w-28 animate-pulse rounded bg-gray-100" />
              <div className="h-8 w-8 animate-pulse rounded-lg bg-gray-100" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
