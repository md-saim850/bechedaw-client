"use client";

import { Truck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { SellerSaleUpdatableStatus } from "./types";

interface SalesStatusActionButtonProps {
  status: SellerSaleUpdatableStatus;
  onClick: () => void;
  className?: string;
}

export function SalesStatusActionButton({
  onClick,
  className,
}: SalesStatusActionButtonProps) {
  const Icon = Truck;

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={onClick}
      title="Mark order as shipped"
      className={cn(
        "h-8 rounded-lg border-green-200 bg-mint px-2.5 text-xs font-semibold text-leaf hover:border-leaf hover:bg-green-100",
        className,
      )}
    >
      <Icon size={14} aria-hidden="true" />
      Mark Shipped
    </Button>
  );
}
