export default async function ListingDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <section className="container py-20">
      <p className="text-sm text-gray-500">Listing reference: {id}</p>
      <h1 className="mt-2 text-3xl font-bold">Listing details</h1>
      <p className="mt-3 text-gray-600">
        Connect this route to GET /api/listings/:id before enabling purchase.
      </p>
    </section>
  );
}
