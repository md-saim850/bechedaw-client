"use client";

import { Loader2, LockKeyhole } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface PaymentButtonProps {
  loading?: boolean;
  disabled?: boolean;
  type?: "button" | "submit";
  onClick?: () => void;
  label?: string;
  loadingLabel?: string;
  className?: string;
}

export function PaymentButton({
  loading = false,
  disabled = false,
  type = "submit",
  onClick,
  label = "Pay Now",
  loadingLabel = "Preparing secure payment...",
  className,
}: PaymentButtonProps) {
  return (
    <Button
      type={type}
      size="lg"
      disabled={disabled || loading}
      aria-busy={loading}
      onClick={onClick}
      className={cn(
        "h-11 w-full rounded-xl bg-leaf text-white hover:bg-leaf/90",
        className,
      )}
    >
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
      ) : (
        <LockKeyhole className="h-4 w-4" aria-hidden="true" />
      )}
      {loading ? loadingLabel : label}
    </Button>
  );
}
