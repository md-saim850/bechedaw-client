"use client";

import { PaymentPagination } from "@/components/payments/PaymentPagination";

interface PaymentsPaginationProps {
  page: number;
  totalPages: number;
  total: number;
  limit: number;
  disabled?: boolean;
  onPageChange: (page: number) => void;
}

export function PaymentsPagination(props: PaymentsPaginationProps) {
  return (
    <PaymentPagination
      {...props}
      itemLabel="payments"
      ariaLabel="Payments pagination"
    />
  );
}
