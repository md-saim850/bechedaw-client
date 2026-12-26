import Image from "next/image";
import { MapPin, Phone, Mail, Store } from "lucide-react";
import { OrderDetails } from "./types";

export function SellerInfoCard({
  seller,
}: {
  seller: OrderDetails["seller"];
}) {
  const initials =
    seller.name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join("") || "S";

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center gap-2">
        <Store size={19} className="text-leaf" />
        <h2 className="font-bold text-gray-900">Seller Information</h2>
      </div>

      <div className="flex items-center gap-3">
        {seller.image ? (
          <Image
            src={seller.image}
            alt={seller.name}
            width={52}
            height={52}
            className="h-13 w-13 rounded-full object-cover"
          />
        ) : (
          <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-full bg-mint text-sm font-bold text-leaf">
            {initials}
          </span>
        )}

        <div className="min-w-0">
          <h3 className="truncate font-semibold text-gray-900">
            {seller.name}
          </h3>
          <p className="text-xs text-gray-500">Seller</p>
        </div>
      </div>

      <div className="mt-5 space-y-3 text-sm text-gray-600">
        <div className="flex items-center gap-3">
          <Mail size={16} className="shrink-0 text-gray-400" />
          {seller.email ? (
            <a
              href={`mailto:${seller.email}`}
              className="break-all transition hover:text-leaf hover:underline"
            >
              {seller.email}
            </a>
          ) : (
            <span className="text-gray-400">Email not provided</span>
          )}
        </div>

        <div className="flex items-center gap-3">
          <Phone size={16} className="shrink-0 text-gray-400" />
          {seller.phone ? (
            <a
              href={`tel:${seller.phone}`}
              className="transition hover:text-leaf hover:underline"
            >
              {seller.phone}
            </a>
          ) : (
            <span className="text-gray-400">Phone not provided</span>
          )}
        </div>

        <div className="flex items-center gap-3">
          <MapPin size={16} className="shrink-0 text-gray-400" />
          {seller.location ? (
            <span className="break-words">{seller.location}</span>
          ) : (
            <span className="text-gray-400">Location not provided</span>
          )}
        </div>
      </div>
    </div>
  );
}
