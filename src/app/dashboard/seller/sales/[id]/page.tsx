import { SellerSaleDetailsPage } from "@/components/dashboard/seller/sales/SellerSaleDetailsPage";

interface SellerSaleDetailsRouteProps {
  params: Promise<{ id: string }>;
}

export default async function SellerSaleDetailsRoutePage({
  params,
}: SellerSaleDetailsRouteProps) {
  const { id } = await params;
  return <SellerSaleDetailsPage orderId={id} />;
}
