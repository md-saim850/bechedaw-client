"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AlertTriangle, RotateCcw, ShoppingBag } from "lucide-react";

import { Button } from "@/components/ui/button";
import { getPublicCategories, type PublicCategory } from "@/lib/home";
import {
  DEFAULT_BROWSE_LIMIT,
  getPublicListings,
  type PublicListingSort,
  type PublicListingsMeta,
} from "@/lib/listings";
import type { Listing, ListingCondition } from "@/types/listing";
import { BrowseFilters, type BrowseFilterValues } from "./browse-filters";
import { BrowsePagination } from "./browse-pagination";
import { ListingCard } from "./listing-card";

const VALID_SORTS = new Set<PublicListingSort>([
  "newest",
  "price-asc",
  "price-desc",
  "popular",
]);

const VALID_CONDITIONS = new Set<ListingCondition>([
  "new",
  "like-new",
  "used",
  "refurbished",
]);

function parseSortParam(value: string | null): PublicListingSort {
  const normalized = (value ?? "").trim().toLowerCase() as PublicListingSort;
  return VALID_SORTS.has(normalized) ? normalized : "newest";
}

function parseConditionParam(value: string | null): ListingCondition | "" {
  const normalized = (value ?? "").trim().toLowerCase() as ListingCondition;
  return VALID_CONDITIONS.has(normalized) ? normalized : "";
}

function parsePositiveInt(value: string | null, fallback: number): number {
  if (!value) return fallback;
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed < 1) return fallback;
  return Math.floor(parsed);
}

function readFiltersFromParams(
  params: Pick<URLSearchParams, "get">,
): BrowseFilterValues {
  return {
    q: params.get("q") ?? "",
    categoryId: params.get("categoryId") ?? "",
    category: params.get("category") ?? "",
    condition: parseConditionParam(params.get("condition")),
    location: params.get("location") ?? "",
    minPrice: params.get("minPrice") ?? "",
    maxPrice: params.get("maxPrice") ?? "",
    sellerId: params.get("sellerId") ?? "",
    sort: parseSortParam(params.get("sort")),
  };
}

function getPriceValidationError(
  minRaw: string,
  maxRaw: string,
): string | null {
  const minTrimmed = minRaw.trim();
  const maxTrimmed = maxRaw.trim();
  const minVal = minTrimmed ? Number(minTrimmed) : undefined;
  const maxVal = maxTrimmed ? Number(maxTrimmed) : undefined;

  if (minVal !== undefined && (!Number.isFinite(minVal) || minVal < 0)) {
    return "Minimum price must be zero or greater.";
  }
  if (maxVal !== undefined && (!Number.isFinite(maxVal) || maxVal < 0)) {
    return "Maximum price must be zero or greater.";
  }
  if (minVal !== undefined && maxVal !== undefined && minVal > maxVal) {
    return "Minimum price cannot be greater than maximum price.";
  }
  return null;
}

function buildBrowseUrlParams(
  filters: {
    q: string;
    categoryId: string;
    category: string;
    condition: ListingCondition | "";
    location: string;
    minPrice: string;
    maxPrice: string;
    sellerId: string;
    sort: PublicListingSort;
  },
  page: number,
  limit: number,
): string {
  const params = new URLSearchParams();
  if (filters.q.trim()) params.set("q", filters.q.trim());
  if (filters.categoryId.trim()) {
    params.set("categoryId", filters.categoryId.trim());
  } else if (filters.category.trim()) {
    params.set("category", filters.category.trim());
  }
  if (filters.condition) params.set("condition", filters.condition);
  if (filters.location.trim()) params.set("location", filters.location.trim());
  if (filters.minPrice.trim()) params.set("minPrice", filters.minPrice.trim());
  if (filters.maxPrice.trim()) params.set("maxPrice", filters.maxPrice.trim());
  if (filters.sellerId.trim()) params.set("sellerId", filters.sellerId.trim());
  if (filters.sort !== "newest") params.set("sort", filters.sort);
  if (page > 1) params.set("page", String(page));
  if (limit !== DEFAULT_BROWSE_LIMIT) params.set("limit", String(limit));
  return params.toString();
}

