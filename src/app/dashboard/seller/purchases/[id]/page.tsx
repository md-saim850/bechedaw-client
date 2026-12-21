import { PurchaseOrderDetails } from "@/components/dashboard/seller/purchases/PurchaseOrderDetails";

interface SellerPurchaseDetailsRouteProps {
  params: Promise<{ id: string }>;
}

export default async function SellerPurchaseDetailsRoutePage({
  params,
}: SellerPurchaseDetailsRouteProps) {
  const { id } = await params;
  return <PurchaseOrderDetails purchaseId={id} />;
}
