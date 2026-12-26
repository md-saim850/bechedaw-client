import type {
  BuyerPaymentSort,
  BuyerPaymentStatusFilter,
} from "@/types/payment";

export interface PaymentsFilterValues {
  status: BuyerPaymentStatusFilter;
  sort: BuyerPaymentSort;
}