export function BrowseListings() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const searchParamsString = searchParams.toString();

  const initialFilters = useMemo(
    () => readFiltersFromParams(new URLSearchParams(searchParamsString)),
    [searchParamsString],
  );
  const initialPage = useMemo(
    () => parsePositiveInt(new URLSearchParams(searchParamsString).get("page"), 1),
    [searchParamsString],
  );
  const limit = useMemo(
    () =>
      Math.min(
        40,
        parsePositiveInt(
          new URLSearchParams(searchParamsString).get("limit"),
          DEFAULT_BROWSE_LIMIT,
        ),
      ),
    [searchParamsString],
  );

  const [filters, setFilters] = useState<BrowseFilterValues>(initialFilters);
  const [debouncedText, setDebouncedText] = useState({
    q: initialFilters.q.trim(),
    location: initialFilters.location.trim(),
    minPrice: initialFilters.minPrice.trim(),
    maxPrice: initialFilters.maxPrice.trim(),
  });
  const [page, setPage] = useState<number>(initialPage);

  const [categories, setCategories] = useState<PublicCategory[]>([]);
  const [items, setItems] = useState<Listing[]>([]);
  const [meta, setMeta] = useState<PublicListingsMeta>({
    page: initialPage,
    limit,
    total: 0,
    totalPages: 0,
    hasNextPage: false,
    hasPreviousPage: false,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const lastSyncedUrlRef = useRef<string>(searchParamsString);
  const topAnchorRef = useRef<HTMLDivElement | null>(null);

  // Sync external URL navigation (e.g. clicking category links or browser Back/Forward)
  useEffect(() => {
    if (searchParamsString === lastSyncedUrlRef.current) return;
    lastSyncedUrlRef.current = searchParamsString;

    const params = new URLSearchParams(searchParamsString);
    const nextFilters = readFiltersFromParams(params);
    const nextPage = parsePositiveInt(params.get("page"), 1);

    setFilters(nextFilters);
    setDebouncedText({
      q: nextFilters.q.trim(),
      location: nextFilters.location.trim(),
      minPrice: nextFilters.minPrice.trim(),
      maxPrice: nextFilters.maxPrice.trim(),
    });
    setPage(nextPage);
  }, [searchParamsString]);

  // Debounce free-text and numeric price inputs, resetting page to 1 when changed
  useEffect(() => {
    const nextQ = filters.q.trim();
    const nextLocation = filters.location.trim();
    const nextMin = filters.minPrice.trim();
    const nextMax = filters.maxPrice.trim();

    if (
      nextQ === debouncedText.q &&
      nextLocation === debouncedText.location &&
      nextMin === debouncedText.minPrice &&
      nextMax === debouncedText.maxPrice
    ) {
      return;
    }

    const timer = setTimeout(() => {
      setDebouncedText({
        q: nextQ,
        location: nextLocation,
        minPrice: nextMin,
        maxPrice: nextMax,
      });
      setPage(1);
    }, 350);

    return () => clearTimeout(timer);
  }, [
    filters.q,
    filters.location,
    filters.minPrice,
    filters.maxPrice,
    debouncedText.q,
    debouncedText.location,
    debouncedText.minPrice,
    debouncedText.maxPrice,
  ]);

  useEffect(() => {
    let active = true;
    getPublicCategories()
      .then((data) => {
        if (active && Array.isArray(data)) {
          setCategories(data);
        }
      })
      .catch(() => {
        // Non-blocking: browse still works if categories fail to load
      });
    return () => {
      active = false;
    };
  }, []);

  const priceRangeError = useMemo(
    () => getPriceValidationError(filters.minPrice, filters.maxPrice),
    [filters.minPrice, filters.maxPrice],
  );

  const committedPriceError = useMemo(
    () =>
      getPriceValidationError(debouncedText.minPrice, debouncedText.maxPrice),
    [debouncedText.minPrice, debouncedText.maxPrice],
  );

  // Keep URL synchronized with committed query state
  useEffect(() => {
    const nextQueryString = buildBrowseUrlParams(
      {
        q: debouncedText.q,
        categoryId: filters.categoryId,
        category: filters.category,
        condition: filters.condition,
        location: debouncedText.location,
        minPrice: debouncedText.minPrice,
        maxPrice: debouncedText.maxPrice,
        sellerId: filters.sellerId,
        sort: filters.sort,
      },
      page,
      limit,
    );

    if (nextQueryString !== lastSyncedUrlRef.current) {
      lastSyncedUrlRef.current = nextQueryString;
      const target = nextQueryString ? `${pathname}?${nextQueryString}` : pathname;
      router.replace(target, { scroll: false });
    }
  }, [
    debouncedText.q,
    debouncedText.location,
    debouncedText.minPrice,
    debouncedText.maxPrice,
    filters.categoryId,
    filters.category,
    filters.condition,
    filters.sellerId,
    filters.sort,
    page,
    limit,
    pathname,
    router,
  ]);

  // Fetch paginated results from backend MongoDB API
  useEffect(() => {
    if (committedPriceError) {
      setLoading(false);
      setError(committedPriceError);
      return;
    }

    const controller = new AbortController();
    setLoading(true);
    setError(null);

    getPublicListings(
      {
        q: debouncedText.q || undefined,
        categoryId: filters.categoryId || undefined,
        category: !filters.categoryId && filters.category ? filters.category : undefined,
        condition: filters.condition || undefined,
        location: debouncedText.location || undefined,
        minPrice: debouncedText.minPrice || undefined,
        maxPrice: debouncedText.maxPrice || undefined,
        sellerId: filters.sellerId || undefined,
        sort: filters.sort,
        page,
        limit,
      },
      { signal: controller.signal },
    )
      .then((result) => {
        setItems(result.items);
        setMeta(result.meta);
        if (result.meta.totalPages > 0 && page > result.meta.totalPages) {
          setPage(result.meta.totalPages);
        }
      })
      .catch((loadError) => {
        if (
          loadError instanceof DOMException &&
          loadError.name === "AbortError"
        ) {
          return;
        }
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Unable to load listings.",
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => {
      controller.abort();
    };
  }, [
    debouncedText.q,
    debouncedText.location,
    debouncedText.minPrice,
    debouncedText.maxPrice,
    filters.categoryId,
    filters.category,
    filters.condition,
    filters.sellerId,
    filters.sort,
    page,
    limit,
    reloadKey,
    committedPriceError,
  ]);

  const handleFilterChange = useCallback(
    (patch: Partial<BrowseFilterValues>) => {
      setFilters((previous) => ({ ...previous, ...patch }));
      const isImmediateNonTextFilter =
        "categoryId" in patch ||
        "category" in patch ||
        "condition" in patch ||
        "sellerId" in patch ||
        "sort" in patch;

      if (isImmediateNonTextFilter) {
        setPage(1);
      }
    },
    [],
  );

  const handleSubmitSearch = useCallback(() => {
    setDebouncedText({
      q: filters.q.trim(),
      location: filters.location.trim(),
      minPrice: filters.minPrice.trim(),
      maxPrice: filters.maxPrice.trim(),
    });
    setPage(1);
  }, [filters.q, filters.location, filters.minPrice, filters.maxPrice]);

  const handleClearFilters = useCallback(() => {
    setFilters({
      q: "",
      categoryId: "",
      category: "",
      condition: "",
      location: "",
      minPrice: "",
      maxPrice: "",
      sellerId: "",
      sort: "newest",
    });
    setDebouncedText({
      q: "",
      location: "",
      minPrice: "",
      maxPrice: "",
    });
    setPage(1);
    setError(null);
  }, []);

  const handlePageChange = useCallback((nextPage: number) => {
    setPage(Math.max(1, nextPage));
    topAnchorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const hasActiveFilters = Boolean(
    filters.q.trim() ||
      filters.categoryId ||
      filters.category ||
      filters.condition ||
      filters.location.trim() ||
      filters.minPrice.trim() ||
      filters.maxPrice.trim() ||
      filters.sellerId ||
      filters.sort !== "newest",
  );

  return (
    <div ref={topAnchorRef} className="space-y-6">
      <BrowseFilters
        filters={filters}
        categories={categories}
        hasActiveFilters={hasActiveFilters}
        priceRangeError={priceRangeError}
        onFilterChange={handleFilterChange}
        onSubmitSearch={handleSubmitSearch}
        onClear={handleClearFilters}
      />

      {!loading && !error && (
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-gray-600">
          <p>
            <span className="font-semibold text-ink">{meta.total}</span>{" "}
            {meta.total === 1 ? "listing found" : "listings found"}
          </p>
          {meta.totalPages > 0 && (
            <p className="text-xs font-medium text-gray-500">
              Page {meta.page} of {meta.totalPages}
            </p>
          )}
        </div>
      )}

      {loading ? (
        <div
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          aria-busy="true"
          aria-label="Loading listings"
        >
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <div
              key={n}
              className="overflow-hidden rounded-2xl border border-black/5 bg-white p-3"
            >
              <div className="aspect-[4/3] animate-pulse rounded-xl bg-gray-100" />
              <div className="mt-4 h-4 w-1/3 animate-pulse rounded bg-gray-100" />
              <div className="mt-3 h-5 w-4/5 animate-pulse rounded bg-gray-100" />
              <div className="mt-2 h-3 w-full animate-pulse rounded bg-gray-100" />
              <div className="mt-4 h-5 w-1/2 animate-pulse rounded bg-gray-100" />
            </div>
          ))}
        </div>
      ) : error ? (
        <div
          role="alert"
          className="flex flex-col items-center justify-center rounded-2xl border border-red-100 bg-white p-10 text-center"
        >
          <AlertTriangle size={28} className="text-red-500" />
          <p className="mt-3 text-base font-semibold text-ink">
            Couldn&apos;t load listings
          </p>
          <p className="mt-1 max-w-md text-sm text-gray-500">{error}</p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <Button
              type="button"
              onClick={() => setReloadKey((k) => k + 1)}
              className="rounded-xl bg-leaf text-white hover:bg-leaf/90"
            >
              <RotateCcw size={15} />
              Try again
            </Button>
            {hasActiveFilters && (
              <Button
                type="button"
                variant="outline"
                onClick={handleClearFilters}
                className="rounded-xl"
              >
                Clear filters
              </Button>
            )}
          </div>
        </div>
      ) : items.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-white p-12 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-mint text-leaf">
            <ShoppingBag size={22} />
          </div>
          <p className="mt-3 text-base font-semibold text-ink">
            {hasActiveFilters
              ? "No listings match your filters"
              : "No approved listings available"}
          </p>
          <p className="mt-1 max-w-md text-sm text-gray-500">
            {hasActiveFilters
              ? "Try adjusting your search keywords, price range, or filters to see more results."
              : "Check back soon for new pre-loved finds from the community."}
          </p>
          {hasActiveFilters && (
            <Button
              type="button"
              variant="outline"
              onClick={handleClearFilters}
              className="mt-4 rounded-xl border-leaf/30 text-leaf hover:bg-mint hover:text-leaf"
            >
              <RotateCcw size={14} />
              Clear all filters
            </Button>
          )}
        </div>
      ) : (
        <>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((item) => (
              <ListingCard key={item._id} listing={item} />
            ))}
          </div>

          <BrowsePagination
            meta={meta}
            disabled={loading}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </div>
  );
}
