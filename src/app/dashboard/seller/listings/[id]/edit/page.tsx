import { EditListingPage } from "@/components/dashboard/seller/listings/edit/EditListingPage";

interface EditListingRoutePageProps {
  params: Promise<{ id: string }>;
}

export default async function EditListingRoutePage({
  params,
}: EditListingRoutePageProps) {
  const { id } = await params;
  return <EditListingPage listingId={id} />;
}
