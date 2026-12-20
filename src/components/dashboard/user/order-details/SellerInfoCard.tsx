import Image from "next/image";
import { MapPin, Phone, Mail, Store } from "lucide-react";
import { OrderDetails } from "./types";

export function SellerInfoCard({
  seller,
}: {
  seller: OrderDetails["seller"];
}) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center gap-2">
        <Store size={19} className="text-leaf" />
        <h2 className="font-bold text-gray-900">
          Seller Information
        </h2>
      </div>

      <div className="flex items-center gap-3">
        <Image
          src={seller.image}
          alt={seller.name}
          width={52}
          height={52}
          className="h-13 w-13 rounded-full object-cover"
        />

        <div>
          <h3 className="font-semibold text-gray-900">
            {seller.name}
          </h3>
          <p className="text-xs text-gray-500">Verified Seller</p>
        </div>
      </div>

      <div className="mt-5 space-y-3 text-sm text-gray-600">
        <div className="flex items-center gap-3">
          <Mail size={16} className="text-gray-400" />
          {seller.email}
        </div>

        <div className="flex items-center gap-3">
          <Phone size={16} className="text-gray-400" />
          {seller.phone}
        </div>

        <div className="flex items-center gap-3">
          <MapPin size={16} className="text-gray-400" />
          {seller.location}
        </div>
      </div>
    </div>
  );
}