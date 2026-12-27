"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

interface StartSellingButtonProps {
  className?: string;
  label?: string;
  showIcon?: boolean;
}

export function StartSellingButton({
  className,
  label = "Start Selling",
  showIcon = false,
}: StartSellingButtonProps) {
  const { data: session } = authClient.useSession();

  const user = session?.user as
    | {
        role?: string | null;
        sellerStatus?: string | null;
      }
    | undefined;

  let href = "/login?next=/dashboard/user/become-seller";

  if (user) {
    if (
      user.role === "seller" ||
      user.sellerStatus === "pending" ||
      user.sellerStatus === "rejected"
    ) {
      href = "/dashboard/seller";
    } else {
      href = "/dashboard/user/become-seller";
    }
  }

  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-2 transition active:scale-[0.98]",
        className,
      )}
    >
      <span>{label}</span>
      {showIcon && <ArrowUpRight size={18} />}
    </Link>
  );
}
