import type { ReactNode } from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

type PaymentCardTone = "success" | "pending" | "error" | "neutral";

const TONE_STYLES: Record<PaymentCardTone, string> = {
  success: "bg-emerald-50 text-emerald-600 ring-emerald-100",
  pending: "bg-amber-50 text-amber-600 ring-amber-100",
  error: "bg-red-50 text-red-600 ring-red-100",
  neutral: "bg-slate-100 text-slate-600 ring-slate-200",
};

interface PaymentResultCardProps {
  tone?: PaymentCardTone;
  icon: ReactNode;
  title: string;
  description: string;
  badge?: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;
}

export function PaymentResultCard({
  tone = "neutral",
  icon,
  title,
  description,
  badge,
  children,
  footer,
}: PaymentResultCardProps) {
  return (
    <Card className="mx-auto w-full max-w-xl overflow-hidden rounded-3xl border-gray-100 bg-white shadow-soft">
      <CardHeader className="items-center px-6 pb-5 pt-8 text-center sm:px-8">
        <div
          className={cn(
            "mb-2 flex h-16 w-16 items-center justify-center rounded-2xl ring-1",
            TONE_STYLES[tone],
          )}
          aria-hidden="true"
        >
          {icon}
        </div>

        <div className="flex flex-col items-center gap-3">
          <CardTitle className="text-2xl font-black tracking-tight text-ink sm:text-3xl">
            {title}
          </CardTitle>
          {badge}
        </div>

        <CardDescription className="max-w-md text-center text-sm leading-relaxed text-gray-500">
          {description}
        </CardDescription>
      </CardHeader>

      {children ? (
        <CardContent className="px-6 pb-6 sm:px-8">{children}</CardContent>
      ) : null}

      {footer ? (
        <CardFooter className="flex flex-col gap-3 border-t border-gray-100 bg-gray-50/60 px-6 py-5 sm:px-8">
          {footer}
        </CardFooter>
      ) : null}
    </Card>
  );
}

interface PaymentDetailRowProps {
  label: string;
  children: ReactNode;
  mono?: boolean;
}

export function PaymentDetailRow({
  label,
  children,
  mono = false,
}: PaymentDetailRowProps) {
  return (
    <div className="flex flex-col gap-1 rounded-2xl bg-gray-50/80 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
      <dt className="text-xs font-semibold uppercase tracking-wide text-gray-500">
        {label}
      </dt>
      <dd
        className={cn(
          "break-all text-sm font-semibold text-gray-900 sm:text-right",
          mono && "font-mono text-xs sm:text-sm",
        )}
      >
        {children}
      </dd>
    </div>
  );
}
