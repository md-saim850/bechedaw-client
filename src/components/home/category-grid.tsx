"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  Armchair,
  BookOpen,
  CarFront,
  Dumbbell,
  FolderOpen,
  Refrigerator,
  RotateCcw,
  Shirt,
  Smartphone,
  Tag,
  type LucideIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { getPublicCategories, type PublicCategory } from "@/lib/home";
import { MotionReveal } from "./MotionReveal";

const CATEGORY_ICON_MAP: Record<string, LucideIcon> = {
  smartphone: Smartphone,
  shirt: Shirt,
  refrigerator: Refrigerator,
  "book-open": BookOpen,
  dumbbell: Dumbbell,
  "car-front": CarFront,
  armchair: Armchair,
};

function resolveCategoryIcon(category: PublicCategory): LucideIcon {
  const iconKey = category.icon?.trim().toLowerCase();
  if (iconKey && CATEGORY_ICON_MAP[iconKey]) {
    return CATEGORY_ICON_MAP[iconKey];
  }

  const lower = category.name.toLowerCase();
  if (lower.includes("electron") || lower.includes("phone") || lower.includes("tech")) {
    return Smartphone;
  }
  if (lower.includes("furnit") || lower.includes("chair") || lower.includes("sofa")) {
    return Armchair;
  }
  if (lower.includes("vehic") || lower.includes("car") || lower.includes("bike")) {
    return CarFront;
  }
  if (lower.includes("sport") || lower.includes("fitness") || lower.includes("gym")) {
    return Dumbbell;
  }
  if (lower.includes("book")) {
    return BookOpen;
  }
  if (lower.includes("fashion") || lower.includes("cloth") || lower.includes("apparel")) {
    return Shirt;
  }
  if (lower.includes("appliance") || lower.includes("home")) {
    return Refrigerator;
  }
  return Tag;
}

export function CategoryGrid() {
  const [categories, setCategories] = useState<PublicCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadCategories = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getPublicCategories();
      setCategories(Array.isArray(data) ? data : []);
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Unable to load categories.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadCategories();
  }, [loadCategories]);

  return (
    <section id="categories" className="container py-16">
      <MotionReveal>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-leaf">
              Explore by category
            </p>
            <h2 className="mt-2 text-3xl font-bold text-ink">
              Popular Categories
            </h2>
          </div>

          <Link
            href="/browse"
            className="text-sm font-semibold text-leaf transition hover:underline"
          >
            View all →
          </Link>
        </div>

        {loading ? (
          <div
            className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
            aria-busy="true"
            aria-label="Loading categories"
          >
            {[0, 1, 2, 3, 4, 5].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-black/5 bg-white p-5"
              >
                <div className="h-11 w-11 animate-pulse rounded-xl bg-gray-100" />
                <div className="mt-4 h-4 w-3/4 animate-pulse rounded bg-gray-100" />
                <div className="mt-2 h-3 w-1/2 animate-pulse rounded bg-gray-100" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div
            role="alert"
            className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-red-100 bg-white p-8 text-center"
          >
            <AlertTriangle size={26} className="text-red-500" />
            <p className="mt-3 text-sm font-semibold text-ink">
              Couldn&apos;t load categories
            </p>
            <p className="mt-1 text-xs text-gray-500">{error}</p>
            <Button
              type="button"
              onClick={() => void loadCategories()}
              className="mt-4 rounded-xl bg-leaf text-white hover:bg-leaf/90"
            >
              <RotateCcw size={15} />
              Try again
            </Button>
          </div>
        ) : categories.length === 0 ? (
          <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-white p-10 text-center">
            <FolderOpen size={28} className="text-gray-400" />
            <p className="mt-3 text-sm font-semibold text-ink">
              No categories available yet
            </p>
            <p className="mt-1 text-xs text-gray-500">
              Categories will appear here once added by marketplace admins.
            </p>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {categories.slice(0, 12).map((category) => {
              const Icon = resolveCategoryIcon(category);
              const listingCount = Number.isFinite(category.listingCount)
                ? category.listingCount
                : 0;
              const countLabel =
                listingCount === 1
                  ? "1 listing"
                  : `${listingCount} listings`;
              const categorySlug = category.slug || category.name;

              return (
                <Link
                  key={category._id}
                  href={`/browse?category=${encodeURIComponent(categorySlug)}`}
                  className="group rounded-2xl border border-black/5 bg-white p-5 transition hover:-translate-y-1 hover:border-leaf/30 hover:shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf"
                >
                  <span className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl bg-mint text-leaf transition group-hover:bg-leaf group-hover:text-white">
                    {category.image ? (
                      <Image
                        src={category.image}
                        alt={category.name}
                        fill
                        sizes="44px"
                        className="object-cover"
                      />
                    ) : (
                      <Icon size={21} />
                    )}
                  </span>
                  <p className="mt-4 truncate text-sm font-bold text-ink">
                    {category.name}
                  </p>
                  <p className="mt-1 text-xs text-gray-500">{countLabel}</p>
                </Link>
              );
            })}
          </div>
        )}
      </MotionReveal>
    </section>
  );
}
