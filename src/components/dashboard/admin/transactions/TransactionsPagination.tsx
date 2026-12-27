"use client";

import { PaymentPagination } from "@/components/payments/PaymentPagination";

interface TransactionsPaginationProps {
  page: number;
  totalPages: number;
  total: number;
  limit: number;
  disabled?: boolean;
  onPageChange: (page: number) => void;
}

export function TransactionsPagination(props: TransactionsPaginationProps) {
  return (
    <PaymentPagination
      {...props}
      itemLabel="transactions"
      ariaLabel="Transactions pagination"
    />
  );
}
