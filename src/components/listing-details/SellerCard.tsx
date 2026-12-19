
import Image from "next/image";
import { BadgeCheck, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Seller } from "@/types/listing";

interface SellerCardProps {
  seller: Seller;
  disabled?: boolean;
}

export default function SellerCard({
  seller,
  disabled = false,
}: SellerCardProps) {
  return (
    <div className="space-y-4 rounded-2xl border bg-white p-5">
      <h3 className="font-semibold text-lg">Seller Information</h3>

      <div className="flex items-center gap-3">
        <div className="relative h-12 w-12 overflow-hidden rounded-full bg-gray-100">
          {seller.image ? (
            <Image
              src={seller.image}
              alt={seller.name}
              fill
              sizes="48px"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center font-semibold">
              {seller.name.charAt(0)}
            </div>
          )}
        </div>

        <div>
          <p className="font-semibold">{seller.name}</p>
          <div className="flex items-center gap-1 text-sm text-gray-500">
            {seller.isVerified && (
              <BadgeCheck size={15} className="text-green-600" />
            )}
            {seller.isVerified ? "Verified seller" : "Seller"}
          </div>
        </div>
      </div>

      <p className="text-sm text-gray-500">
        Member since{" "}
        {new Date(seller.createdAt).toLocaleDateString("en-BD", {
          month: "long",
          year: "numeric",
        })}
      </p>

      <Button
        asChild
        className="w-full bg-green-700 hover:bg-green-800"
        disabled={disabled || !seller.phone}
      >
        <a href={`tel:${seller.phone}`}>
          <Phone className="mr-2 h-4 w-4" />
          Call Seller
        </a>
      </Button>
    </div>
  );
}
