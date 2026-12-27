import Link from "next/link";
import { MapPin } from "lucide-react";
import type { AssistantProduct } from "@/lib/ai-assistant";

export function AIProductCard({ product }: { product: AssistantProduct }) {
  return (
    <article className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div className="relative aspect-[4/3] bg-gray-100">
        {product.image ? (
          // Listing image hosts are managed by marketplace users, so use a plain
          // image element instead of expanding Next's remote image allowlist.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={product.image}
            alt={product.title}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="grid h-full place-items-center text-sm text-gray-400">
            No image available
          </div>
        )}
      </div>
      <div className="space-y-2 p-3">
        <h4 className="line-clamp-2 text-sm font-semibold text-ink">
          {product.title}
        </h4>
        <p className="text-base font-bold text-leaf">
          ৳{new Intl.NumberFormat("en-BD").format(product.price)}
        </p>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500">
          <span className="capitalize">{product.condition}</span>
          {product.location && (
            <span className="inline-flex items-center gap-1">
              <MapPin size={12} />
              <span className="line-clamp-1">{product.location}</span>
            </span>
          )}
        </div>
        <Link
          href={product.detailsUrl}
          className="inline-flex min-h-9 w-full items-center justify-center rounded-lg bg-ink px-3 text-xs font-semibold text-white transition hover:bg-leaf"
        >
          View details
        </Link>
      </div>
    </article>
  );
}
