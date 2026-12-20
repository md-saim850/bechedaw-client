const SKELETON_CARDS = 8;

export function WishlistSkeleton() {
  return (
    <div
      className="space-y-6 sm:space-y-8"
      aria-busy="true"
      aria-label="Loading your wishlist"
    >
      <section className="grid gap-5 sm:grid-cols-3">
        {[0, 1, 2].map((index) => (
          <div
            key={index}
            className="h-[164px] animate-pulse rounded-2xl border border-gray-100 bg-white shadow-sm"
          />
        ))}
      </section>

      <div className="h-[148px] animate-pulse rounded-2xl border border-gray-100 bg-white shadow-sm" />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
        {Array.from({ length: SKELETON_CARDS }).map((_, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"
          >
            <div className="aspect-[4/3] w-full animate-pulse bg-gray-100" />

            <div className="space-y-3 p-5">
              <div className="h-3 w-1/3 animate-pulse rounded bg-gray-100" />
              <div className="h-4 w-4/5 animate-pulse rounded bg-gray-100" />
              <div className="h-6 w-2/5 animate-pulse rounded bg-gray-100" />
              <div className="h-3 w-3/5 animate-pulse rounded bg-gray-100" />
              <div className="h-3 w-1/2 animate-pulse rounded bg-gray-100" />
              <div className="h-10 animate-pulse rounded-xl bg-gray-100" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
