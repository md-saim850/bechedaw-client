import {
  CalendarDays,
  Eye,
  Info,
  Layers,
  MapPin,
  Tag,
} from "lucide-react";
import type { Listing, ListingSpecifications } from "@/types/listing";

interface ProductSpecificationsProps {
  listing: Listing;
  title?: string;
}

interface SpecificationEntry {
  label: string;
  value: string;
  icon: typeof Info;
}

const CONDITION_LABELS: Record<string, string> = {
  new: "New",
  "like-new": "Like New",
  used: "Used",
  refurbished: "Refurbished",
};

const STATUS_LABELS: Record<string, string> = {
  active: "Active",
  approved: "Approved",
  pending: "Pending review",
  rejected: "Rejected",
  sold: "Sold",
  reserved: "Reserved",
  inactive: "Inactive",
};

function formatLabel(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return "";

  return trimmed
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[_-]+/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function formatValue(value: unknown): string | null {
  if (value === null || value === undefined) return null;

  if (typeof value === "string") {
    const trimmed = value.trim();
    return trimmed.length > 0 ? trimmed : null;
  }

  if (typeof value === "number") {
    return Number.isFinite(value)
      ? value.toLocaleString("en-BD", { maximumFractionDigits: 2 })
      : null;
  }

  if (typeof value === "boolean") {
    return value ? "Yes" : "No";
  }

  if (Array.isArray(value)) {
    const parts = value
      .map((entry) => formatValue(entry))
      .filter((entry): entry is string => entry !== null);
    return parts.length > 0 ? parts.join(", ") : null;
  }

  return null;
}

function getStoredSpecifications(
  raw: ListingSpecifications | null | undefined,
): Array<{ label: string; value: string }> {
  if (!raw) return [];

  const entries: Array<{ label: string; value: string }> = [];

  if (Array.isArray(raw)) {
    for (const item of raw) {
      if (!item || typeof item !== "object") continue;
      const label = formatLabel(
        String(item.label ?? item.name ?? ""),
      );
      const value = formatValue(item.value);
      if (label && value) entries.push({ label, value });
    }
    return entries;
  }

  if (typeof raw === "object") {
    for (const [key, rawValue] of Object.entries(raw)) {
      const label = formatLabel(key);
      const value = formatValue(rawValue);
      if (label && value) entries.push({ label, value });
    }
  }

  return entries;
}

function getCategoryLabel(listing: Listing) {
  if (listing.category && typeof listing.category === "object") {
    const name = listing.category.name?.trim();
    if (name) return name;
  }

  if (
    typeof listing.category === "string" &&
    listing.category.trim().length > 0
  ) {
    return listing.category.trim();
  }

  if (listing.categoryId && !/^[a-f\d]{24}$/i.test(listing.categoryId)) {
    return formatLabel(listing.categoryId.replace(/^cat-/i, ""));
  }

  return "Uncategorized";
}

function formatDate(value?: string) {
  if (!value) return "Not specified";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Not specified";

  return date.toLocaleDateString("en-BD", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function ProductSpecifications({
  listing,
  title = "Product Specifications",
}: ProductSpecificationsProps) {
  const condition = listing.condition
    ? (CONDITION_LABELS[listing.condition] ?? formatLabel(listing.condition))
    : "Not specified";
  const status = listing.status
    ? (STATUS_LABELS[listing.status] ?? formatLabel(listing.status))
    : "Not specified";
  const category = getCategoryLabel(listing);
  const location = listing.location?.trim() || "Not specified";
  const views = Number.isFinite(listing.views) ? listing.views : 0;

  const storedSpecs = [
    ...getStoredSpecifications(listing.specifications),
    ...getStoredSpecifications(listing.attributes),
  ];

  const specifications: SpecificationEntry[] = [
    {
      label: "Condition",
      value: condition,
      icon: Layers,
    },
    {
      label: "Category",
      value: category,
      icon: Tag,
    },
  ];

  const seenLabels = new Set(
    specifications.map((item) => item.label.toLowerCase()),
  );

  for (const spec of storedSpecs) {
    const normalizedLabel = spec.label.toLowerCase();
    if (seenLabels.has(normalizedLabel)) continue;
    seenLabels.add(normalizedLabel);
    specifications.push({
      label: spec.label,
      value: spec.value,
      icon: Info,
    });
  }

  specifications.push(
    {
      label: "Listing status",
      value: status,
      icon: Info,
    },
    {
      label: "Location",
      value: location,
      icon: MapPin,
    },
    {
      label: "Posted on",
      value: formatDate(listing.createdAt),
      icon: CalendarDays,
    },
    {
      label: "Views",
      value: `${views.toLocaleString("en-BD")} ${
        views === 1 ? "view" : "views"
      }`,
      icon: Eye,
    },
  );

  return (
    <section
      aria-labelledby="product-specifications-heading"
      className="rounded-2xl border border-black/5 bg-white p-5 shadow-soft md:p-6"
    >
      <h2
        id="product-specifications-heading"
        className="text-xl font-semibold text-ink"
      >
        {title}
      </h2>

      <dl className="mt-4 grid gap-3 sm:grid-cols-2">
        {specifications.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="flex items-start gap-3 rounded-xl border border-black/5 bg-paper px-4 py-3"
            >
              <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-mint text-leaf">
                <Icon size={16} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <dt className="text-xs font-medium uppercase tracking-wide text-gray-500">
                  {item.label}
                </dt>
                <dd className="mt-0.5 break-words text-sm font-semibold text-ink">
                  {item.value}
                </dd>
              </div>
            </div>
          );
        })}
      </dl>
    </section>
  );
}
