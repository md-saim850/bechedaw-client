export default function ProductDetailsSkeleton() {
  return (
    <main
      aria-busy="true"
      aria-label="Loading listing details"
      className="container space-y-10 py-6 md:py-10"
    >
      <div className="flex items-center gap-2">
        <div className="h-4 w-14 animate-pulse rounded bg-gray-200" />
        <div className="h-4 w-4 animate-pulse rounded bg-gray-200" />
        <div className="h-4 w-16 animate-pulse rounded bg-gray-200" />
        <div className="h-4 w-4 animate-pulse rounded bg-gray-200" />
        <div className="h-4 w-40 animate-pulse rounded bg-gray-200" />
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.55fr)_minmax(340px,1fr)]">
        <div className="min-w-0 space-y-4 lg:col-start-1 lg:row-start-1">
          <div className="aspect-[4/3] animate-pulse rounded-2xl bg-mint md:aspect-[16/11]" />
          <div className="flex gap-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-20 w-24 animate-pulse rounded-xl bg-gray-200"
              />
            ))}
          </div>
        </div>

        <aside className="space-y-6 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <div className="space-y-3">
            <div className="h-5 w-24 animate-pulse rounded-full bg-mint" />
            <div className="h-8 w-full animate-pulse rounded bg-gray-200" />
            <div className="h-8 w-3/4 animate-pulse rounded bg-gray-200" />
            <div className="flex gap-4 pt-1">
              <div className="h-4 w-24 animate-pulse rounded bg-gray-200" />
              <div className="h-4 w-20 animate-pulse rounded bg-gray-200" />
              <div className="h-4 w-24 animate-pulse rounded bg-gray-200" />
            </div>
          </div>

          <div className="space-y-4 rounded-2xl border border-black/5 bg-white p-5 shadow-soft">
            <div className="flex gap-2">
              <div className="h-5 w-16 animate-pulse rounded-full bg-mint" />
              <div className="h-5 w-14 animate-pulse rounded-full bg-mint" />
            </div>
            <div className="h-9 w-36 animate-pulse rounded bg-gray-200" />
            <div className="h-11 w-full animate-pulse rounded-md bg-gray-200" />
            <div className="flex gap-2 border-t border-black/5 pt-4">
              <div className="h-9 w-20 animate-pulse rounded-md bg-gray-200" />
              <div className="h-9 w-20 animate-pulse rounded-md bg-gray-200" />
              <div className="h-9 w-20 animate-pulse rounded-md bg-gray-200" />
            </div>
          </div>

          <div className="space-y-4 rounded-2xl border border-black/5 bg-white p-5 shadow-soft">
            <div className="h-5 w-36 animate-pulse rounded bg-gray-200" />
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 animate-pulse rounded-full bg-mint" />
              <div className="space-y-2">
                <div className="h-4 w-28 animate-pulse rounded bg-gray-200" />
                <div className="h-3 w-24 animate-pulse rounded bg-gray-200" />
              </div>
            </div>
            <div className="h-10 w-full animate-pulse rounded-md bg-gray-200" />
          </div>
        </aside>

        <div className="space-y-6 lg:col-start-1 lg:row-start-2">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="space-y-4 rounded-2xl border border-black/5 bg-white p-5 shadow-soft md:p-6"
            >
              <div className="h-6 w-44 animate-pulse rounded bg-gray-200" />
              <div className="h-4 w-full animate-pulse rounded bg-gray-100" />
              <div className="h-4 w-5/6 animate-pulse rounded bg-gray-100" />
              {item === 2 && (
                <div className="grid gap-3 pt-1 sm:grid-cols-2">
                  {[1, 2, 3, 4].map((row) => (
                    <div
                      key={row}
                      className="h-16 animate-pulse rounded-xl bg-paper"
                    />
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-5">
        <div className="space-y-2">
          <div className="h-3 w-24 animate-pulse rounded bg-mint" />
          <div className="h-7 w-52 animate-pulse rounded bg-gray-200" />
        </div>
        <div className="grid gap-5 lg:grid-cols-[240px_minmax(0,1fr)]">
          <div className="h-44 animate-pulse rounded-2xl border border-black/5 bg-white shadow-soft" />
          <div className="space-y-4">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-32 animate-pulse rounded-2xl border border-black/5 bg-white shadow-soft"
              />
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-5">
        <div className="space-y-2">
          <div className="h-3 w-24 animate-pulse rounded bg-mint" />
          <div className="h-7 w-48 animate-pulse rounded bg-gray-200" />
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="overflow-hidden rounded-2xl border border-black/5 bg-white"
            >
              <div className="aspect-[4/3] animate-pulse bg-mint" />
              <div className="space-y-3 p-4">
                <div className="h-4 w-20 animate-pulse rounded bg-gray-200" />
                <div className="h-5 w-3/4 animate-pulse rounded bg-gray-200" />
                <div className="h-5 w-1/3 animate-pulse rounded bg-gray-200" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
