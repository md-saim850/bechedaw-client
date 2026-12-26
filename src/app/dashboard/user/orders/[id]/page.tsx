import { BuyerOrderDetailsPage } from "@/components/dashboard/user/order-details/BuyerOrderDetailsPage";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function OrderDetailsPage({ params }: PageProps) {
  const { id } = await params;

  return <BuyerOrderDetailsPage orderId={id} />;
}
