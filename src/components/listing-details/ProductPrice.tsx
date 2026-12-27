import { Badge } from "@/components/ui/badge";
import type { ListingCondition, ListingStatus } from "@/types/listing";

interface ProductPriceProps {
  price: number;
  originalPrice?: number | null;
  condition: string;
  status: string;
}

const CONDITION_LABELS: Record<string, string> = {
  new: "New",
  "like-new": "Like New",
  used: "Used",
  refurbished: "Refurbished",
};

const STATUS_LABELS: Record<ListingStatus, string> = {
  active: "Active",
  approved: "Approved",
  pending: "Pending review",
  rejected: "Rejected",
  sold: "Sold",
};

const STATUS_CLASSES: Record<ListingStatus, string> = {
  active: "border-transparent bg-mint text-leaf hover:bg-mint",
  approved: "border-transparent bg-mint text-leaf hover:bg-mint",
  pending: "border-transparent bg-amber-100 text-amber-700 hover:bg-amber-100",
  rejected: "border-transparent bg-red-100 text-red-700 hover:bg-red-100",
  sold: "border-transparent bg-gray-200 text-gray-700 hover:bg-gray-200",
};

function formatCondition(condition: ListingCondition | string) {
  return (
    CONDITION_LABELS[condition] ??
    condition
      .split(/[-_ ]+/)
      .filter(Boolean)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(" ")
  );
}

function getStatusMeta(status: ListingStatus | string) {
  if (status in STATUS_LABELS) {
    const key = status as ListingStatus;
    return {
      label: STATUS_LABELS[key],
      className: STATUS_CLASSES[key],
    };
  }

  return {
    label: status
      .split(/[-_ ]+/)
      .filter(Boolean)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(" "),
    className: "border-transparent bg-paper text-gray-600 hover:bg-paper",
  };
}

function formatTaka(amount: number) {
  const safeAmount = Number.isFinite(amount) ? amount : 0;
  return `৳${safeAmount.toLocaleString("en-BD")}`;
}

export default function ProductPrice({
  price,
  originalPrice,
  condition,
  status,
}: ProductPriceProps) {
  const safePrice = Number.isFinite(price) ? price : 0;
  const previousPrice =
    typeof originalPrice === "number" &&
    Number.isFinite(originalPrice) &&
    originalPrice > safePrice
      ? originalPrice
      : null;
  const statusMeta = status
    ? getStatusMeta(status)
    : null;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <Badge className="border-transparent bg-mint text-leaf hover:bg-mint">
          {formatCondition(condition)}
        </Badge>

        {statusMeta && (
          <Badge className={statusMeta.className}>{statusMeta.label}</Badge>
        )}
      </div>

      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <h2 className="break-words text-3xl font-black tracking-tight text-ink sm:text-4xl">
          {formatTaka(safePrice)}
        </h2>
        <span className="text-sm font-medium text-gray-500">BDT</span>

        {previousPrice !== null && (
          <span
            className="ml-1 text-base font-medium text-gray-400 line-through"
            aria-label={`Previous price ${formatTaka(previousPrice)}`}
          >
            {formatTaka(previousPrice)}
          </span>
        )}
      </div>

      {previousPrice !== null && (
        <p className="text-xs font-medium text-leaf">
          You save {formatTaka(previousPrice - safePrice)}
        </p>
      )}
    </div>
  );
}
